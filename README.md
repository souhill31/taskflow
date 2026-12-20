# TaskFlow

Application web de gestion de projets et de tâches, réalisée dans le cadre de la formation Développeur Web et Web Mobile.

## Application en ligne

- **Site** : https://souhill31.github.io/taskflow/
- **API** : https://taskflow-api-eight-drab.vercel.app/

### Compte de démonstration

- Email : `demo@taskflow.fr`
- Mot de passe : `demo1234`

## Fonctionnalités

- Inscription et connexion avec authentification par token JWT
- Protection des pages : redirection vers la connexion sans token valide
- Création et affichage de projets
- Ajout, modification et suppression de tâches
- Statistiques dynamiques par projet (total, à faire, en cours, terminées)

## Technologies

HTML, CSS et JavaScript natif, sans framework. API REST avec json-server et json-server-auth, déployée sur Vercel. Frontend hébergé sur GitHub Pages. Tests unitaires avec Jest.

## Dépôts

- Frontend : https://github.com/souhill31/taskflow
- Backend : https://github.com/souhill31/taskflow-api

## Tests

```
npm install
npm test
```

Les tests portent sur `calculerStatistiques`, la fonction qui compte les tâches par statut : un cas normal et un cas limite (liste vide). Le backend possède ses propres tests, qui vérifient la validité de `db.json` et le chiffrement des mots de passe.

## Installation en local

### Backend

```
cd taskflow-html-css-api
npm install
npm start
```

L'API démarre sur `http://localhost:3000`. Il faut alors remplacer l'adresse de l'API par `http://localhost:3000` dans les fichiers JavaScript du frontend.

### Frontend

Ouvrir le dossier dans VS Code et lancer Live Server.

## Limite connue

L'API utilise json-server, qui écrit dans un fichier. Sur Vercel, le système de fichiers est en lecture seule : les données sont donc recopiées dans un dossier temporaire au démarrage. Les créations faites en ligne fonctionnent, mais sont effacées lorsque le serveur passe en veille. Une base de données serait nécessaire pour les conserver durablement.