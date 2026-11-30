## ⚽ Premier League DashboardApplication

web full-stack de suivi des équipes et des meilleurs buteurs de Premier League, conçue avec React (Vite + TypeScript), Express.js et PostgreSQL.

# 📋 Fonctionnalités

- Classement des équipes (/allTeams) : affichage de l'ensemble des clubs triés par total de buts marqués.
- Filtrage rapide Top 10 : bascule instantanée entre la liste complète et les 10 meilleures attaques.
- Détail par équipe (/teamInfo/:id) : consultation de la fiche d'un club et de la liste de ses buteurs.
- Suppression sécurisée : suppression d'une équipe avec boîte de confirmation (window.confirm) et notifications visuelles (react-hot-toast), entraînant la suppression en cascade de ses buteurs et statistiques associées en base de données.
- Interface sombre Premier League : en-tête persistant avec logo, pied de page et feuilles de style modulaires dédiées par composant et par vue.

# 🏗️ Architecture du projetpremier-league-dashboard/

├── backend/
│ ├── src/
│ │ └── index.ts # Serveur Express, pool PostgreSQL et routes API
│ ├── .env # Variables d'environnement (non versionné)
│ └── package.json
├── frontend/
│ ├── public/
│ │ └── pl-logo.png # Logo Premier League
│ ├── src/
│ │ ├── components/
│ │ │ ├── Header.tsx # Barre de navigation supérieure
│ │ │ ├── Header.css
│ │ │ ├── Footer.tsx # Pied de page
│ │ │ └── Footer.css
│ │ ├── pages/
│ │ │ ├── AllTeams.tsx # Liste des équipes, Top 10 et suppression
│ │ │ ├── AllTeams.css
│ │ │ ├── TeamInfo.tsx # Détail d'une équipe et ses buteurs
│ │ │ └── TeamInfo.css
│ │ ├── Types/
│ │ │ ├── team.ts
│ │ │ ├── teamDetail.ts
│ │ │ ├── scorer.ts
│ │ │ └── teamScorersResponse.ts
│ │ ├── App.tsx # Routage React Router & Toaster
│ │ └── main.tsx
│ └── package.json
└── README.md

# 🛠️ Stack technique

- Frontend : React, TypeScript, Vite, React Router DOM, React Hot Toast,
- CSS3 modulaireBackend : Node.js, Express, TypeScript, pg (node-postgres), cors, dotenv
- Base de données : PostgreSQL (premier_league)Gestion de versions : Git (main, dev, branches feature/\*)🗄️

# Base de données PostgreSQL

- Modèle relationnelLa base premier_league repose sur trois tables liées avec suppression en cascade (ON DELETE CASCADE) :
  CREATE TABLE equipes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  short_name VARCHAR(10) NOT NULL
  );

CREATE TABLE buteurs (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
equipe_id INT NOT NULL REFERENCES equipes(id) ON DELETE CASCADE
);

CREATE TABLE buts_count (
id SERIAL PRIMARY KEY,
buteur_id INT NOT NULL REFERENCES buteurs(id) ON DELETE CASCADE,
total_goals INT NOT NULL DEFAULT 0
);

- Création de l'utilisateur et de la base
  CREATE USER pl_admin WITH PASSWORD 'votre_mot_de_passe';
  CREATE DATABASE premier_league OWNER pl_admin;

# 🚀 Installation et démarrage

1. Cloner le dépôt
   git clone <url-du-depot>
   cd premier-league-dashboard
2. Configurer et lancer le backend (port 3030)
   cd backend
   npm install
   - Créez un fichier .env à la racine du dossier backend/ :
     PORT=3030
     DB_HOST=localhost
     DB_PORT=5432
     DB_USER=pl_admin
     DB_PASSWORD=votre_mot_de_passe
     DB_NAME=premier_league

   - Démarrez le serveur Express :npm run dev
     Le serveur est accessible sur http://localhost:3030.

3. Configurer et lancer le frontend (port 5173)

- Dans un second terminal :
  cd frontend
  npm install
  npm run dev
  L'application est accessible sur http://localhost:5173.
