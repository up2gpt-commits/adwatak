#!/usr/bin/env bash
# Build + deploy adwatak.cloud to Cloudflare Workers with the production config.
# Exits non-zero on any gate failure so the nightly job can abort before publishing.
set -euo pipefail

cd /home/ops123/adwatak
export PATH=/home/ops123/.hermes/node/bin:/usr/local/bin:/usr/bin:/bin:$PATH

# Credentials live in the Windows desktop env file (never committed).
ENV_FILE="/mnt/c/Users/SO__W/Desktop/cloudflare.env"
if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
fi

if [ -z "${CLOUDFLARE_API_TOKEN:-}" ]; then
  echo "FAIL: CLOUDFLARE_API_TOKEN missing (expected in $ENV_FILE)" >&2
  exit 2
fi

echo "== tsc =="
npx tsc --noEmit

echo "== build =="
npx opennextjs-cloudflare build 2>&1 | tail -3

echo "== deploy (wrangler.prod.jsonc) =="
npx wrangler deploy --config wrangler.prod.jsonc 2>&1 | tail -6
