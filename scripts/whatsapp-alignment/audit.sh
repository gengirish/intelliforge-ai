#!/usr/bin/env bash
# WhatsApp display-name alignment audit (read-only).
# Greps tracked source for every spelling of the business name and the
# rejected "AI Hub" wording. Run from repo root: bash scripts/whatsapp-alignment/audit.sh
set -u
cd "$(git rev-parse --show-toplevel)"

INCLUDE=(app components lib public data e2e next.config.ts package.json)

section() { printf '\n===== %s =====\n' "$1"; }

section '"AI Hub" (case-insensitive)'
git grep -n -i -I 'AI Hub' -- "${INCLUDE[@]}" || echo "(no matches)"

section '"Intelliforge Digital" / "IntelliForge Digital" (case-insensitive)'
git grep -n -i -I 'Intelliforge Digital' -- "${INCLUDE[@]}" || echo "(no matches)"

section 'Exact "Intelliforge" (lowercase f) spellings'
git grep -n -I -w 'Intelliforge' -- "${INCLUDE[@]}" || echo "(no matches)"

section '"IntelliForge" count per file (brand wordmark, top 40)'
git grep -c -I 'IntelliForge' -- "${INCLUDE[@]}" | sort -t: -k2 -nr | head -40

section 'siteConfig.name usages'
git grep -n -I 'siteConfig.name' -- "${INCLUDE[@]}" || echo "(no matches)"
