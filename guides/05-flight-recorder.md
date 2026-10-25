# 05 · Boîte noire (Flight Recorder)

Voir le travail se dérouler sur une frise chronologique.

## Ce qu'il fait
Affiche dans le temps les tours, l'activité des outils et celle des tâches annexes, pour voir quand le travail a eu lieu et ce qui tournait en parallèle.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install flight-recorder@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install flight-recorder@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh flight-recorder
```

## L'utiliser dans Claude Code
Lancez /timeline open, puis demandez deux examens en lecture seule confiés à des sous-agents. Les tâches annexes n'apparaissent que si Claude les lance vraiment.

```text
/timeline open
/timeline turns 5
/timeline clear
/timeline close
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Utilise deux sous-agents en lecture seule : l'un pour examiner le parcours de connexion, l'autre pour examiner la configuration et les tests. Attends les deux, puis donne-moi un court résumé commun. Ne modifie aucun fichier.
```

### Puis-je le piloter en langage courant ?
Ouvrez-la avec /timeline. Demandez les tâches annexes en langage courant.

## Le désactiver
Tapez /timeline close. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable flight-recorder@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Une frise est un relevé des événements observés ; elle ne prouve pas qu'un travail en parallèle a été plus rapide. Les coûts reposent sur une estimation fixe et peuvent différer de la facturation, notamment pour l'écriture en cache.

## Créer votre version
Copiez [le prompt de création complet](../prompts/05-flight-recorder.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/flight-recorder/hooks/flight-recorder.mjs) · [Tests](../plugins/flight-recorder/tests/flight-recorder.test.ts)
