# Commencer ici : votre premier mod

**Aucune expérience de développement requise. Commencez par le compagnon, puis ajoutez ce dont vous avez besoin.**

## 1. Ouvrir le guide sans rien installer
Ouvrez **VIEWER-GUIDE.html** dans votre navigateur. Il fonctionne hors ligne, contient toutes les commandes et tous les prompts de création, et propose une zone de recherche. Il ne lance ni n'installe aucun mod.

## 2. Vérifier l'application
Ce sont des mods communautaires pour **Claude Code**, testés avec la CLI en version **2.1.287** sur macOS le 2 octobre 2026. Ce ne sont ni des extensions de navigateur, ni des modules pour le chat Claude habituel. Il vous faut un Claude Code installé et connecté, qui prend en charge les mods, avec une offre compatible ou un compte API. Consultez l'installation officielle : https://code.claude.com/docs/en/quickstart

Ouvrez Terminal et lancez :
```bash
claude --version
```
Si la commande est introuvable, suivez d'abord l'installation officielle. Il vous faut aussi Git pour installer depuis la marketplace et pour certaines fonctions de projet. Les scripts utilitaires utilisent Bash et Python 3. Vérifiez avec `git --version` et `python3 --version`. Sous Windows, les commandes supposent WSL ; Windows et Linux n'ont pas été testés en conditions réelles. Les boutons Open et Reveal du Bac de sortie (Output Tray) exigent macOS pour l'instant.

## 3. Essayer un mod sans l'installer durablement
Décompressez ce kit, ouvrez Terminal, tapez `cd ` (avec l'espace), glissez le dossier extrait **kit-mods-xais-main** dans Terminal et appuyez sur Entrée. Lancez ensuite :
```bash
bash scripts/try.sh terminal-pet
```
Le script copie un petit projet d'exemple dans un nouveau dossier temporaire et y démarre Claude Code en ne demandant que le plugin Compagnon du terminal (Terminal Pet) de ce kit. Vos plugins et réglages utilisateur existants peuvent quand même se charger. Le script ne change pas vos réglages de plugins habituels et n'écrase pas une démonstration précédente. Lisez la demande de confiance du dossier habituelle si elle apparaît.

Dans la zone de saisie de Claude, tapez :
```text
/pet party
```
Le compagnon fait la fête. Tapez ensuite `/pet off` pour le masquer, puis `/exit` pour quitter la session temporaire. Les fichiers temporaires restent dans le dossier affiché jusqu'à ce que vous les supprimiez ou que votre système les nettoie.

## 4. Installer pour tous vos projets
Lancez dans Terminal :
```bash
claude plugin marketplace add XAISoLABS/kit-mods-xais --scope user
claude plugin install terminal-pet@xais-mods --scope user
```
Ouvrez ensuite une nouvelle session Claude Code. Pour une installation locale à partir du seul ZIP, lancez plutôt `claude plugin marketplace add . --scope user` depuis la racine du kit extrait. Gardez alors ce dossier à un emplacement stable tant que vous utilisez la marketplace locale.

## 5. Vous préférez un seul projet ?
Ouvrez Terminal dans le dossier de ce projet. Ajoutez la marketplace et installez en portée projet :
```bash
claude plugin marketplace add XAISoLABS/kit-mods-xais --scope project
claude plugin install terminal-pet@xais-mods --scope project
```
Les réglages de projet peuvent être partagés avec vos collaborateurs ; relisez-les avant de les commiter. Pour un choix privé, limité à ce projet, utilisez plutôt `--scope local`. N'installez pas dans toutes les portées « au cas où » : choisissez celle que vous voulez vraiment.

## 6. L'application de bureau est une session à part
Choisissez le même dossier de projet dans l'espace **Claude Code** de l'application de bureau et ouvrez une nouvelle session de code après l'installation. Si elle garde d'anciens réglages, quittez complètement l'application et rouvrez-la. Un lancement `claude --plugin-dir ...` dans le terminal n'ajoute pas de mod à un chat déjà ouvert dans l'application de bureau. Une conversation Claude ordinaire n'est pas une session de projet Claude Code. La prise en charge varie selon la version et l'interface ; un test d'interface simulée ne prouve pas le résultat réel dans l'application de bureau.

## 7. Choisir votre prochain mod
Lisez le guide ou le catalogue du README. Essayez ensuite la Jauge de contexte (Context Meter), puis la Carte thermique, la Boîte noire, le Bac de sortie et le Reçu. L'Aiguilleur change le choix du modèle. La Passation écrit des fichiers et peut appeler un modèle. Choisissez ces deux-là en connaissance de cause.

## 8. Désactiver ce kit
Depuis la racine du kit extrait :
```bash
bash scripts/manage.sh disable user all
```
Pour une installation de projet, lancez `bash /path/to/kit/scripts/manage.sh disable project all` depuis le dossier de ce projet. Remplacez `/path/to/kit` par le chemin réel du dossier extrait ; glisser le script dans Terminal est un moyen simple de l'obtenir. Recommencez avec `local` si c'est la portée que vous avez utilisée. Fermez ensuite les anciennes sessions. Cette commande ne vise que les dix plugins de ce kit, pas vos autres plugins.

**Ensuite :** [Portées et dépannage](guides/SETUP-AND-TROUBLESHOOTING.md) · [Créez le vôtre](guides/BUILD-YOUR-OWN.md) · [Données et désinstallation](guides/DATA-AND-REMOVAL.md)
