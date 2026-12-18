# Polyforge technical foundation — proposed MVP

This is a low-cost starting design, not a claim that the services are already integrated. Review provider pricing, terms, regional availability, security and licences before choosing them.

## Layers
1. Public site and workspace UI.
2. Platform API for authentication, workspace ownership, plan entitlements, quotas, connector registry and job orchestration.
3. PostgreSQL for users/workspaces, projects, versions, asset metadata, connectors, jobs, usage and an append-only credit ledger.
4. Private object storage for source assets, generated outputs and temporary job files.
5. Isolated workers for website builds, 2D games, 2D video renders, AI provider calls and paid 3D/Blender tasks.
6. Typed provider adapters with capability, cost, health, licence, timeout and retry metadata.
7. Credits/billing with reservation, settlement, reversal/refund and usage breakdowns.

## First vertical slice
Sign up -> create a project -> save prompt/files -> run one real website generation task -> preview -> export source. Then add 2D game and 2D video/animation. Add 3D jobs only behind paid entitlements, measured compute cost and isolated workers.

## Suggested core tables
`users`, `workspaces`, `workspace_members`, `plans`, `plan_entitlements`, `subscriptions`, `projects`, `project_versions`, `project_assets`, `connector_catalog`, `user_connections`, `jobs`, `job_events`, `provider_usage`, `credit_ledger`, `approvals`, `audit_events`.

## Security requirements
- Generated code must never run inside the API process.
- Keep provider secrets and service-role keys out of frontend code.
- Use server-side secret storage, short-lived access and least-privilege scopes.
- Sandbox untrusted code/render workers with CPU, RAM, disk, time and network limits.
- Use signed file URLs, archive/path validation and size limits.
- Apply authorization and plan quota checks before every job.
- Use idempotency keys for jobs and billing events.
- Require approval for production deploys, destructive database actions and expensive renders.
- Redact secrets from logs and preserve audit events.

## Existing-code note
The supplied landing page is plain HTML/CSS/JavaScript. Do not assume it is a Next.js or React codebase. Keep the public landing page static while deciding the app architecture separately. The existing localStorage project list is a prototype; replace it with authenticated server-backed projects before multi-device use.
