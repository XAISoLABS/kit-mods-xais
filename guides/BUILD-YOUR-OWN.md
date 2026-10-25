# Construire un mod à partir d'une idée en langage courant

Imaginez une voiture qui sort de l'usine. Vous pouvez y ajouter un éclairage d'ambiance, une jauge de carburant, une caméra embarquée ou un vide-poche. Les mods de Claude Code ajoutent de petits changements de ce genre à votre écran de travail et à votre façon de travailler.

**Un mod est le changement que vous voulez. Un plugin est le paquet qui l'apporte dans Claude Code.**

## Que se passe-t-il sous le capot ?
1. Quelque chose se produit : Claude commence une tâche, lit un fichier, termine un outil, mesure le contexte ou dessine l'écran.
2. Claude Code envoie un événement : un petit message qui décrit ce qui s'est passé.
3. Le code du mod traite cet événement : il peut mettre à jour un compteur, dessiner un panneau, enregistrer un résumé ou, pour certains hooks, changer la suite du travail.
4. Le travail normal continue. Un mod bien construit conserve les demandes de permission et le gestionnaire suivant dans la chaîne.

Un prompt demande à Claude d'écrire le mod. Ensuite, c'est le code qui réagit aux événements. Le compagnon n'a pas besoin d'une nouvelle réponse de l'IA à chaque image de son animation. Certaines fonctions, comme l'écriture d'une passation, font volontairement un appel de modèle supplémentaire.

## Un brief en cinq points
Dites à Claude quel événement repérer, quel résultat afficher, où il doit apparaître, comment le désactiver et comment vous allez le tester. « Fais quelque chose de joli » ne suffit pas pour définir un comportement fiable.

## Utiliser les prompts complets
Le dossier `prompts/` contient un cahier des charges complet par mod. Collez le fichier entier dans Claude Code, dans un nouveau projet. Ajoutez vos propres couleurs ou votre style. Les prompts demandent à l'assistant d'examiner les API actuelles de votre hôte, de valider le plugin, de tester les cas d'échec et d'expliquer ce qui n'a pas été testé. Un prompt ne peut pas garantir un build parfait.

## Un tout petit modèle à modifier
Copiez `templates/starter-mod` dans un nouveau dossier. Il contient une commande minimale qui compte les événements Read réussis et affiche le total. Renommez le nom dans son manifeste, l'espace de noms de l'état de son hook et sa commande avant d'en faire un plugin séparé. C'est un modèle pédagogique, pas l'un des dix mods présentés.

Fichiers habituels :
```text
my-plugin/
  .claude-plugin/plugin.json   package name and version
  hooks/hooks.json             which module to load
  hooks/starter.mjs            event handlers
  tests/starter.test.ts        behavior checks
```

Le dossier `.claude-plugin/types` peut être généré par votre hôte local. Ses définitions d'API dépendent de la version installée ; ne copiez pas les types générés par quelqu'un d'autre comme s'ils formaient un contrat d'API permanent. Les fichiers `types/index.d.ts` fournis décrivent l'état propre à chaque mod.

## Faire une première version plus petite
Construisez un seul événement et une seule réponse visible. Testez-la dans un dossier jetable avec `--plugin-dir`. Demandez un test d'outil en échec et un moyen de désactivation. Ensuite seulement, ajoutez un panneau, des préférences enregistrées ou d'autres événements. Ne testez jamais d'actions destructrices sur votre vrai travail pour rendre une démonstration spectaculaire.

## Relire avant de partager
Retirez les réglages, les transcriptions de chat, les passations, les signets, les chemins privés, les clés, les captures d'écran contenant des données personnelles et les caches générés. Joignez le code source, ses tests, les instructions et une date de compatibilité claire. Conservez la licence. Un plugin public est du code que d'autres personnes vont exécuter : rendez ses actions faciles à examiner.

## Références officielles
- Prise en main : https://claude.dev/blog/getting-started-with-claude-code-mods/
- Référence des plugins : https://code.claude.com/docs/en/plugins-reference
- Marketplaces : https://code.claude.com/docs/en/plugin-marketplaces
- Exemples de code : https://github.com/anthropics/claude-code/tree/main/mods

Documentation vérifiée le 2 octobre 2026. Les API peuvent changer ; utilisez les définitions générées pour l'hôte que vous avez installé.
