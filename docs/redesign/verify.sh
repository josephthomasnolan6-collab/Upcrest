#!/bin/sh
# Run from the repository root with BASE pointing at a local project mount.
# No external submissions. The provider test is deliberately excluded.
set -eu
export BASE=${BASE:-http://localhost:3000/Upcrest/}
case "$BASE" in http://localhost:*|http://127.0.0.1:*) ;; *) echo "Use a local preview" >&2; exit 1 ;; esac
node _release/delivery.test.mjs
python _release/check.py
for suite in release links navigation mobile trades; do
  python "docs/redesign/$suite.py"
done
