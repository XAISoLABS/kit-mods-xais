# 04 · Carte thermique du dépôt (Repo Heatmap)

Voir quels fichiers Claude touche.

## Ce qu'il fait
Dessine une carte des fichiers du projet en cours. La surface de chaque fichier reflète sa taille, et les couleurs réagissent aux lectures, aux recherches, aux modifications et aux opérations en échec.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install repo-heatmap@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install repo-heatmap@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh repo-heatmap
```

## L'utiliser dans Claude Code
Dans le projet de démonstration, ouvrez /heatmap avant d'envoyer le prompt. Regardez les fichiers s'allumer pendant que Claude travaille.

```text
/heatmap open
/heatmap size lines
/heatmap rescan
/heatmap reset
/heatmap close
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Examine le parcours de connexion, de src/ui/LoginForm.tsx à src/auth/login.ts, session.ts et tokens.ts. Lis les fichiers et explique comment un utilisateur se connecte. Ne modifie rien.
```

### Puis-je le piloter en langage courant ?
Ouvrez-la avec /heatmap. L'examen lui-même est un prompt ordinaire, en langage courant.

## Le désactiver
Tapez /heatmap close. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable repo-heatmap@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Elle suit l'activité observée pendant cette session. Un fichier très coloré ne prouve ni son importance ni la présence d'un bug. Une partie de l'activité du shell est déduite et peut ne pas correspondre parfaitement.

## Créer votre version
Copiez [le prompt de création complet](../prompts/04-repo-heatmap.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/repo-heatmap/hooks/repo-heatmap.mjs) · [Tests](../plugins/repo-heatmap/tests/repo-heatmap.test.ts)
