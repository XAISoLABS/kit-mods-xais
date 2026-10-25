# 06 · Aiguilleur de modèles (Model Router)

Choisir un modèle plus léger pour les tâches annexes.

## Ce qu'il fait
Aiguille par défaut vers Sonnet les étapes prises en charge des sous-agents, pendant que la conversation principale garde son propre modèle. Haiku est une option.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install model-router@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install model-router@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh model-router
```

## L'utiliser dans Claude Code
Vérifiez /router, choisissez le mode subagents, puis demandez une tâche annexe. L'aiguillage n'a lieu que si la table des prix connaît le modèle d'origine et juge la cible moins chère.

```text
/router on
/router mode subagents
/router sonnet
/router
/router off
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Utilise l'agent Explore pour trouver où le port est configuré dans ce dossier et ce qui lit config/config.json, puis réponds-moi en deux phrases. Ne modifie aucun fichier.
```

### Puis-je le piloter en langage courant ?
Les réglages passent par /router. Demandez à Claude d'utiliser un sous-agent dans un prompt ordinaire.

## Le désactiver
Tapez /router off. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable model-router@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Il change le modèle qui fait vraiment le travail : relisez la réponse. Les modèles disponibles et les prix peuvent changer ; un modèle inconnu peut rester inchangé. Les économies sont des estimations, pas une garantie de qualité. Les modes expérimentaux steps et both peuvent perdre l'avantage du cache.

## Créer votre version
Copiez [le prompt de création complet](../prompts/06-model-router.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/model-router/hooks/model-router.mjs) · [Tests](../plugins/model-router/tests/model-router.test.ts)
