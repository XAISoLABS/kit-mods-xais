# Vos données et le moyen de désactivation

## Ce que contient ce kit
Le code source des plugins, des tests synthétiques, un projet de démonstration fictif, des prompts de création et des guides. Il ne contient ni réglages de l'auteur, ni clés, ni historique de chat, ni vrais signets, ni fichiers de travail privés. Le code des plugins n'ajoute ni mesure d'audience ni service réseau sans rapport. Claude Code lui-même continue d'appliquer les permissions de votre compte et de votre espace de travail.

## Ce que les mods peuvent lire ou écrire
Le Compagnon, le Thème et la Jauge observent les événements et l'usage de la session. La Carte thermique, la Boîte noire, le Bac de sortie et le Reçu observent l'activité du projet ; certains lisent les métadonnées ou le contenu des fichiers et lancent des commandes Git locales. C'est du vrai code, qui tourne avec les capacités que l'hôte lui donne.

L'Aiguilleur modifie les requêtes de modèle prises en charge. Le titre automatique des signets et les résumés de la Passation font des appels de modèle supplémentaires via Claude Code. Ne supposez pas qu'un « mod » fonctionne hors ligne ou sans consommer d'usage.

Les signets enregistrent titres, notes, chemins de dossiers et références de session dans `~/.claude/bookmarks/bookmarks.json`, sauf réglage contraire. Ils ne copient pas la transcription, mais une note peut quand même contenir un texte sensible. `/bm delete N` supprime le signet choisi. Exportez d'abord une sauvegarde si vous en avez besoin.

La Passation écrit des résumés horodatés dans le dossier `handoff/` du projet en cours, ainsi que `LATEST.md` et parfois `ACTIVE_PROJECT.md`, et ajoute une entrée d'exclusion. Un résumé peut contenir des détails du projet, même quand on lui demande d'éviter les secrets. Lisez-le avant de le partager. Retirer le plugin ne supprime pas ces fichiers du projet.

Le script de démonstration temporaire redirige le stockage des signets vers son propre projet jetable. Les installations normales utilisent l'emplacement habituel des signets. Des préférences durables peuvent se trouver dans le stockage de plugins de l'hôte.

## Masquer, désactiver, désinstaller
Masquer un panneau n'arrête pas forcément le suivi. Des commandes comme `/pet off`, `/router off` et `/receipt off` pilotent la fonction de ce mod. Désactiver décharge le plugin pour les sessions suivantes. Désinstaller supprime son installation dans la portée choisie. Aucune de ces actions n'annule les appels de modèle déjà faits.

Depuis la racine du kit, choisissez l'une des deux :
```bash
bash scripts/manage.sh disable user all
bash scripts/manage.sh uninstall user all
```
Pour les installations en portée projet ou locale, lancez le script depuis le dossier du projet concerné, avec le chemin complet du script :
```bash
bash /path/to/kit/scripts/manage.sh disable project all
bash /path/to/kit/scripts/manage.sh disable local all
```
`/path/to/kit` est à remplacer. Recommencez pour chaque projet où vous avez installé le kit. Il n'existe pas de commande unique et sûre qui parcourt tous les dossiers de votre ordinateur. Le script signale les échecs au lieu d'affirmer que tout est désactivé. Fermez les sessions ouvertes, y compris celles lancées avec `--plugin-dir`.

Le script de désinstallation utilise `--keep-data` pour ne pas supprimer en silence les préférences enregistrées des plugins. Relisez et supprimez séparément les données restantes si vous voulez qu'elles disparaissent. Ne retirez que les signets ou les passations de démonstration que vous voulez retirer, pas un dossier entier qui peut contenir du travail utile. Ne supprimez pas `~/.claude` ni des marketplaces sans rapport.

Une fois tous les plugins du kit désinstallés, vous pouvez retirer la marketplace avec les commandes de marketplace de plugins de Claude Code. Gardez le kit téléchargé comme sauvegarde, ou supprimez uniquement ce dossier extrait quand vous n'en avez plus besoin.
