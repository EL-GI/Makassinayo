# AI Life Helper

Plateforme **mobile + web** d’assistance de vie intelligente, pensée pour évoluer vers une architecture distribuée capable de servir des volumes massifs (jusqu’à 1B utilisateurs via découpage microservices et scaling horizontal).

## Monorepo

- `backend/` — API Node.js + Express + PostgreSQL + Stripe + OpenAI + Firebase Cloud Messaging.
- `web/` — Application web React (dashboard utilisateur/admin).
- `mobile/` — Application mobile React Native (Expo) avec écrans clés.

## Fonctionnalités implémentées (MVP extensible)

- Authentification complète (email/password, reset password, OAuth Google/Apple placeholders JWT-ready).
- Chat IA (historique, réponses structurées, suggestions automatiques).
- AI Coach (business, carrière, motivation, apprentissage).
- Générateur de plan d’action (goal, steps, timeline, tools, difficulty).
- Marketplace compétences/services/commandes/avis.
- Notifications intelligentes (FCM service + endpoint).
- Abonnements Stripe (checkout, webhook, status, cancel).
- Dashboard admin (utilisateurs, MRR, usage IA, actifs).
- Sécurité: validation, rate limiting, helmet, hashing password.

## Démarrage rapide

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2) Web

```bash
cd web
npm install
npm run dev
```

### 3) Mobile

```bash
cd mobile
npm install
npm run start
```

## Base de données

- Exécuter `backend/sql/schema.sql` sur PostgreSQL / Supabase.
- Les indexes de base sont inclus pour le MVP.

## Scalabilité vers 1 milliard d’utilisateurs

Stratégie incluse dans `backend/docs/architecture.md`:

- API Gateway + services dédiés (Auth, AI, Billing, Marketplace, Notifications).
- Event bus (Kafka/PubSub) pour traitements asynchrones.
- Cache Redis + read replicas + partitionnement temporel sur conversations.
- Multi-région, CDN, observabilité complète (logs/metrics/traces).

## Déploiement

- Backend: AWS ECS/Fargate ou Vercel (API edge pour certaines routes).
- DB: Supabase PostgreSQL + réplication.
- Mobile: Google Play / Apple App Store.

