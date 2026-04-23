# Knowledge AI Admin Frontend (Vue)

A front-end only Vue 3 admin console for knowledge-base AI Q&A systems, focused on administrator workflows.

## Stack

- Vue 3 + Vite
- Vue Router
- Pinia
- Config-driven module rendering

## Covered Admin Domains

- Governance: tenant/workspace governance, admin user directory, RBAC policy
- Knowledge Ops: knowledge base registry, ingestion pipeline, chunking/metadata, external connectors
- Model & Retrieval: model routing, retrieval/rerank strategy, prompt template center, bot studio
- Quality & Safety: conversation operations, feedback loop, evaluation lab, safety guardrails
- Platform Ops: API/webhooks, monitoring/alerts, quota/billing, audit/compliance, release lifecycle

## Run

```bash
npm install
npm run dev
```

## Notes

- Current implementation uses mocked data (`src/mock/adminData.js`).
- Replace store actions with real API integrations to connect backend services.
