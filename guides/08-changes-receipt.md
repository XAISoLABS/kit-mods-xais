# 08 · Reçu des modifications (Changes Receipt)

Obtenir la liste claire de ce qui a changé.

## Ce qu'il fait
Résume les fichiers créés, modifiés et supprimés pendant un tour suivi. Il sépare les modifications réussies des tentatives en échec.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install changes-receipt@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install changes-receipt@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh changes-receipt
```

## L'utiliser dans Claude Code
Lancez /receipt on avant le prompt qui crée des fichiers. Attendez que Claude ait terminé, puis lancez /receipt last.

```text
/receipt on
/receipt open
/receipt last
/receipt close
/receipt off
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Crée demo-output si besoin. Utilise l'outil Write pour créer demo-output/receipt-example.md avec trois puces sur le parcours de connexion. Si ce nom de fichier existe, crée un nouveau nom numéroté. Ne modifie aucun autre fichier.
```

### Puis-je le piloter en langage courant ?
« Montre le reçu des modifications » est pris en charge. Les commandes slash restent le moyen le plus clair de consulter le dernier tour suivi.

## Le désactiver
Tapez /receipt off. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable changes-receipt@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Un reçu n'est ni une annulation, ni une sauvegarde, ni une attribution parfaite. D'autres programmes qui modifient des fichiers au même moment peuvent fausser les instantanés. Il ne reconstitue pas les anciennes sessions.

## Créer votre version
Copiez [le prompt de création complet](../prompts/08-changes-receipt.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/changes-receipt/hooks/changes-receipt.mjs) · [Tests](../plugins/changes-receipt/tests/changes-receipt.test.ts)
