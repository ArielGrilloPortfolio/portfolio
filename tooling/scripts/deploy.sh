#!/bin/sh
# Run as root with the exported frontend directory and the tested Git SHA.
set -eu
source_dir=${1:?frontend directory}
revision=${2:?commit}
case "$revision" in *[!0-9a-f]*|'') exit 2;; esac
[ "${#revision}" -eq 40 ]
base=/var/www/portfolio-live
available=/etc/nginx/sites-available
enabled=/etc/nginx/sites-enabled
name=portfolio_fe.config
mkdir -p "$base" "$available" "$enabled"
exec 9>"$base/deploy.lock"
flock 9

# A release must contain every sitemap destination before touching live files.
[ -z "$(find "$source_dir" -type l -print -quit)" ]
for file in index.html en.html sitemap.xml "Deploy/$name"; do
    [ -s "$source_dir/$file" ] || { echo "Missing $file" >&2; exit 1; }
done
paths=$(sed -n 's|.*<loc>https://www.arielgrillo.es\(/[^<]*\)</loc>.*|\1|p' "$source_dir/sitemap.xml")
[ -n "$paths" ]
for path in $paths; do
    case "$path" in */) path="${path}index.html";; esac
    [ -s "$source_dir$path" ] || { echo "Missing $path" >&2; exit 1; }
done
free=$(df -Pk "$base" | awk 'END {print $4}')
size=$(du -sk "$source_dir" | awk '{print $1}')
[ "$free" -gt "$((size * 2 + 65536))" ] || { echo "Insufficient disk space" >&2; exit 1; }
release=$(mktemp -d "$base/$revision.XXXXXX")
backup=$(mktemp -d "$base/backup.XXXXXX")
cp -R "$source_dir/." "$release/"
printf '%s\n' "$revision" > "$release/revision.txt"
printf '%s\n' "${release##*/}" > "$release/release-id.txt"
chmod -R u=rwX,go=rX "$release"
targets="sites-available/$name sites-enabled/$name sites-enabled/arielgrillo.es"
mkdir "$backup/sites-available" "$backup/sites-enabled"
for item in $targets; do
    if [ -e "/etc/nginx/$item" ] || [ -L "/etc/nginx/$item" ]; then
        cp -a "/etc/nginx/$item" "$backup/$item"
    fi
done
if [ -L "$base/current" ]; then
    cp -a "$base/current" "$backup/current"
elif [ -e "$base/current" ]; then
    echo "Expected current to be a symlink" >&2
    exit 1
fi

# Rename within each destination filesystem. Never follow an existing symlink.
replace() {
    tmp=$(mktemp -d "$(dirname "$2")/.portfolio.XXXXXX") || return 1
    cp -a "$1" "$tmp/value" && mv -Tf "$tmp/value" "$2" && rmdir "$tmp"
}
restore() {
    if [ -e "$1" ] || [ -L "$1" ]; then
        replace "$1" "$2"
    else
        rm -f "$2"
    fi
}
probe() {
    curl -fsS --noproxy '*' --resolve www.arielgrillo.es:443:127.0.0.1 \
        --connect-timeout 3 --max-time 10 "https://www.arielgrillo.es/$1" -o "$backup/probe" || return 1
    cmp "$backup/probe" "$2"
}
wait_for_release() {
    # During graceful reloads both worker generations may accept connections.
    # Require three consecutive matches across the handover.
    matches=0
    for attempt in 1 2 3 4 5 6 7 8 9 10 11 12; do
        if probe release-id.txt "$1/release-id.txt"; then
            matches=$((matches + 1))
            [ "$matches" -lt 3 ] || return 0
        else
            matches=0
        fi
        sleep 0.5
    done
    return 1
}
rollback() {
    trap - EXIT
    trap '' HUP INT TERM
    set +e
    failed=0
    echo "Restoring $backup" >&2
    for item in $targets; do
        restore "$backup/$item" "/etc/nginx/$item" || failed=1
    done
    restore "$backup/current" "$base/current" || failed=1
    if [ "$failed" -eq 0 ] && nginx -t && systemctl reload nginx; then
        if [ -s "$base/current/release-id.txt" ]; then
            wait_for_release "$base/current" || failed=1
        fi
    else
        failed=1
    fi
    if [ "$failed" -ne 0 ]; then
        echo "URGENT: incomplete rollback, inspect $backup" >&2
    fi
    exit 1
}

# Bind the worker configuration to one immutable directory. Old workers cannot
# answer the new release-id probe even on a second deployment of the same SHA.
sed "s|root $base/current/;|root $release/;|" "$release/Deploy/$name" > "$backup/candidate"
grep -Fq "root $release/;" "$backup/candidate"
ln -s "$available/$name" "$backup/enabled"
ln -s "$release" "$backup/next"
echo "Deploying $revision, rollback snapshot $backup"
trap rollback EXIT
trap 'exit 1' HUP INT TERM
replace "$backup/candidate" "$available/$name"
replace "$backup/enabled" "$enabled/$name"
rm -f "$enabled/arielgrillo.es"
nginx -t
systemctl reload nginx
wait_for_release "$release"
probe revision.txt "$release/revision.txt"
probe '' "$release/index.html"
probe en.html "$release/en.html"
probe sitemap.xml "$release/sitemap.xml"
mv -Tf "$backup/next" "$base/current"
trap - EXIT HUP INT TERM
echo "Verified $revision"
# Flag older snapshots for manual pruning. Never delete recovery data here.
find "$base" -mindepth 1 -maxdepth 1 -type d -mtime +30 -print |
    while read -r dir; do
        [ "$dir" != "$release" ] && [ "$dir" != "$(readlink "$backup/current" || true)" ] || continue
        echo "Review retention for $dir"
    done
