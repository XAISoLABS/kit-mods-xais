#!/usr/bin/env bash
set -euo pipefail
kit_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
selection=${1:-terminal-pet}
mods=(terminal-pet dawn-skin context-meter repo-heatmap flight-recorder model-router output-tray changes-receipt session-bookmarks auto-handoff)
if [[ "$selection" != all ]]; then
 found=false
 for mod in "${mods[@]}"; do [[ "$mod" != "$selection" ]] || found=true; done
 if [[ "$found" != true ]]; then echo 'Mod inconnu ; choisissez un nom de dossier de plugin ou all.' >&2; exit 2; fi
 mods=("$selection")
fi
command -v claude >/dev/null || { echo 'Installez d’abord Claude Code.' >&2; exit 1; }
command -v python3 >/dev/null || { echo 'Python 3 est nécessaire pour copier la démo sans risque.' >&2; exit 1; }
demo_dir=$(mktemp -d "${TMPDIR:-/tmp}/claude-mods-demo.XXXXXX")
python3 - "$kit_dir/demo-project" "$demo_dir" <<'COPY'
import shutil,sys
shutil.copytree(sys.argv[1], sys.argv[2], dirs_exist_ok=True)
COPY
export SESSION_BOOKMARKS_FILE="$demo_dir/.demo-bookmarks/bookmarks.json"
printf 'Nouvelle démo : %s
Aucune démo existante n’a été réinitialisée. Tapez /exit pour terminer.
' "$demo_dir"
cd -- "$demo_dir"
args=()
for mod in "${mods[@]}"; do args+=(--plugin-dir "$kit_dir/plugins/$mod"); done
exec claude "${args[@]}"
