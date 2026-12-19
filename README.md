# TaskFlow

Application web de gestion de projets et de tâches, réalisée dans le cadre de la formation Développeur Web et Web Mobile.

## Fonctionnalités

- Inscription et connexion avec authentification par token
- Création et affichage de projets
- Ajout, modification et suppression de tâches
- Statistiques dynamiques par projet

## Technologies

HTML, CSS, JavaScript (sans framework), API REST avec json-server.

## Installation en local

### Backend

```
cd taskflow-html-css-api
npm install
npm start
```

L'API démarre sur `http://localhost:3000`.

### Frontend

Ouvrir le dossier dans VS Code et lancer Live Server.

## Note sur la version en ligne

La version hébergée nécessite que l'API soit accessible. Si l'API n'est pas démarrée, les pages s'affichent mais la connexion ne peut pas aboutir.