#!/bin/bash
# Forced SSH command: reads a .tar.gz of dist/ from stdin and publishes it.
# The optional argument only exists for testing; SSH clients cannot set it.
set -euo pipefail
umask 022
target=${1:-/var/www/joss-portfolio}
max_bytes=$((100 * 1024 * 1024))

exec 9< "$target"
flock -w 60 9 || { echo "Another deploy is running" >&2; exit 1; }

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir "$work/site"

head -c "$((max_bytes + 1))" > "$work/site.tar.gz"
[ "$(stat -c %s "$work/site.tar.gz")" -le "$max_bytes" ] || { echo "Archive too large" >&2; exit 1; }
tar -xzf "$work/site.tar.gz" -C "$work/site" --no-same-owner --no-same-permissions

if [ -n "$(find "$work/site" ! -type f ! -type d -print -quit)" ]; then
  echo "Only regular files and folders are allowed" >&2
  exit 1
fi
for file in index.html en/index.html; do
  [ -s "$work/site/$file" ] || { echo "Missing $file" >&2; exit 1; }
done

# Assets first, then pages and removals, so no page points to a missing file.
options=(-rt --delay-updates --chmod=D755,F644)
rsync "${options[@]}" --exclude='*.html' "$work/site/" "$target/"
rsync "${options[@]}" --delete-after "$work/site/" "$target/"
echo "Published $(find "$work/site" -type f | wc -l) files"
