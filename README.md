# FraudShield Santé — Frontend

> Plateforme intelligente de détection de fraude en assurance santé  
> **Team Horizon · 2026**

---

## Aperçu

Interface utilisateur Next.js 14 pour la plateforme FraudShield. Conçue pour une intégration directe avec le backend FastAPI développé par l'équipe backend.

### Pages disponibles

| Route | Description |
|-------|-------------|
| `/` | Page de connexion sécurisée |
| `/dashboard` | Tableau de bord principal (KPIs, graphiques, alertes) |
| `/alertes` | Liste et gestion des alertes de fraude |
| `/analyses` | Performance des modèles IA |
| `/investigations` | Gestion des enquêtes en cours |
| `/rapports` | Génération et export de rapports |
| `/parametres` | Configuration de la plateforme et utilisateurs |

---

## Stack technique

- **Framework** : Next.js 14 (App Router)
- **Style** : TailwindCSS + CSS Variables
- **Graphiques** : Recharts
- **Icônes** : Lucide React
- **Polices** : Syne (display) + DM Sans (corps) + JetBrains Mono

---

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer les variables d'environnement
cp .env.local.example .env.local
# Éditer .env.local avec l'URL de votre API

# 3. Lancer en développement
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000).

---

## Intégration Backend

### Configuration de l'URL API

Modifier `.env.local` :

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### Service API centralisé

Tous les appels backend sont centralisés dans `src/lib/api.ts`. Ce fichier contient :

- Les fonctions pour chaque endpoint (auth, alertes, analyses, investigations, rapports)
- Les types TypeScript complets pour les requêtes/réponses
- La gestion automatique des tokens JWT

### Authentification JWT

Le service API ajoute automatiquement le token JWT dans le header `Authorization: Bearer <token>`.

Pour stocker le token après login :
```typescript
import { auth } from "@/lib/api";

const { access_token, user } = await auth.login(email, password);
localStorage.setItem("token", access_token);
```

### Endpoints attendus du backend

```
POST   /api/v1/auth/login
GET    /api/v1/auth/me
POST   /api/v1/auth/logout

GET    /api/v1/dashboard/stats
GET    /api/v1/dashboard/alertes-trend
GET    /api/v1/dashboard/fraude-types

GET    /api/v1/alertes
GET    /api/v1/alertes/:id
PATCH  /api/v1/alertes/:id/statut

GET    /api/v1/analyses/modeles
POST   /api/v1/analyses/run

GET    /api/v1/investigations
POST   /api/v1/investigations
PATCH  /api/v1/investigations/:id

GET    /api/v1/rapports
POST   /api/v1/rapports/generate
GET    /api/v1/rapports/:id/download
```

---

## Structure du projet

```
src/
├── app/
│   ├── page.tsx              # Page de connexion
│   ├── layout.tsx            # Layout racine
│   ├── globals.css           # Styles globaux et design tokens
│   ├── dashboard/            # Tableau de bord
│   ├── alertes/              # Gestion des alertes
│   ├── analyses/             # Analyses IA
│   ├── investigations/       # Investigations
│   ├── rapports/             # Rapports
│   └── parametres/           # Paramètres
├── components/
│   └── layout/
│       ├── Sidebar.tsx       # Navigation latérale
│       └── Topbar.tsx        # Barre supérieure
└── lib/
    └── api.ts                # Service API + types TypeScript
```

---

## Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|--------|
| `NEXT_PUBLIC_API_URL` | URL de base de l'API backend | `http://localhost:8000/api/v1` |

---

## Build production

```bash
npm run build
npm run start
```

---

## Notes pour le backend

- Le frontend s'attend à recevoir des tokens JWT via `POST /auth/login`
- Les réponses paginées doivent suivre le format `{ data, total, page, limit, pages }`
- CORS doit autoriser `http://localhost:3000` en développement
- Les montants sont affichés tels quels (string) — formater côté backend en FCFA

---

*Team Horizon · FraudShield Santé v1.0.0*
