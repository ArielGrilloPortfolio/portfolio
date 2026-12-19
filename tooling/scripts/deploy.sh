#!/bin/sh
# Run as root with the exported frontend directory and the tested Git SHA.
set -eu
source_dir=${1:?frontend directory}
revision=${2:?commit}
case "$revision" in *[!0-9a-f]*|'') exit 2;; esac
[ "${#revision}" -eq 40 ]
[ -s "$source_dir/index.html" ]
[ -s "$source_dir/Deploy/portfolio_fe.config" ]
base=/var/www/portfolio-live
available=/etc/nginx/sites-available
enabled=/etc/nginx/sites-enabled
name=portfolio_fe.config
mkdir -p "$base" "$available" "$enabled"
exec 9>"$base/deploy.lock"
flock 9
release=$(mktemp -d "$base/$revision.XXXXXX")
backup=$(mktemp -d "$base/backup.XXXXXX")
if [ -n "$(find "$source_dir" -type l -print -quit)" ]; then
    echo "Unexpected symlinks in release" >&2
    exit 1
fi
cp -R "$source_dir/." "$release/"
printf '%s\n' "$revision" > "$release/revision.txt"
chmod -R u=rwX,go=rX "$release"
# Preserve both regular files and symlinks, including dangling legacy links.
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
echo "Deploying $revision, rollback snapshot $backup"
rollback() {
    trap - EXIT INT TERM
    echo "Restoring $backup" >&2
    for item in $targets; do
        rm -f "/etc/nginx/$item"
        if [ -e "$backup/$item" ] || [ -L "$backup/$item" ]; then
            cp -a "$backup/$item" "/etc/nginx/$item"
        fi
    done
    if [ -L "$backup/current" ]; then
        cp -a "$backup/current" "$backup/restore"
        mv -Tf "$backup/restore" "$base/current"
    else
        rm -f "$base/current"
    fi
    nginx -t && systemctl reload nginx || echo "URGENT: rollback reload failed" >&2
    exit 1
}
trap rollback EXIT
trap 'exit 1' INT TERM
rm -f "$enabled/arielgrillo.es" "$enabled/$name" "$available/$name"
cp "$release/Deploy/$name" "$available/$name"
ln -s "$available/$name" "$enabled/$name"
nginx -t
ln -s "$release" "$backup/next"
mv -Tf "$backup/next" "$base/current"
systemctl reload nginx
# Probe this host over TLS, independently of public DNS or a CDN.
probe() {
    curl -fsS --noproxy '*' --resolve www.arielgrillo.es:443:127.0.0.1 \
        --connect-timeout 3 --max-time 10 "https://www.arielgrillo.es/$1" -o "$backup/probe" || return 1
    cmp "$backup/probe" "$release/$2"
}
# The master may still be starting the first workers using the new root.
attempt=0
until probe revision.txt revision.txt; do
    attempt=$((attempt + 1))
    [ "$attempt" -lt 6 ] || exit 1
    sleep 1
done
probe '' index.html
probe en.html en.html
probe sitemap.xml sitemap.xml
trap - EXIT INT TERM
echo "Verified $revision"
