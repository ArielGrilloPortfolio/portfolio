#!/bin/sh
set -eu
[ -f /.dockerenv ] && [ -f /fixtures/sample.zip ] || exit 2
cert=/etc/letsencrypt/live/arielgrillo.es
mkdir -p "$cert" /etc/nginx/sites-enabled /etc/nginx/sites-available /var/lib/nginx
cp /fixtures/*.pem "$cert/"
export CURL_CA_BUNDLE=$cert/fullchain.pem
touch /etc/letsencrypt/options-ssl-nginx.conf
sed -i 's/^worker_processes .*/worker_processes 2;/' /etc/nginx/nginx.conf
cp -R /source /candidate
config=Deploy/portfolio_fe.config
# The VPS owns its DH parameters. The fixture uses Nginx's default TLS settings.
sed -i '/ssl_dhparam/d' /candidate/$config
echo 'include /etc/nginx/sites-enabled/*;' > /etc/nginx/conf.d/default.conf
echo '# previous config' > /etc/nginx/sites-available/arielgrillo.es
ln -s ../sites-available/arielgrillo.es /etc/nginx/sites-enabled/arielgrillo.es
cat > /usr/local/bin/systemctl <<'STUB'
#!/bin/sh
test "$1 $2" = "reload nginx" || exit 1
if [ -f /tmp/fault ]; then
    fault=$(cat /tmp/fault)
    rm /tmp/fault
    case "$fault" in
        fail) exit 1 ;;
        stale) exit 0 ;;
        interrupt) kill -HUP "$PPID"; exit 1 ;;
        hold) touch /tmp/held; while [ ! -f /tmp/resume ]; do sleep 0.1; done ;;
    esac
fi
nginx -s reload
STUB
chmod +x /usr/local/bin/systemctl
nginx
site=https://www.arielgrillo.es
request() {
    curl -sS --resolve www.arielgrillo.es:443:127.0.0.1 --max-time 5 "$@"
}
deploy() { sh /fixtures/deploy.sh "$1" "$2"; }
a=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
b=bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
c=cccccccccccccccccccccccccccccccccccccccc
base=/var/www/portfolio-live
cp -R /candidate /bad
echo 'invalid_directive;' >> /bad/$config
if deploy /bad "$a"; then exit 1; fi
test -L /etc/nginx/sites-enabled/arielgrillo.es
test ! -L "$base/current"
deploy /candidate "$a"
original=$(readlink "$base/current")
cp /etc/nginx/sites-available/portfolio_fe.config /tmp/original
check_restore() {
    test "$(readlink "$base/current")" = "$original"
    cmp /tmp/original /etc/nginx/sites-available/portfolio_fe.config
    test "$(readlink /etc/nginx/sites-enabled/portfolio_fe.config)" = /etc/nginx/sites-available/portfolio_fe.config
    test "$(request "$site/revision.txt")" = "$a"
    test "$(request "$site/release-id.txt")" = "${original##*/}"
}
if deploy /bad "$b"; then exit 1; fi
check_restore
cp -R /candidate /incomplete
rm /incomplete/en.html
if deploy /incomplete "$b"; then exit 1; fi
check_restore
for fault in fail stale interrupt; do
    echo "$fault" > /tmp/fault
    if deploy /candidate "$b"; then exit 1; fi
    check_restore
done
cp -R /candidate /wrong
sed -i '/location = \/ {/i\    location = /en.html { return 404; }' /wrong/$config
if deploy /wrong "$b"; then exit 1; fi
check_restore
echo 'PASS preflight, invalid config, failed and stale reload, HUP and HTTPS rollback'
echo hold > /tmp/fault
deploy /candidate "$b" &
first=$!
while [ ! -f /tmp/held ]; do kill -0 "$first"; sleep 0.1; done
cp /etc/nginx/sites-available/portfolio_fe.config /tmp/held-config
deploy /candidate "$c" &
second=$!
sleep 1
kill -0 "$second"
cmp /tmp/held-config /etc/nginx/sites-available/portfolio_fe.config
check_active=$(request "$site/revision.txt")
test "$check_active" = "$a"
touch /tmp/resume
wait "$first"
wait "$second"
revision=$(request "$site/revision.txt")
test "$revision" = "$c"
test "$revision" = "$(cat "$base/current/revision.txt")"
echo 'PASS serialized concurrent releases'
status() { request -o /dev/null -w '%{http_code}' "$@"; }
test "$(status "$site/missing")" = 404
test "$(status "$site/missing.html")" = 404
test "$(status "$site/Deploy/portfolio_fe.config")" = 404
for path in filo brasa temple firulet-map audio-dsp-lab; do
    test "$(request -o /dev/null -w '%{redirect_url}' "$site/$path?lang=en&x=1")" = "$site/$path/?lang=en&x=1"
    test "$(status "$site/$path/")" = 200
done
request -I "$site/styles.css?v=e03" | grep -qi 'cache-control: no-cache'
request -I "$site/styles.css" | grep -qi 'cache-control: no-cache'
sed -n 's|.*<loc>https://www.arielgrillo.es\([^<]*\)</loc>.*|\1|p' /candidate/sitemap.xml > /tmp/paths
test -s /tmp/paths
while read -r path; do
    request -f "$site$path" -o /tmp/page
    case "$path" in */) path="${path}index.html";; esac
    cmp "/candidate$path" /tmp/page
done < /tmp/paths
echo 'PASS sitemap content, 404, redirects, cache policy'
for product in filo brasa temple firulet-map; do
    dir=/srv/firulet-map/releases
    if [ "$product" != firulet-map ]; then dir="$dir/$product"; fi
    mkdir -p "$dir/v1.0"
    cp /fixtures/sample.zip "$dir/v1.0/sample.zip"
    request -f "$site/downloads/$product/v1.0/sample.zip" -o /tmp/sample.zip
    cmp /tmp/sample.zip /fixtures/sample.zip
done
dir=/srv/firulet-map/releases/filo/v1.0
file=Filo-1.0-win-x64-installer.zip
cp /fixtures/sample.zip "$dir/$file"
url=$site/downloads/filo/v1.0/$file
counter=/var/lib/nginx/filo-downloads.count
test "$(status "$site/filo/download-count")" = 405
test "$(status -I "$url")" = 200
test "$(status -r 0-5 "$url")" = 206
test "$(status "$url.missing")" = 404
test ! -s "$counter"
request -f "$url" -o /tmp/full.zip
cmp /tmp/full.zip /fixtures/sample.zip
test "$(wc -c < "$counter")" -eq 2
request -I "$site/filo/download-count" | grep -qi 'content-length: 2'
echo 'PASS four aliases and Filo counter 0 -> 2'

# Simulate a single failed restore in the disposable container. Verify that
# subsequent items are still attempted and no partial config is reloaded.
cat > /usr/local/bin/cp <<'STUB'
#!/bin/sh
case "$2" in
    */backup.*/sites-available/portfolio_fe.config) exit 1 ;;
    */backup.*/current) touch /tmp/restored-current ;;
esac
exec /bin/cp "$@"
STUB
chmod +x /usr/local/bin/cp
if deploy /bad "$a" > /tmp/partial.log 2>&1; then exit 1; fi
grep -q 'URGENT: incomplete rollback' /tmp/partial.log
test -f /tmp/restored-current
test "$(request "$site/revision.txt")" = "$c"
echo 'PASS partial rollback continues and alerts'
