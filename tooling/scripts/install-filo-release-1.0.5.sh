#!/usr/bin/env bash
# Manual user operation only. Uses existing download storage; never run by CI.
set -euo pipefail
if [ "$#" -lt 1 ] || [ "$#" -gt 2 ]; then
  echo 'Usage: bash install-filo-release-1.0.5.sh /uploaded-directory [--verify-only]' >&2
  exit 2
fi
verify_only=false
if [ "$#" -eq 2 ]; then
  [ "$2" = '--verify-only' ] || { echo 'Unknown option' >&2; exit 2; }
  verify_only=true
fi
source_dir=$(realpath -- "$1")
target='/srv/firulet-map/releases/filo/v1.0.5'
names=('Filo-1.0.5-win-x64-installer.zip' 'Filo-1.0.5-win-x64-installer.zip.sha256')
hashes=('990abc5ddd75bcde23fa8fe8872c9d7f890c898646fb1e6191c906237be4bcef' '5cfdbf1102b4fb21c38efc29af20fdbc78c5c0fae0639ca772ce4b2ac5e179bf')
for i in "${!names[@]}"; do
  actual=$(sha256sum -- "$source_dir/${names[$i]}" | cut -d ' ' -f 1)
  [ "$actual" = "${hashes[$i]}" ] || { echo "Checksum mismatch: ${names[$i]}" >&2; exit 1; }
done
if "$verify_only"; then echo 'Archive and sidecar verified; no files written.'; exit 0; fi
for i in "${!names[@]}"; do
  path="$target/${names[$i]}"
  if [ -e "$path" ]; then
    [ -f "$path" ] && [ ! -L "$path" ] || { echo 'Unexpected target type; refusing overwrite.' >&2; exit 1; }
    existing=$(sha256sum -- "$path" | cut -d ' ' -f 1)
    [ "$existing" = "${hashes[$i]}" ] || { echo 'Different release file exists; refusing overwrite.' >&2; exit 1; }
  fi
done
install -d -m 755 -- "$target"
for i in "${!names[@]}"; do
  if [ ! -e "$target/${names[$i]}" ]; then
    temporary=$(mktemp "$target/.filo-upload.XXXXXX")
    trap 'rm -f -- "$temporary"' EXIT
    install -m 644 -- "$source_dir/${names[$i]}" "$temporary"
    copied=$(sha256sum -- "$temporary" | cut -d ' ' -f 1)
    [ "$copied" = "${hashes[$i]}" ] || { echo 'Copy verification failed.' >&2; exit 1; }
    mv -n -- "$temporary" "$target/${names[$i]}"
    [ ! -e "$temporary" ] || { echo 'Concurrent target appeared; refusing overwrite.' >&2; exit 1; }
    trap - EXIT
  fi
done
echo 'Filo files ready through the existing downloads alias. Public verification and website activation are separate.'
