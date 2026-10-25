# 02 · Thème Aube (Dawn Skin)

Un travail plus facile à parcourir des yeux.

## Ce qu'il fait
Passe les lignes de messages et d'outils de Claude Code prises en charge aux couleurs du Thème Aube de XAIS : fond encre, texte ivoire, accents abricot et menthe. Des pastilles de couleur vous aident à repérer les lectures, les modifications et les commandes.

## Installer
Ajoutez d'abord la marketplace en suivant START-HERE.md. Choisissez UNE SEULE portée ci-dessous. Lancez la commande de projet depuis le dossier du projet. Ouvrez ensuite une nouvelle session Claude Code.

### Tous vos projets (terminal)
```bash
claude plugin install dawn-skin@xais-mods --scope user
```

### Ce projet (terminal)
```bash
claude plugin install dawn-skin@xais-mods --scope project
```

### Essayer dans cette seule session
Depuis le dossier du kit téléchargé :
```bash
bash scripts/try.sh dawn-skin
```

## L'utiliser dans Claude Code
Lancez /skin on, puis demandez à Claude d'examiner la démo. Lancez /skin off pour comparer.

```text
/skin on
/skin risk
/skin off
```

Envoyez chaque commande slash séparément. Ce sont des commandes au choix, pas une séquence à coller d'un bloc.

### Prompt de démonstration
```text
Lis README.md, examine src/auth/login.ts et explique le parcours de connexion sans rien modifier.
```

### Puis-je le piloter en langage courant ?
Utilisez /skin. Demander une couleur dans le chat ne change pas ce mod de façon fiable.

## Le désactiver
Tapez /skin off. Fermer un panneau le masque ; le mod peut continuer à suivre le travail. Pour décharger le plugin, lancez ceci dans le terminal, puis ouvrez une nouvelle session :

```bash
claude plugin disable dawn-skin@xais-mods --scope user
```

S'il est installé pour un projet, utilisez plutôt --scope project depuis ce dossier. Si vous avez utilisé try.sh, quittez cette session Claude temporaire. Une session déjà chargée peut garder le code du mod jusqu'à sa fermeture.

## Limites
Les couleurs de risque sont des indices visuels, pas des contrôles de sécurité.

## Créer votre version
Copiez [le prompt de création complet](../prompts/02-dawn-skin.txt) dans Claude Code. Vous pouvez changer le style visuel, mais gardez ses contrôles et son moyen de désactivation.

## Code source
[Code source du plugin](../plugins/dawn-skin/hooks/dawn-skin.mjs) · [Tests](../plugins/dawn-skin/tests/dawn-skin.test.ts)
