# 09 · Signets de session (Session Bookmarks)

Vous laisser une note utile pour « revenir ici ».

## Ce qu'il fait
Enregistre un titre et une courte note avec la référence du projet et de la session, pour retrouver la conversation.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install session-bookmarks@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install session-bookmarks@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh session-bookmarks
```

## L'utiliser dans Claude Code
Lancez /bm save Login walkthrough, puis /bm list. Utilisez /bm resume 1 et collez la commande copiée dans un nouveau terminal.

```text
/bm save Login walkthrough
/bm list
/bm find login
/bm open
/bm resume 1
/bm close
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Ajoute un signet à cette session, intitulé « Login walkthrough », avec la note « Fichiers d'authentification lus ; prochaine étape : rédiger une présentation en termes simples. »
```

### Puis-je le piloter en langage courant ?
« Ajoute un signet à cette session » et « Retrouve mon signet sur la connexion » sont pris en charge.

## Le désactiver
Tapez /bm close. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable session-bookmarks@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
La reprise copie une commande de terminal ; elle ne change pas le chat ouvert dans l'application de bureau. Le dossier et la transcription d'origine doivent toujours exister. Un /bm sans texte fait un court appel au modèle pour proposer un titre ; une note explicite évite cet appel.

## Créer votre version
Copiez [le prompt de création complet](../prompts/09-session-bookmarks.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/session-bookmarks/hooks/session-bookmarks.mjs) · [Tests](../plugins/session-bookmarks/tests/session-bookmarks.test.ts)
