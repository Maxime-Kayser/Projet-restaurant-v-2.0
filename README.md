# La Winstub du Tanneur

[![Deploy](https://github.com/Maxime-Kayser/Projet-restaurant-v-2.0/actions/workflows/deploy.yml/badge.svg)](https://github.com/Maxime-Kayser/Projet-restaurant-v-2.0/actions/workflows/deploy.yml)

Application web full-stack pour un restaurant alsacien : site vitrine, carte, réservation de tables en ligne et espace de gestion pour le responsable.

**React · TypeScript · Node.js · PostgreSQL · Clean Architecture · DDD · Docker · AWS**

![Page d'accueil](docs/images/accueil.jpg)

| Carte | Réservation | Espace responsable |
|---|---|---|
| ![Carte](docs/images/carte.jpg) | ![Réservation](docs/images/reservation.jpg) | ![Espace responsable](docs/images/admin.jpg) |

## Fonctionnalités

**Clients**
- Réserver une table, avec ou sans compte
- Consulter la carte par catégorie et la fiche de chaque plat
- Suivre et annuler ses réservations, laisser un avis, gérer son profil
- Recevoir des notifications en temps réel (WebSocket) une fois connecté
- Lire le blog du restaurant, en thème clair ou sombre

**Responsable**
- Tableau de bord : réservations du jour et à venir, clients actifs, note moyenne
- Gestion des tables, de la carte, du blog et des avis
- Journal d'activité

## Architecture

Le back-end est un monorepo Nx organisé en Clean Architecture. Le domaine ne dépend ni d'Express, ni de PostgreSQL.

```
backend/
├── apps/api/               # API REST : contrôleurs, middlewares, configuration
└── packages/
    ├── restaurant/
    │   ├── core/           # Domaine : agrégats, value objects, use cases, ports
    │   ├── adapters/       # PostgreSQL (TypeORM), stockage en mémoire, sécurité
    │   └── messages/       # Événements métier
    └── tools/              # Briques DDD et messagerie
frontend/
└── src/
    ├── features/           # Un dossier par fonctionnalité
    └── shared/             # Client API, composants et hooks communs
```

Quelques choix techniques :

- **Règles métier dans les agrégats** : une table ne peut pas être réservée deux fois sur le même créneau, ni au-delà de sa capacité.
- **Persistance interchangeable** : PostgreSQL ou stockage en mémoire, avec une seule variable d'environnement (`DB_TYPE`).
- **Événements métier** : une réservation confirmée ou annulée émet un événement, publié par les use cases à travers un port du domaine.

La modélisation complète est dans [`backend/MODELISATION.md`](backend/MODELISATION.md).

## Technologies

| Partie | Outils |
|---|---|
| Front-end | React 19, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Zod |
| Back-end | Node.js, Express, TypeScript, Inversify, TypeORM, PostgreSQL 16, WebSocket |
| Tests | Vitest, Testing Library, Playwright, axe (accessibilité) |
| DevOps | Docker, Nginx, GitHub Actions, AWS |
| Monitoring | Prometheus, Grafana, Sentry, Winston |

## Lancer le projet

### Sans Docker, sans base de données

Il faut Node.js 20 ou 22. Les données restent en mémoire et disparaissent à l'arrêt.

```bash
# Terminal 1 : API sur http://localhost:3000
cd backend
npm ci
npm start
```

```bash
# Terminal 2 : site sur http://localhost:5173
cd frontend
npm ci
cp .env.example .env
npm run dev
```

### Avec Docker et PostgreSQL

Créez un fichier `.env` à la racine :

```env
POSTGRES_USER=restaurant
POSTGRES_PASSWORD=restaurant
POSTGRES_DB=restaurant
ADMIN_EMAIL=admin@restaurant.fr
ADMIN_PASSWORD=choisissez-un-mot-de-passe
VITE_API_URL=http://localhost:3001
```

Puis lancez :

```bash
docker compose up -d --build
```

Le site est sur http://localhost:5173 et l'API sur http://localhost:3001/restaurant. Le compte responsable est créé au premier démarrage. Les autres commandes sont dans [`DOCKER.md`](DOCKER.md).

## Tests

```bash
cd backend && npx vitest run      # domaine, use cases, repositories
cd frontend && npm test           # composants, hooks, schémas
cd frontend && npm run test:e2e   # parcours complets et accessibilité (Playwright)
```

La CI lance le lint et les tests unitaires sur Node.js 20 et 22 à chaque pull request.

## Déploiement

Chaque envoi sur `main` déclenche le pipeline GitHub Actions :

1. lint et tests ;
2. construction des images Docker et publication sur GHCR ;
3. déploiement en staging sur AWS ;
4. déploiement en production si le staging a réussi.

Le dépôt contient aussi un script de retour arrière (`rollback.sh`), la sauvegarde et la restauration de PostgreSQL (`scripts/`) et des alertes Prometheus sur les erreurs, la latence et le processeur (`alerts.yml`).

## Auteur

**Maxime Kayser**, développeur full-stack TypeScript · [LinkedIn](https://www.linkedin.com/in/maxime-kayser-a27272453/) · [GitHub](https://github.com/Maxime-Kayser)
