#!/usr/bin/env bash
set -euo pipefail

template="${1:?Pass the template directory}"
cd "$(dirname "$0")/../$template"

health=/health
port=18080
if [[ "$template" == vite-react-spa ]]; then
  npm ci
  npm run build
  PORT=$port node node_modules/vite/bin/vite.js preview &
  server=$!
  trap 'kill "$server" 2>/dev/null || true' EXIT
else
  image="bavrik-smoke-$template"
  docker build --check .
  docker build --load -t "$image" .
  args=(-e "PORT=$port")
  case "$template" in
    django-starter)
      export DJANGO_SECRET_KEY="$(node -p 'require("node:crypto").randomBytes(48).toString("base64url")')"
      args+=(-e DJANGO_SECRET_KEY)
      ;;
    nextjs-app) health=/api/health ;;
    telegram-bot-node)
      export TELEGRAM_WEBHOOK_SECRET="$(node -p 'require("node:crypto").randomBytes(32).toString("base64url")')"
      args+=(-e TELEGRAM_WEBHOOK_SECRET)
      ;;
  esac
  container=$(docker run --detach -p "127.0.0.1::$port" "${args[@]}" "$image")
  trap 'docker rm -f "$container" >/dev/null' EXIT
  mapping=$(docker port "$container" "$port/tcp")
  port=${mapping##*:}
fi

url="http://127.0.0.1:$port"
if ! status=$(curl --fail --silent --show-error --retry 20 --retry-all-errors --retry-delay 1 --max-time 3 \
  --output /dev/null --write-out '%{http_code}' "$url$health"); then
  if [[ -n "${container:-}" ]]; then docker logs "$container"; fi
  exit 1
fi
[[ "$status" == 200 ]]
printf '%s %s\n' "$health" "$status"
if [[ "$template" == django-starter ]]; then
  curl --fail --silent --show-error "$url/static/site.css"
elif [[ "$template" == telegram-bot-node ]]; then
  denied=$(curl --silent --output /dev/null --write-out '%{http_code}' --data '{}' "$url/webhook")
  [[ "$denied" == 403 ]]
  curl --fail --silent --show-error \
    -H "X-Telegram-Bot-Api-Secret-Token: $TELEGRAM_WEBHOOK_SECRET" \
    --data '{"message":{"chat":{"id":1},"text":"/start"}}' "$url/webhook" |
    node -e 'const r = JSON.parse(require("node:fs").readFileSync(0, "utf8")); require("node:assert/strict").equal(r.method, "sendMessage")'
elif [[ "$template" == nestjs-sqlite ]]; then
  curl --fail --silent --show-error --json '{"body":"survives a restart"}' "$url/notes"
  docker restart "$container" >/dev/null
  mapping=$(docker port "$container" 18080/tcp)
  curl --fail --silent --show-error --retry 20 --retry-all-errors --retry-delay 1 "http://127.0.0.1:${mapping##*:}/notes" |
    grep -q "survives a restart"
fi
