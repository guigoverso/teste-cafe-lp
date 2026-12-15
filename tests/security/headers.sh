#!/usr/bin/env bash
# Itens 1-3, 10: captura cabeçalhos e respostas de erro. Uso: bash tests/security/headers.sh [URL]
URL="${1:-http://localhost:3001}"
OUT="$(dirname "$0")/../../reports/security"
mkdir -p "$OUT"
curl -si "$URL/" > "$OUT/headers-home.txt"
curl -si "$URL/nao-existe" > "$OUT/erro-404.txt"
curl -si "$URL/api/x" > "$OUT/erro-404-api.txt"
for h in X-Frame-Options X-Content-Type-Options Content-Security-Policy Referrer-Policy Strict-Transport-Security Server X-Powered-By; do
  v=$(grep -i "^$h:" "$OUT/headers-home.txt" | tr -d '\r')
  echo "${v:-$h: (ausente)}"
done
for p in /.git/config /.env /server/index.js "/..%2fserver/index.js" /data/leads.jsonl /package.json; do
  echo "$p -> $(curl -s --path-as-is -o /dev/null -w '%{http_code}' "$URL$p")"
done
