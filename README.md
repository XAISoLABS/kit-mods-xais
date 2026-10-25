<p align="center"><img src="assets/cover.jpg" alt="Kit de mods XAIS : dix mods pour Claude Code, des guides clairs, créez le vôtre" width="100%"></p>

# Faites de Claude Code votre outil

**Dix mods livrés avec leur code source. Dix prompts de création complets. Un guide pour débutants qui vous dit où taper chaque commande.**

Un mod est le changement que vous voulez. Un plugin est le paquet qui l'apporte dans Claude Code. Commencez par un petit compagnon, suivez votre travail sur une frise chronologique, retrouvez les fichiers créés par Claude et laissez-vous un point de reprise utile.

[Commencer ici](START-HERE.md) · [Guide HTML](VIEWER-GUIDE.html) · [Créez le vôtre](guides/BUILD-YOUR-OWN.md) · [Tout désactiver](guides/DATA-AND-REMOVAL.md)

## Premier résultat
Claude Code installé et connecté, lancez dans Terminal :
```bash
claude plugin marketplace add XAISoLABS/kit-mods-xais --scope user
claude plugin install terminal-pet@xais-mods --scope user
```
Ouvrez une nouvelle session Claude Code. Dans sa zone de saisie, tapez `/pet party`. Pour le masquer, tapez `/pet off`.

Vous préférez un essai temporaire ? Téléchargez le kit, ouvrez Terminal dans le dossier extrait et lancez `bash scripts/try.sh terminal-pet`. Un nouveau dossier de démonstration est créé ; vos réglages de plugins habituels ne changent pas.

## Choisissez le changement voulu
| Mod | À quoi sert-il ? | Pour commencer, dans Claude Code |
|---|---|---|
| [Compagnon du terminal (Terminal Pet)](guides/01-terminal-pet.md) | Un peu de compagnie pendant que Claude travaille. | `/pet on` |
| [Thème Aube (Dawn Skin)](guides/02-dawn-skin.md) | Un travail plus facile à parcourir des yeux. | `/skin on` |
| [Jauge de contexte (Context Meter)](guides/03-context-meter.md) | Voir le remplissage de la conversation. | Automatique, sans commande slash. |
| [Carte thermique du dépôt (Repo Heatmap)](guides/04-repo-heatmap.md) | Voir quels fichiers Claude touche. | `/heatmap open` |
| [Boîte noire (Flight Recorder)](guides/05-flight-recorder.md) | Voir le travail se dérouler sur une frise chronologique. | `/timeline open` |
| [Aiguilleur de modèles (Model Router)](guides/06-model-router.md) | Choisir un modèle plus léger pour les tâches annexes. | `/router on` |
| [Bac de sortie (Output Tray)](guides/07-output-tray.md) | Retrouver les fichiers que Claude vient de créer. | `/tray show` |
| [Reçu des modifications (Changes Receipt)](guides/08-changes-receipt.md) | Obtenir la liste claire de ce qui a changé. | `/receipt on` |
| [Signets de session (Session Bookmarks)](guides/09-session-bookmarks.md) | Vous laisser une note utile pour « revenir ici ». | `/bm save Login walkthrough` |
| [Passation automatique (Auto Handoff)](guides/10-auto-handoff.md) | Laisser au prochain chat un point de départ utile. | `/autohandoff` |

Chaque guide donne l'installation pour l'utilisateur et pour un projet, le lancement temporaire, les commandes, un prompt de démonstration, le moyen de désactivation, les limites et le cahier des charges complet pour le reconstruire.

## Contenu du kit
- **VIEWER-GUIDE.html** : guide hors ligne, avec recherche et boutons de copie. Téléchargez-le avant de l'ouvrir ; GitHub n'affiche que le code HTML.
- **prompts/** : dix cahiers des charges complets et modifiables.
- **plugins/** : le code source réel, les manifestes et les tests. Aucun réglage personnel ni export de chat.
- **demo-project/** : un parcours de connexion fictif à explorer sans toucher à votre propre travail.
- **scripts/** : démonstration temporaire, installation, désactivation et désinstallation ciblées, et contrôles.
- **templates/starter-mod/** : un tout petit mod piloté par les événements, pour apprendre.

## Comment les pièces s'assemblent
![De l'événement au mod, puis au résultat](assets/how-it-works.svg)

Claude Code signale un événement. Le mod le traite. Votre écran ou votre façon de travailler change. Certains changements ne font qu'afficher des informations. D'autres écrivent des fichiers ou changent le modèle utilisé. Le guide vous dit lesquels.

## Compatibilité et limites, sans détour
Publication 1.0.0, vérifiée avec Claude Code 2.1.287 sur macOS le 2 octobre 2026. Ce sont des mods communautaires pour Claude Code, pas pour le chat Claude habituel sur le web. Les API de l'hôte et les modèles disponibles peuvent changer. Les tests unitaires utilisent des interfaces simulées de terminal et de bureau ; ils ne certifient pas le comportement de bout en bout dans l'application de bureau. Les boutons Open et Reveal du Bac de sortie dépendent de macOS. Une tâche annexe aiguillée vers un modèle moins cher peut donner une réponse différente. Les coûts sont des estimations en dollars US, pas des montants facturés par votre abonnement. Voir la [vérification](VERIFICATION.md).

## En ajouter plusieurs, ou désactiver le kit
Après avoir ajouté la marketplace, depuis la racine du kit téléchargé :
```bash
bash scripts/manage.sh install user all
```
Cette commande installe explicitement les dix mods, y compris l'aiguillage et la passation automatique. Commencez par un seul si vous ne voulez que des changements visuels. Ouvrez un seul panneau latéral à la fois.

Pour désactiver uniquement ce kit, en portée utilisateur :
```bash
bash scripts/manage.sh disable user all
```
Fermez ensuite les anciennes sessions. Les installations en portée projet ou locale demandent la même action, dans le dossier du projet concerné et avec cette portée. [Guide complet de désinstallation](guides/DATA-AND-REMOVAL.md).

## Créez le vôtre
Ouvrez un fichier de `prompts/`, copiez tout le cahier des charges et demandez à Claude Code de le construire dans un nouveau dossier. Chaque prompt définit le comportement, les commandes, les cas d'échec et les critères d'acceptation. Lancez `bash scripts/check.sh` pour valider le kit livré. Un bon prompt rend un build plus clair ; il ne remplace pas les tests.

## À propos
Projet communautaire indépendant, publié par XAIS. Ni affilié à Anthropic, ni approuvé par Anthropic. D'après un kit open source sous licence MIT ; voir LICENSE. Aucun abonnement à un modèle ni crédit d'API n'est inclus.
