# 10 · Passation automatique (Auto Handoff)

Laisser au prochain chat un point de départ utile.

## Ce qu'il fait
Écrit dans le projet un résumé de l'avancement, des décisions et des prochaines étapes, pour qu'une nouvelle conversation puisse repartir de ce résumé.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install auto-handoff@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install auto-handoff@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh auto-handoff
```

## L'utiliser dans Claude Code
Après une courte tâche, lancez /autohandoff now. Lisez la passation générée avant de vous y fier. Dans une nouvelle session, dans le même dossier, demandez à Claude de lire handoff/LATEST.md.

```text
/autohandoff
/autohandoff now
/autohandoff threshold 85
/autohandoff resume
/autohandoff off
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Lis handoff/LATEST.md, suis son lien vers le fichier de passation et résume la prochaine étape. Ne change rien tant que je n'ai pas choisi une tâche.
```

### Puis-je le piloter en langage courant ?
L'enregistrement passe par /autohandoff. Lire la passation dans le chat suivant se fait avec un prompt ordinaire.

## Le désactiver
Tapez /autohandoff off. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable auto-handoff@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Un résumé peut omettre des détails et coûte un appel de modèle supplémentaire. Le seuil automatique par défaut est de 85 %. Les fichiers restent dans votre projet après la désactivation ; relisez-les avant de les partager. Le mod n'ouvre pas de nouveau chat automatiquement.

## Créer votre version
Copiez [le prompt de création complet](../prompts/10-auto-handoff.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/auto-handoff/hooks/auto-handoff.mjs) · [Tests](../plugins/auto-handoff/tests/auto-handoff.test.ts)
