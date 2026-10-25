# Glossaire et règles de rédaction

Ce glossaire fixe le vocabulaire et les règles de rédaction du kit de mods XAIS. Tout nouveau texte les reprend tels quels.

## Noms des mods

Le nom anglais figure entre parenthèses à la première mention dans chaque document. Les identifiants techniques (`terminal-pet`, `dawn-skin`…) restent en anglais.

| Anglais | Français |
|---|---|
| Terminal Pet | Compagnon du terminal |
| Dawn Skin (à l'origine Coral Skin) | Thème Aube |
| Context Meter | Jauge de contexte |
| Repo Heatmap | Carte thermique du dépôt |
| Flight Recorder | Boîte noire |
| Model Router | Aiguilleur de modèles |
| Output Tray | Bac de sortie |
| Changes Receipt | Reçu des modifications |
| Session Bookmarks | Signets de session |
| Auto Handoff | Passation automatique |

## Termes de Claude Code

| Anglais | Français |
|---|---|
| Mod / plugin | Mod / plugin : un mod est le changement voulu ; un plugin est le paquet qui l'apporte dans Claude Code |
| Marketplace | Marketplace, comme dans la commande |
| Hook | Hook |
| Scope : user / project / local | Portée : utilisateur / projet / locale (`--scope` inchangé) |
| Slash command | Commande slash |
| Subagent | Sous-agent |
| Turn | Tour (de conversation) |
| Fresh session | Nouvelle session |
| Temporary session, try | Session temporaire, essai |
| Message box | Zone de saisie |
| Pane, side panel | Panneau, panneau latéral |
| Host / host APIs | Hôte / API de l'hôte |
| Surface | Interface (terminal, application de bureau) |
| Desktop app | Application de bureau |
| Event | Événement |
| Context window / fullness | Fenêtre de contexte / remplissage |
| Compact | Compacter, compactage |
| Transcript | Transcription |
| Token | Token |
| Install / disable / uninstall / unload | Installer / désactiver / désinstaller / décharger |
| Folder-trust prompt | Demande de confiance du dossier |
| Helper (subagent work) | Tâche annexe |
| Helper scripts | Scripts utilitaires |
| Route (verb) | Aiguiller |
| Handoff / resume | Passation / reprise |
| Timeline / lane | Frise chronologique / couloir (Gantt reste tel quel) |
| Treemap | Carte arborescente (treemap) |
| Receipt / bookmark / tray / skin | Reçu / signet / bac / thème |
| Chip | Pastille |
| Toast | Notification |
| Fork (of the conversation) | Copie de la conversation |
| Mock UI test | Test d'interface simulée |
| Cost | Coût, en dollars US : l'API est facturée en USD |
| Skill (Claude Code) | Compétence |
| Subscription | Abonnement |
| Push (Git) | Pousser |

## Termes du kit

| Anglais | Français |
|---|---|
| Creation prompt | Prompt de création |
| Build specification, spec | Cahier des charges |
| Demo prompt | Prompt de démonstration |
| Acceptance checks | Critères d'acceptation |
| Failure cases | Cas d'échec |
| Off switch | Moyen de désactivation |
| Viewer guide | Guide HTML (visionneuse) |
| Release | Publication (« version » reste réservé au numéro de version) |

## Titres répétés dans les guides

| Anglais | Français |
|---|---|
| What it does | Ce qu'il fait |
| Install once | Installer |
| All your projects / This project (terminal) | Tous vos projets / Ce projet (terminal) |
| Try only this terminal session | Essayer dans cette seule session |
| Use it in Claude Code chat | L'utiliser dans Claude Code |
| Can I use plain English? | Puis-je le piloter en langage courant ? |
| Turn it off | Le désactiver |
| Know the limits | Limites |
| Create your own version | Créer votre version |
| Your first win | Premier résultat |
| Build your own | Créez le vôtre |
| Keep learning | Pour aller plus loin |

## Restent en anglais

- Les commandes, les identifiants (`terminal-pet`, `xais-mods`), les commandes slash et leurs arguments (`/pet party`), les noms de fichiers et de dossiers.
- Les noms de produits et d'apps : Claude Code, Claude Desktop, Terminal, Finder, Git, Bash, Python, WSL.
- Le code du `demo-project` et ses données fictives.
- Les arguments des commandes slash (`on`, `off`, `party`…) et les noms des outils enregistrés.
- Les termes devenus courants en français : prompt, chat, build, checklist.

## Règles de style

- **Docs** : vouvoiement (« Ouvrez », « Lancez »).
- **Prompts adressés à Claude** : tutoiement (« Construis un plugin… »).
- **Guillemets français** « » avec espaces insécables pour citer un libellé d'écran.
- **Formats français** : jour avant le mois (« 2 octobre 2026 »), « 30 min », « 390 px ».
- **Blocs de code** : identiques à l'original, sauf les prompts de démonstration, traduits.
