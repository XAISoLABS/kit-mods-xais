# Demo Store

Un projet d'apprentissage fictif, en lecture seule, pour les mods de Claude Code. Il esquisse un formulaire de connexion, sa validation, une session et des tokens. Ce n'est pas un système d'authentification de production, et il ne contient ni vrais comptes ni identifiants. Aucune installation de paquet n'est nécessaire pour lire les fichiers. Demandez à Claude de créer ses rapports dans demo-output/, sous de nouveaux noms.

Le port du serveur est dans config/config.json ; src/server.ts lit ce fichier. Le parcours de connexion commence dans src/ui/LoginForm.tsx et appelle src/auth/login.ts, qui utilise session.ts et tokens.ts. tests/login.test.ts décrit des exemples d'attentes ; c'est un fichier de test illustratif, pas une application configurée et exécutable.
