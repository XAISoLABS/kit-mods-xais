# Où taper, portées et dépannage rapide

## Trois sortes d'instructions
Une **commande de terminal** demande à votre ordinateur d'installer ou de lancer quelque chose. Elle commence par `claude`, `bash`, `git` ou `cd`. Collez-la dans Terminal, à l'invite du shell, pas dans le chat.

Une **commande slash** dit à un mod chargé quoi faire. Collez `/pet party` ou `/tray list` dans la zone de saisie de Claude Code, une commande à la fois.

Un **prompt** est une phrase ordinaire qui demande à Claude de travailler. Certains mods réagissent automatiquement ; quelques-uns enregistrent un outil pour que Claude puisse les piloter par leur nom. Le langage courant ne remplace pas, en général, l'installation ou l'appel d'un mod.

## La portée, c'est l'endroit où se trouve l'interrupteur
- **Utilisateur :** votre choix par défaut pour tous vos projets. Il est stocké dans vos réglages utilisateur de Claude.
- **Projet :** les réglages partagés de ce dossier, en général `.claude/settings.json`. Vos coéquipiers les voient s'ils sont commités ; il leur faut quand même des logiciels et des permissions compatibles.
- **Locale :** votre choix privé pour ce projet, en général `.claude/settings.local.json`.
- **Temporaire :** `--plugin-dir` charge le code source dans le processus que vous lancez. Le fermer met fin à ce chargement. Cela ne désactive pas les autres plugins installés.

Un réglage plus étroit peut l'emporter sur un réglage plus large. Une politique d'organisation peut aussi restreindre les plugins. Si le comportement ne correspond pas à votre interrupteur utilisateur, examinez les réglages de projet et locaux avec les commandes de plugins de Claude. Ne supprimez pas des fichiers de réglages entiers pour régler le problème d'un seul plugin.

## Installer, activer et charger sont trois choses différentes
Installer rend un plugin disponible dans une portée. Activer allume un plugin installé dans cette portée. Une nouvelle session le charge. Si vous avez désactivé un plugin, réactivez-le explicitement :
```bash
claude plugin enable terminal-pet@xais-mods --scope user
```
Utilisez l'identifiant de marketplace que vous avez réellement installé : pour ce kit, `xais-mods`.

## Claude Code dit que la commande slash n'existe pas
Vérifiez que vous êtes dans Claude Code, pas dans un shell. Vérifiez que le plugin est installé et activé pour ce dossier, puis ouvrez une nouvelle session. `claude plugin list` affiche les plugins installés. La Jauge de contexte n'a pas de commande slash. Les noms sont `/timeline`, `/bm` et `/autohandoff`, pas les noms des dossiers des plugins.

## Ça marche dans Terminal, mais pas dans l'application de bureau
Un lancement temporaire dans le terminal ne charge le mod que dans ce processus. Installez en portée utilisateur, ou dans le dossier de projet exact choisi dans l'application de bureau. Ouvrez une nouvelle session de projet Claude Code. Vérifiez la version de l'application et sa prise en charge des mods ; le terminal et l'application de bureau peuvent différer. Testez un mod avant d'en combiner plusieurs.

## Un panneau est vide ou absent
Élargissez la fenêtre et fermez un autre panneau. Relancez la commande, puis faites une nouvelle tâche dans la même session. La Carte thermique suit l'activité sur les fichiers ; le Bac de sortie suit les nouveaux fichiers ; le Reçu a besoin d'un tour suivi terminé. Le travail fait dans un autre onglet n'apparaît pas forcément. `/tray list` et `/receipt last` donnent une version texte de secours.

## L'Aiguilleur n'affiche aucune économie
Une tâche annexe doit réellement tourner. Son modèle doit être reconnu et plus cher que la cible. L'Aiguilleur peut à juste titre le laisser inchangé. Les estimations ne sont ni des factures ni la promesse d'une réponse de même qualité. Gardez le mode par défaut, subagents ; changer de modèle à chaque étape peut coûter plus cher, à cause de la perte du cache.

## La reprise n'a pas changé de chat
Les signets copient une commande. Collez cette commande dans un nouveau terminal pour rouvrir la conversation d'origine. La passation est différente : ouvrez un nouveau chat dans le même projet et demandez-lui de lire le résumé. Ni l'un ni l'autre ne change de chat en un clic dans l'application de bureau.

## Essayer les dix en connaissance de cause
Depuis la racine du kit, `bash scripts/try.sh all` demande les dix mods pour une seule session de terminal. Plusieurs panneaux se partagent une place limitée : ouvrez-en un à la fois. L'Aiguilleur agira sur les tâches annexes prises en charge ; la Passation enregistre par défaut automatiquement vers 85 % de contexte. Cette combinaison n'a pas été certifiée en conditions réelles sur toutes les interfaces. Pour une installation durable, ajoutez d'abord la marketplace, puis utilisez `bash scripts/manage.sh install user all`.
