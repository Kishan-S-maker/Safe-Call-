#!/usr/bin/env bash
set -euo pipefail
cd /home/roamware/SafeCall-main
if [[ $EUID -ne 0 ]]; then
    echo 'Run with: sudo bash deploy/install.sh' >&2
    exit 1
fi
test -f client/dist/index.html
test -f server/dist/index.js
config=/etc/nginx/conf.d/wholesale.conf
backup="${config}.safe-call-backup-$(date +%Y%m%d%H%M%S)"
cp -p "$config" "$backup"
install -m 644 deploy/nginx-safe-call.conf /etc/nginx/default.d/safe-call.conf
# This host has a separate IP server block; include the route there too.
python3 - <<'PY'
from pathlib import Path
p = Path('/etc/nginx/conf.d/wholesale.conf')
s = p.read_text()
include = '    include /etc/nginx/default.d/safe-call.conf;'
if include not in s:
    anchor = '    server_name 10.10.51.76;'
    if anchor not in s:
        raise SystemExit('Expected IP server block not found; review Nginx configuration.')
    p.write_text(s.replace(anchor, anchor + '\n' + include, 1))
PY
if ! nginx -t; then
    cp -p "$backup" "$config"
    rm /etc/nginx/default.d/safe-call.conf
    exit 1
fi
install -m 644 deploy/safe-call.service /etc/systemd/system/safe-call.service
systemctl daemon-reload
systemctl enable --now safe-call
systemctl reload nginx
curl --fail --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:5022/api/health
curl --fail -H 'Host: 10.10.51.76' http://127.0.0.1/safe-call/api/health
