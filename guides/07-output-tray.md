# 07 · Bac de sortie (Output Tray)

Retrouver les fichiers que Claude vient de créer.

## Ce qu'il fait
Rassemble dans un panneau les nouveaux fichiers créés pendant la session, avec des actions pour copier, ouvrir et afficher dans le Finder.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install output-tray@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install output-tray@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh output-tray
```

## L'utiliser dans Claude Code
Lancez /tray show, envoyez le prompt qui crée des fichiers, puis /tray list. Ce kit fait passer Open et Reveal par le Finder de macOS.

```text
/tray show
/tray list
/tray open 1
/tray reveal 1
/tray copy 1
/tray close
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Crée demo-output s'il n'existe pas. Écris une courte explication de ce projet de démonstration dans demo-output/project-overview.md et un inventaire des fichiers dans demo-output/file-inventory.csv. Si l'un des deux existe déjà, utilise un nouveau nom numéroté. Utilise l'outil Write pour chaque fichier. Ne modifie aucun fichier existant.
```

### Puis-je le piloter en langage courant ?
« Ouvre le bac de sortie » ou « Liste les fichiers du bac de sortie » passent par un outil enregistré. Le modèle ne peut pas utiliser cet outil pour ouvrir des fichiers.

## Le désactiver
Tapez /tray close. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable output-tray@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Il liste les fichiers nouvellement créés, pas tous les fichiers modifiés. Lancez le suivi avant le travail. Clear vide la liste, pas les fichiers. Open et Reveal pour Mac ne sont pas un outil d'ouverture multiplateforme.

## Créer votre version
Copiez [le prompt de création complet](../prompts/07-output-tray.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/output-tray/hooks/output-tray.mjs) · [Tests](../plugins/output-tray/tests/output-tray.test.ts)
