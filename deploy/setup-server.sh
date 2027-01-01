#!/bin/bash
# Run once on the server: sudo bash setup-server.sh receive.sh deploy-key.pub
# Creates a user without sudo or password whose key can only publish the site.
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Run with sudo" >&2; exit 1; }
receiver=${1:?receive.sh path}
public_key=${2:?public key path}
user=portafolio-deploy
home=/var/lib/$user
site=/var/www/joss-portfolio

ssh-keygen -l -f "$public_key"
[ "$(wc -l < "$public_key")" -le 1 ] && grep -qE '^ssh-ed25519 [A-Za-z0-9+/=]+( [A-Za-z0-9._-]+)?$' "$public_key" \
  || { echo "Expected a single ed25519 public key" >&2; exit 1; }
bash -n "$receiver"
[ -d "$site" ] && [ ! -L "$site" ]

# Docker images often run as IDs such as 999 or 1000: stay out of that range.
id "$user" >/dev/null 2>&1 || useradd --system --user-group \
  -K SYS_UID_MIN=800 -K SYS_UID_MAX=899 -K SYS_GID_MIN=800 -K SYS_GID_MAX=899 \
  --no-create-home --home-dir "$home" --shell /bin/sh "$user"
usermod -p '*' "$user"
install -o root -g root -m 755 "$receiver" /usr/local/bin/deploy-portafolio

# Owned by root so the deploy user cannot authorize other keys.
install -d -o root -g root -m 755 "$home" "$home/.ssh"
printf 'restrict,command="/usr/local/bin/deploy-portafolio" %s\n' "$(cat "$public_key")" > "$home/.ssh/authorized_keys"
chmod 644 "$home/.ssh/authorized_keys"

chown -R "$user:$user" "$site"
chmod -R u+rwX,go+rX,go-w "$site"
echo "READY: $user can publish to $site"
