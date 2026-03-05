# Architecture scalable (100M+ à 1B utilisateurs)

## 1) Décomposition microservices

- **API Gateway** (auth, rate limit global, routing)
- **Auth Service** (JWT, OAuth, sessions)
- **AI Service** (chat, coach, plan)
- **Billing Service** (Stripe + webhooks)
- **Marketplace Service**
- **Notification Service** (FCM / email)
- **Analytics/Admin Service**

## 2) Données et performance

- PostgreSQL primaire + read replicas
- Partitionnement de `conversations` par date/région
- Redis cache pour sessions, quotas freemium, suggestions
- File de messages (Kafka / PubSub) pour tâches IA async

## 3) Fiabilité & SRE

- Autoscaling horizontal (ECS/K8s)
- Multi-AZ / Multi-région
- Observabilité: OpenTelemetry + Prometheus + Grafana
- SLO: p95 < 300ms sur endpoints non-IA

## 4) IA à grande échelle

- Routing intelligent des modèles (small/large)
- Queueing + fallback policy
- Stockage des prompts/réponses avec politique de rétention

## 5) Sécurité

- JWT court + refresh token rotatif
- Chiffrement au repos + en transit (TLS)
- WAF, anti-abus, détection de fraude abonnement
