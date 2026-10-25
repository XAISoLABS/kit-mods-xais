#!/usr/bin/env bash
set -euo pipefail
action=${1:-}; scope=${2:-}; selection=${3:-}
case "$action" in install|enable|disable|uninstall) ;; *) echo 'Usage : bash manage.sh install|enable|disable|uninstall user|project|local MOD|all' >&2; exit 2;; esac
case "$scope" in user|project|local) ;; *) echo 'Choisissez la portée user, project ou local.' >&2; exit 2;; esac
mods=(terminal-pet dawn-skin context-meter repo-heatmap flight-recorder model-router output-tray changes-receipt session-bookmarks auto-handoff)
if [[ "$selection" != all ]]; then
 found=false
 for mod in "${mods[@]}"; do [[ "$mod" != "$selection" ]] || found=true; done
 if [[ "$found" != true ]]; then echo 'Mod inconnu. Utilisez un nom de dossier de plugins/ ou all.' >&2; exit 2; fi
 mods=("$selection")
fi
command -v claude >/dev/null || { echo 'Installez d’abord Claude Code.' >&2; exit 1; }
failed=0
for mod in "${mods[@]}"; do
 args=(plugin "$action" "$mod@xais-mods" --scope "$scope")
 [[ "$action" != uninstall ]] || args+=(--keep-data)
 if ! claude "${args[@]}"; then echo "Échec : $action $mod en portée $scope" >&2; failed=1; fi
done
if [[ $failed == 0 ]]; then echo 'Commandes réussies. Fermez les anciennes sessions et ouvrez une nouvelle session Claude Code.'; fi
exit "$failed"
