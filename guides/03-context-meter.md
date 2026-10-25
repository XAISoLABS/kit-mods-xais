# 03 · Jauge de contexte (Context Meter)

Voir le remplissage de la conversation.

## Ce qu'il fait
Affiche au-dessus de la zone de saisie le remplissage de la conversation, le coût de la session et, quand elles sont disponibles, les mesures des limites d'usage. Voyez-la comme une jauge de tableau de bord.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install context-meter@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install context-meter@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh context-meter
```

## L'utiliser dans Claude Code
Elle apparaît automatiquement après le chargement. Envoyez un message ordinaire et attendez une mesure. Il n'existe pas de commande /context-meter.

```text
Automatique, sans commande slash.
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Lis README.md et explique ce projet en termes simples.
```

### Puis-je le piloter en langage courant ?
C'est automatique. Aucun prompt particulier n'est nécessaire.

## Le désactiver
Désactivez le plugin et ouvrez une nouvelle session. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable context-meter@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Une conversation pleine n'est pas une mesure d'intelligence. Les dollars correspondent à l'équivalent d'un usage API, pas à un montant prélevé sur votre abonnement. Une donnée d'usage absente peut être indisponible, pas nulle.

## Créer votre version
Copiez [le prompt de création complet](../prompts/03-context-meter.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/context-meter/hooks/context-meter.mjs) · [Tests](../plugins/context-meter/tests/context-meter.test.ts)
