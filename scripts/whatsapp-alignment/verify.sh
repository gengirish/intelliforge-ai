#!/usr/bin/env bash
# WhatsApp display-name alignment: verify the rendered site.
#
# Usage:  bash scripts/whatsapp-alignment/verify.sh [BASE_URL]
#   BASE_URL defaults to http://localhost:3000 (run `npm run build && npm start`).
#   For a protected Vercel preview, export CURL_EXTRA_ARGS, e.g.
#   CURL_EXTRA_ARGS='-H x-vercel-protection-bypass:<secret>'.
#
# Checks, per page:
#   1. "Intelliforge Digital Services" appears verbatim in the VISIBLE text
#      (<head>, <script>, <style> and tags stripped before matching).
#   2. No "[CONFIRM:" legal placeholders remain (blocks production).
# Plus: /contact has the exact wa.me link, and wa.me resolves to that number.
# Exits non-zero if any check fails.
set -u

BASE_URL="${1:-http://localhost:3000}"
BASE_URL="${BASE_URL%/}"
NAME="Intelliforge Digital Services"
WA_URL="https://wa.me/918555960837"
WA_PHONE="918555960837"
PAGES=(/ /about /contact /privacy /terms)

fail=0
pass() { printf '  PASS  %s\n' "$1"; }
bad()  { printf '  FAIL  %s\n' "$1"; fail=1; }

fetch() { curl -sSL --max-time 30 ${CURL_EXTRA_ARGS:-} "$1"; }

visible_text() {
  perl -0pe 's/<!--.*?-->//gs; s/<head\b.*?<\/head>//gis; s/<script\b.*?<\/script>//gis; s/<style\b.*?<\/style>//gis; s/<[^>]+>/ /g; s/&amp;/&/g; s/&nbsp;|&#160;/ /g; s/\s+/ /g'
}

echo "Base URL: $BASE_URL"
for page in "${PAGES[@]}"; do
  echo "[$page]"
  html="$(fetch "$BASE_URL$page")" || { bad "fetch failed"; continue; }
  text="$(printf '%s' "$html" | visible_text)"

  count="$(printf '%s' "$text" | grep -o "$NAME" | wc -l | tr -d ' ')"
  if [ "$count" -gt 0 ]; then pass "name visible ($count x)"; else bad "\"$NAME\" not in visible text"; fi

  confirms="$(printf '%s' "$text" | grep -o '\[CONFIRM:' | wc -l | tr -d ' ')"
  if [ "$confirms" -eq 0 ]; then pass "no [CONFIRM] placeholders"; else bad "$confirms [CONFIRM] placeholder(s) left to fill"; fi

  if [ "$page" = "/contact" ]; then
    if printf '%s' "$html" | grep -q "href=\"$WA_URL\""; then pass "exact link $WA_URL"; else bad "missing href=\"$WA_URL\""; fi
    label="WhatsApp: +91 85559 60837 ($NAME)"
    if printf '%s' "$text" | grep -qF "$label"; then pass "label \"$label\""; else bad "missing label \"$label\""; fi
  fi
done

echo "[wa.me resolution]"
final="$(curl -sSL -o /dev/null -w '%{url_effective}' --max-time 30 "$WA_URL")"
if printf '%s' "$final" | grep -q "phone=$WA_PHONE"; then pass "$WA_URL -> $final"; else bad "$WA_URL resolved to $final"; fi

echo
if [ "$fail" -eq 0 ]; then echo "ALL CHECKS PASSED"; else echo "SOME CHECKS FAILED"; fi
exit "$fail"
