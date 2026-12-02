#!/usr/bin/env bash
# Layer A clean for samarthnayyar.com.
# Strips invisible Unicode (zero-width chars, bidi overrides, tag chars, BOMs)
# from site copy. Spaces are left alone (--no-normalize-spaces); emoji glue and
# legitimate joiners are kept (cleaner defaults). No prose, image or metadata changes.
#
# Cleans:  *.html *.md *.json *.txt *.xml *.svg
# Audits only (reports, never rewrites): *.js *.css
#
# Usage (from repo root):  bash .github/layer-a/clean-site.sh
# Scripts: github.com/guillaumemeyer/watermarks-remover @ 5a62be6 (MIT), see LICENSE in this folder.
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
TOOLS="$ROOT/.github/layer-a"
cd "$ROOT"

changed=0; removed_total=0; files=0
tmp="$(mktemp)"; trap 'rm -f "$tmp" "$tmp.stats"' EXIT

while IFS= read -r -d '' f; do
  files=$((files + 1))
  python3 "$TOOLS/clean_text.py" "$f" -o "$tmp" --stats --no-normalize-spaces 2> "$tmp.stats"
  if ! cmp -s "$f" "$tmp"; then
    n=$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); print(d["removed_count"]+d["replaced_count"])' "$tmp.stats")
    detail=$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); print(json.dumps({**d["removed"], **d["replaced"]}, ensure_ascii=True))' "$tmp.stats")
    cat "$tmp" > "$f"   # keep file mode
    echo "cleaned $f: $n chars $detail"
    changed=$((changed + 1)); removed_total=$((removed_total + n))
  fi
done < <(find . -path ./.git -prune -o -path ./.github -prune -o -type f \
  \( -name '*.html' -o -name '*.md' -o -name '*.json' -o -name '*.txt' -o -name '*.xml' -o -name '*.svg' \) -print0)

# Detect-only pass on code files: report, never rewrite.
while IFS= read -r -d '' f; do
  if ! python3 "$TOOLS/inspect_text.py" "$f" > "$tmp" 2>/dev/null; then
    echo "::warning file=$f::Layer A: invisible Unicode in code file (not auto-cleaned)"
    sed 's/^/    /' "$tmp"
  fi
done < <(find . -path ./.git -prune -o -path ./.github -prune -o -type f \( -name '*.js' -o -name '*.css' \) -print0)

echo "Layer A: scanned $files copy files, cleaned $changed, removed $removed_total chars"
