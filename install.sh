#!/usr/bin/env sh
# Install claude-web-skills into Claude Code.
#   ./install.sh            install for your user   (~/.claude/skills)
#   ./install.sh --project  install into this repo  (./.claude/skills)
set -eu

REPO="https://github.com/velutinous/claude-web-skills"
DEST="$HOME/.claude/skills"
[ "${1:-}" = "--project" ] && DEST="$(pwd)/.claude/skills"

SRC="$(cd "$(dirname "$0")" 2>/dev/null && pwd)/skills"
TMP=""
if [ ! -f "$SRC/ship-check/SKILL.md" ]; then
  TMP="$(mktemp -d)"
  trap 'rm -rf "$TMP"' EXIT
  git clone --quiet --depth 1 "$REPO" "$TMP/repo"
  SRC="$TMP/repo/skills"
fi

mkdir -p "$DEST"
for dir in "$SRC"/*/; do
  name="$(basename "$dir")"
  rm -rf "${DEST:?}/$name"
  cp -R "$dir" "$DEST/$name"
  echo "installed /$name"
done

echo "Done. Skills are in $DEST. Start a new Claude Code session to use them."
