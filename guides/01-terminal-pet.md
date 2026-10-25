# 01 · Compagnon du terminal (Terminal Pet)

Un peu de compagnie pendant que Claude travaille.

## Ce qu'il fait
Ajoute un crabe en pixel art au-dessus de la zone de saisie. Il réagit quand Claude lit, écrit, attend, termine ou rencontre une erreur. Son ventre reflète le remplissage de la conversation.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install terminal-pet@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install terminal-pet@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh terminal-pet
```

## L'utiliser dans Claude Code
Commencez par /pet on, puis /pet party pour un aperçu immédiat. Demandez à Claude de lire les fichiers de la démo pour voir une activité réelle.

```text
/pet on
/pet name Pixel
/pet party
/pet wake
/pet off
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Lis README.md et src/auth/login.ts. Explique en deux phrases courtes ce que fait la démo.
```

### Puis-je le piloter en langage courant ?
Utilisez les commandes slash. Ce mod n'enregistre pas d'outil pilotable en langage courant.

## Le désactiver
Tapez /pet off. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable terminal-pet@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Une humeur n'est qu'une décoration. Un compagnon inquiet n'arrête pas une action dangereuse. Les commandes feed et party servent d'aperçu ; ce ne sont pas des mesures d'usage réelles.

## Créer votre version
Copiez [le prompt de création complet](../prompts/01-terminal-pet.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/terminal-pet/hooks/terminal-pet.mjs) · [Tests](../plugins/terminal-pet/tests/terminal-pet.test.ts)
