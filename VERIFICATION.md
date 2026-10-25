# Vérification · 26 octobre 2026

Hôte de test : macOS, Claude Code CLI 2.1.310. Publication : 1.1.0, édition française XAIS.

## Contrôles automatiques

`bash scripts/check.sh` valide la marketplace, les dix plugins et le modèle pédagogique, soit 12 validations. Toutes passent ; la version 2.1.310 du validateur ajoute des avertissements qui ne bloquent pas : la marketplace n'a pas de description, et les plugins n'ont pas d'icône pour le répertoire officiel des plugins. Les dix plugins passent 123 tests unitaires et le modèle en passe un de plus : 124 tests réussis, aucun échec. Ce sont des contrôles de développement, menés avec le banc de test de Claude Code et des événements simulés. Ils ne mesurent ni performance, ni économie, ni qualité, et ne prouvent pas un comportement identique dans l'application de bureau.

## Scripts utilitaires

`manage.sh` et `try.sh` ont été exercés avec un faux binaire `claude`, sans toucher aux réglages de plugins réels de la machine de test :

- sélection des dix mods (dix appels) ou d'un seul, portées `user`, `project` et `local` ;
- dossier de projet dont le chemin contient des espaces ;
- désinstallation avec `--keep-data` ;
- refus d'une action, d'une portée ou d'un mod inconnus (code 2, aucun appel) ;
- échec d'une commande signalé en français (code 1) ;
- un dossier de démo neuf à chaque essai, avec des signets de démo isolés dans ce dossier.

## Essai réel dans le terminal

`bash scripts/try.sh <mod>` a été lancé dans un vrai terminal, une nouvelle session à chaque fois, après la demande de confiance du dossier de démo. Les autres plugins déjà installés sur la machine se chargent aussi, comme l'indique le guide.

- **Compagnon du terminal :** le crabe s'affiche aux couleurs XAIS, son nom en turquoise. `/pet party`, `/pet name Pixel` et `/pet off` répondent en français.
- **Thème Aube :** la pastille « THÈME AUBE », les réponses et la barre d'état s'affichent aux couleurs XAIS ; `/skin` et `/skin risk` répondent en français. L'essai a révélé un pied de tour mi-anglais (« Cooked en 0 s ») : il affiche désormais « Terminé en … », et le test couvre ce cas.
- **Passation automatique :** l'état, le réglage du seuil, l'absence de passation à reprendre et l'écriture en arrière-plan répondent en français.
- **Signets de session :** l'ajout d'un signet avec une note, la liste et l'ouverture du panneau répondent en français.

La session de test n'était pas connectée à un compte : aucun appel au modèle n'a abouti. Les pastilles du Thème Aube sur de vrais appels d'outils, l'écriture d'une passation complète et les titres de signets rédigés par le modèle n'ont donc pas été observés en réel ; ils sont couverts par les tests unitaires seulement.

## Guide et images

Le guide HTML, régénéré par `node scripts/build-guide.mjs`, a été vérifié dans un navigateur à 1 280 px et à 375 px de large, sans défilement horizontal : recherche (accents ignorés), liens internes, et bouton « Copier » avec un vrai clic. La couverture et le schéma ont été rendus et inspectés visuellement.

## Analyse des fichiers publiés

`gitleaks dir` et `gitleaks git` ne trouvent aucun secret ; le même outil, lancé sur un faux secret, l'a bien détecté. Une recherche de chemins personnels, d'adresses e-mail et de sessions exportées ne trouve que des chemins fictifs dans les tests. Seules des données de démonstration fictives sont incluses. Tout le contenu et tous les scripts sont lisibles dans ce dépôt.

## Limites restantes

- Aucune session dans l'application de bureau, aucun essai réel des dix mods ensemble, aucun essai sous Windows ou Linux.
- Aucun appel au modèle observé en réel (voir plus haut).
- Les textes fournis par Claude Code lui-même restent en anglais : son interface, les messages de spinner qu'il fournit, les raisons d'échec qu'il renvoie (par exemple `nothing-to-fork`). Les descriptions d'outils destinées au modèle restent aussi en anglais, par choix.
- Le turquoise des accents est très lisible sur un terminal sombre, moins sur un terminal clair (contraste d'environ 2,3 sur 1).
- Les boutons Ouvrir et Afficher du Bac de sortie demandent macOS. Un identifiant de modèle inconnu peut empêcher l'aiguillage. Les API de l'hôte peuvent changer.

Le guide garde ces limites visibles à côté de chaque fonction concernée.
