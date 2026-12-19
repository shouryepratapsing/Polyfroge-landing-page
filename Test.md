# Universal AI Creation Studio — Test Plan & Checklists

**Document:** `Test.md`  
**Version:** 1.0 — 14 December 2026  
**Related document:** `Plan.md`  
**Status:** Working QA plan; update as features and architecture are implemented  
**Product:** Universal AI Creation Studio — Web Apps, 2D/3D Games, 2D/3D Videos, Blender rendering and connector marketplace

> **Release philosophy:** Do not wait for every studio, provider or advanced feature to be finished. Build one small, complete, safe user journey, test it, invite a small group, launch that usable slice, learn from real users and improve it through controlled updates. A feature may launch as `Beta` while other studios remain `Coming soon`. However, do not release a feature that can expose user data, leak API keys, charge users incorrectly, or run unsafe jobs.

---

## 1. How to use this document

This file is the quality gate for development and releases. Every engineer or contributor must update the relevant checklist and attach evidence before marking a test complete.

### 1.1 Checklist status

Use these marks consistently:

- `[ ]` Not started.
- `[x]` Passed; evidence or test report is recorded.
- `[~]` Partially passed / known limitation; explain it and decide whether it blocks release.
- `[!]` Failed / release blocker; fix and retest.
- `[N/A]` Not applicable to this release; add a short reason.

A checkbox must not be marked passed just because a page opens. Test the expected result and record evidence.

### 1.2 Required evidence

For each test run, record:

- Test ID and feature/build version.
- Environment: local, staging, provider sandbox, or production smoke test.
- Date, tester, browser/device, and relevant provider/model version.
- Steps and expected result.
- Actual result: pass/fail/partial.
- Screenshot, short recording, CI link, redacted log, job ID, or test report where useful.
- Bug/issue link and retest result for failures.

Never add passwords, API keys, database URLs, access tokens, private customer data, or unredacted production logs to test evidence.

### 1.3 Priority and severity

| Priority | Meaning | Release handling |
|---|---|---|
| P0 / Critical | Data exposure, cross-user access, secret leak, arbitrary code escape, payment/credit corruption, destructive production action | Stop release immediately |
| P1 / High | Core user journey broken, data loss, serious security issue, repeated job/charge duplication, service unavailable | Stop the affected feature/release |
| P2 / Medium | Important feature degraded, recoverable failure, bad UX with workaround | Fix before broad rollout or explicitly limit beta |
| P3 / Low | Cosmetic issue, minor copy/layout issue | Can be scheduled after launch |

A P0 or P1 bug must never be hidden by calling the release a beta.

---

## 2. Release strategy: launch early, improve safely

The whole platform does **not** need to be finished before the first users arrive. Release by capability, not by the number of pages shown in the dashboard.

### 2.1 Release stages

| Stage | Who uses it | What must work | Exit decision |
|---|---|---|---|
| Stage 0 — Developer smoke | Founder/developers only | App starts, database connects, login works, basic project action works | Move to internal alpha only when core flow is repeatable |
| Stage 1 — Internal alpha | Founder and trusted testers | One full project flow from prompt to preview/export; credits, limits, logs and recovery work | Fix blockers and record known limitations |
| Stage 2 — Closed beta | Small invited group (start with about 5–10 users) | Onboarding, core workflow, support/feedback channel, privacy, quotas and monitoring work | Expand only when real usage is stable and affordable |
| Stage 3 — Soft public launch | Public sign-ups or limited waitlist | Clearly labelled available studios, stable core workflows, support and rollback readiness | Increase access gradually based on capacity |
| Stage 4 — Iterative public updates | Existing and new users | Regression tests, feature flags, release notes, monitoring and feedback loop | Continue small releases; rollback when needed |

The suggested tester counts are starting points, not hard limits. Adjust them to available GPU capacity, API budgets and support capacity.

### 2.2 First public launch: minimum viable slice

The first launch may contain only the first stable studios. Based on `Plan.md`, the recommended initial slice is:

- [ ] Sign-up/login and a secure user workspace.
- [ ] Create, rename, open and delete/archive a project safely.
- [ ] AI prompt → visible plan → generation job.
- [ ] One useful Web Studio flow: generate a basic website/web app, preview it, revise it, export source code and deploy to one supported target (or clearly label deployment as beta if not ready).
- [ ] One useful 2D Video flow: create a short template-based video, preview, edit, render and download.
- [ ] At least one tested AI provider integration; BYOK or platform credits clearly disclosed.
- [ ] At least one tested storage route and one tested source-control route if GitHub export is advertised.
- [ ] Working job status, timeout, cancellation or safe failure messaging.
- [ ] Credit reservation/settlement/refund logic and user-visible usage.
- [ ] Free-tier watermark applied to eligible preview/export/published outputs.
- [ ] Admin kill switches, rate limits, monitoring and support/feedback process.

**Important:** 2D Game, 3D Game and Blender/3D Video do not need to be advertised as available on day one. They can appear as `Coming soon` or `Private beta`. Do not show a working `Create` button for a capability that is not implemented end-to-end.

### 2.3 Minimum launch gate

Launch the first slice only when all of these are true:

- [ ] No open P0 or P1 defects in the released scope.
- [ ] Core user journey passes from a clean account on staging.
- [ ] Another user cannot read or change a different user's projects, assets, jobs, credits or connector secrets.
- [ ] No API keys, database passwords or service tokens appear in the browser, logs, prompts, URLs or exported frontend bundle.
- [ ] Usage limits and cost caps prevent one account from exhausting shared provider/GPU resources.
- [ ] Failed/cancelled jobs do not cause duplicate charges; credits reconcile correctly.
- [ ] Backup restore has been tested for the platform database and critical project metadata.
- [ ] Logs, error reporting, alerts and a support contact/feedback route are active.
- [ ] Production can disable a faulty provider, tool, studio or release via feature flag/kill switch.
- [ ] Terms, privacy notice, provider/asset licence disclosures and refund/cancellation policy are available for the features being sold.
- [ ] Staging-to-production deployment and rollback procedure has been rehearsed.

A release can still have known P2/P3 issues. Record them, communicate limitations and assign an owner/date. Do not waive security, privacy, financial correctness or data recovery gates.

---

## 3. Test environments and release flow

### 3.1 Environments

| Environment | Purpose | Data and credentials |
|---|---|---|
| Local development | Fast developer testing | Dummy data, local mocks, developer-owned test keys only |
| CI | Repeatable automated checks | Mock/stub providers; no production credentials |
| Staging | Full integration and release candidate | Separate database, storage bucket, OAuth app, webhooks and provider sandbox/test accounts |
| Production | Real users | Production secrets, least privilege, monitored operations; smoke tests only |

Rules:

- [ ] Staging and production have separate databases, storage buckets, queues, OAuth apps and webhook secrets wherever supported.
- [ ] A staging test cannot write to production data or charge a real card.
- [ ] Production secrets are not copied into developer laptops, issue trackers or test fixtures.
- [ ] Test accounts and synthetic assets are labelled and can be deleted safely.
- [ ] Migrations are tested on a staging copy before production.
- [ ] Production smoke tests use a dedicated test tenant and non-destructive actions.

### 3.2 Proposed quality toolchain

Choose compatible tools once the package/runtime choices in `Plan.md` are locked. Do not install every tool just because it is listed.

| Test need | Candidate tool | Use |
|---|---|---|
| Unit/component tests | Vitest or Jest | Business logic, UI components and adapters |
| Browser end-to-end | Playwright | Sign-up, project workflows, preview, exports and admin flows |
| API integration | Supertest or framework-native test client | API routes, authentication, permissions and validation |
| Load/performance | k6 | API, queue and job concurrency/load testing |
| Dependency/security scanning | Dependabot, npm audit, Snyk or equivalent | Vulnerable package detection |
| Secret scanning | Gitleaks or equivalent | Prevent committed secrets |
| Container scanning | Trivy or equivalent | Worker/container image vulnerabilities |
| Dynamic web security | OWASP ZAP or equivalent | Common web/API security checks in staging |
| Error monitoring | Sentry or equivalent | Frontend/backend errors and release health |
| Metrics/traces | OpenTelemetry + hosted backend | Request/job traces, latency and worker health |

### 3.3 Standard pipeline for every change

- [ ] Create a small feature branch from the agreed development branch.
- [ ] Run formatting, lint, type checks and unit tests.
- [ ] Run relevant integration/contract tests.
- [ ] Run secret, dependency and build scans.
- [ ] Open a pull request with scope, screenshots, migration notes, risks and test evidence.
- [ ] Review code and permissions; do not merge a failing required check.
- [ ] Deploy to staging.
- [ ] Run smoke tests and affected end-to-end/regression tests.
- [ ] Get approval for migrations, billing changes, connector scope changes and production actions.
- [ ] Deploy behind a feature flag or to a limited cohort where possible.
- [ ] Run production smoke checks and monitor after release.
- [ ] Record release notes, known issues and rollback commit/version.

---

## 4. Global platform tests

### 4.1 Authentication and account management

- [ ] `AUTH-001` — Sign up with valid details; account is created once.
- [ ] `AUTH-002` — Duplicate email/identity is handled safely and clearly.
- [ ] `AUTH-003` — Invalid credentials do not reveal whether another account exists unnecessarily.
- [ ] `AUTH-004` — Login, logout and session expiry work.
- [ ] `AUTH-005` — Password reset or supported account recovery works with a one-time, expiring token.
- [ ] `AUTH-006` — OAuth state and PKCE validation work where OAuth is used.
- [ ] `AUTH-007` — Replayed, expired or tampered login/reset tokens are rejected.
- [ ] `AUTH-008` — User can revoke sessions or disconnect linked identity where supported.
- [ ] `AUTH-009` — Rate limits protect login, password reset and OTP endpoints.
- [ ] `AUTH-010` — Deleted/suspended users cannot keep using API sessions or background jobs.
- [ ] `AUTH-011` — Mobile viewport login and account recovery are usable.

### 4.2 Workspaces, projects and permissions

- [ ] `PROJ-001` — Create a workspace and project.
- [ ] `PROJ-002` — Rename, duplicate, archive and restore a project where supported.
- [ ] `PROJ-003` — Delete a project only after clear confirmation; deleted files follow retention policy.
- [ ] `PROJ-004` — Project history/version metadata is correct.
- [ ] `PROJ-005` — Exported source and output belong to the correct project.
- [ ] `PROJ-006` — User A cannot list, read, edit, export or delete User B's project by guessing an ID.
- [ ] `PROJ-007` — Workspace roles and permissions are enforced on both API and UI.
- [ ] `PROJ-008` — Project sharing links, when introduced, respect expiry and access scope.
- [ ] `PROJ-009` — Concurrent edits do not silently overwrite newer versions; conflict handling is clear.
- [ ] `PROJ-010` — Project files and asset references remain consistent after rename/move/archive.

### 4.3 AI prompt, planning and orchestration

- [ ] `AI-001` — Each studio prompt is classified into the correct task type.
- [ ] `AI-002` — AI shows an understandable plan before expensive/destructive actions.
- [ ] `AI-003` — Missing high-impact requirements are requested; harmless details use safe defaults.
- [ ] `AI-004` — Provider/model selection respects task capability, user selection, availability and cost limits.
- [ ] `AI-005` — AI cannot call tools outside the current user's workspace/project permissions.
- [ ] `AI-006` — AI prompt injection in project files, imported assets, webpages or tool output cannot override system authorization.
- [ ] `AI-007` — Provider timeout, rate limit, unavailable model and malformed output produce recoverable errors.
- [ ] `AI-008` — Structured output is schema-validated before it is executed or saved.
- [ ] `AI-009` — Retry does not create duplicate jobs, deployments or charges.
- [ ] `AI-010` — User can cancel a generation job and sees whether cancellation completed or was too late.
- [ ] `AI-011` — AI explains unsupported operations instead of claiming they succeeded.
- [ ] `AI-012` — Model fallback is permitted only when user settings, privacy choices, licence and budget allow it.
- [ ] `AI-013` — User can see provider/model used and relevant usage/cost information where applicable.
- [ ] `AI-014` — Sensitive project data is sent only to providers permitted by the workspace's data-sharing settings.

### 4.4 Jobs, queues and worker execution

- [ ] `JOB-001` — Job states follow a defined lifecycle: queued, running, succeeded, failed, cancelled or timed out.
- [ ] `JOB-002` — Job progress and timestamps update correctly.
- [ ] `JOB-003` — Duplicate submission/idempotency key does not run or bill the same operation twice.
- [ ] `JOB-004` — Worker crash/restart does not leave a job permanently running.
- [ ] `JOB-005` — Timeout and retry policy is enforced by job type.
- [ ] `JOB-006` — Retries use an idempotent operation or a safe recovery step.
- [ ] `JOB-007` — Cancellation stops work where possible and cleans temporary files.
- [ ] `JOB-008` — Per-user/workspace concurrency and resource limits are enforced.
- [ ] `JOB-009` — One user's long render cannot starve all other users.
- [ ] `JOB-010` — Queue backlog, worker health and failed-job rate are visible to admins.
- [ ] `JOB-011` — Job logs are scoped to the owning user/admin role and redact secrets.
- [ ] `JOB-012` — Result files are attached to the correct project and have correct ownership.

---

## 5. Connector marketplace tests

### 5.1 Connector catalogue and discovery

- [ ] `CONN-001` — Search, category filters and provider detail pages work.
- [ ] `CONN-002` — Every connector shows its real status: Verified, Beta, Community, Runtime, Catalog only or Unavailable.
- [ ] `CONN-003` — Catalog-only connectors have no active Connect button.
- [ ] `CONN-004` — Auth type, scopes, supported capabilities, provider docs, limitations and cost model are shown.
- [ ] `CONN-005` — Unsupported region/account/API features are not advertised as available.
- [ ] `CONN-006` — Connector can be disabled by admin without deploying the whole app.
- [ ] `CONN-007` — Connector versions and provider API versions are recorded.
- [ ] `CONN-008` — Capability list shown to AI matches the adapter's actual permissions and implementation.

### 5.2 Connection, credentials and revocation

- [ ] `CONN-010` — OAuth flow validates state, redirect URI and PKCE where required.
- [ ] `CONN-011` — API token/database URL formats are validated server-side.
- [ ] `CONN-012` — Connection test uses only minimum required permissions.
- [ ] `CONN-013` — Secrets are encrypted before persistence; primary database stores a reference, not plaintext secret.
- [ ] `CONN-014` — Raw secret is never returned to the browser after initial submission.
- [ ] `CONN-015` — Logs, analytics, error reports and AI context redact secret values.
- [ ] `CONN-016` — User can select allowed workspace/project scope for a connection.
- [ ] `CONN-017` — User can rotate credentials and verify the new credential before replacing the old one.
- [ ] `CONN-018` — Disconnect/revoke invalidates tokens/secret references and stops queued future use.
- [ ] `CONN-019` — Expired, revoked or invalid tokens produce a clear reconnect prompt.
- [ ] `CONN-020` — One workspace cannot use another workspace's connector.
- [ ] `CONN-021` — User can identify which project and tool used a connection from the audit history.

### 5.3 Provider adapter contract

Run these tests for every API connector before `Verified` status:

- [ ] `ADAPT-001` — `testConnection` returns a normalized success/failure result.
- [ ] `ADAPT-002` — Input validation rejects missing, malformed and unexpected fields.
- [ ] `ADAPT-003` — Timeout is enforced and does not hang a worker indefinitely.
- [ ] `ADAPT-004` — Provider 4xx/5xx, rate limit and network errors are normalized without exposing credentials.
- [ ] `ADAPT-005` — Retry honors `Retry-After` or provider guidance where appropriate.
- [ ] `ADAPT-006` — Retry does not duplicate non-idempotent provider actions.
- [ ] `ADAPT-007` — Webhook signature validation, replay protection and idempotency pass where webhooks exist.
- [ ] `ADAPT-008` — Provider request IDs and redacted audit events are recorded.
- [ ] `ADAPT-009` — Contract tests detect unexpected provider response/API changes.
- [ ] `ADAPT-010` — Admin kill switch disables new calls and gives queued jobs a safe outcome.
- [ ] `ADAPT-011` — Provider pricing, quotas, region availability and commercial terms are documented.
- [ ] `ADAPT-012` — User sees whether charges are platform credits, BYOK provider charges or both.

### 5.4 Initial connector-specific checklist

**GitHub App**

- [ ] Only selected repositories are accessible.
- [ ] Read/write permissions match the feature; avoid broad organization access by default.
- [ ] Repository import, branch creation, commit and PR creation work as advertised.
- [ ] Webhook signature and event replay checks pass.
- [ ] Removing the GitHub App or revoking access stops future actions.
- [ ] Private repository content never appears in another user's workspace or logs.

**Cloudflare**

- [ ] Separate tokens are used for required product capabilities; do not use a global account token by default.
- [ ] Worker/Pages deploy uses the intended account and project.
- [ ] R2 operations are restricted to the assigned bucket/prefix.
- [ ] D1/KV/Queues/Workers capabilities are only enabled when implemented and permission-scoped.
- [ ] A failed deployment leaves the previous production version available or has a documented recovery path.
- [ ] DNS changes require explicit approval and show the exact hostname/record being changed.

**Database connectors (Neon, Supabase, PostgreSQL, MySQL, MongoDB, Firebase, D1, Redis and others)**

- [ ] Credentials are accepted only over secure transport.
- [ ] TLS/SSL verification is enabled where supported; no unsafe certificate bypass in production.
- [ ] Connection test uses read-only metadata access where possible.
- [ ] Default AI database tools are read-only or draft-only.
- [ ] Schema changes are proposed as migrations and require approval before apply.
- [ ] Destructive queries, bulk deletes and production migrations are blocked without explicit confirmation.
- [ ] Connection pool limits and query timeouts prevent resource exhaustion.
- [ ] Project database is isolated from the platform database.
- [ ] Disconnect removes access from future jobs and rotates/revokes credentials where possible.

**Object storage (R2, S3, MinIO, Backblaze and others)**

- [ ] Upload/download/list operations are constrained to the user's bucket/prefix.
- [ ] File type, size and quota validation work.
- [ ] Signed download links expire and cannot be used for another tenant's files.
- [ ] Path traversal and malicious archive extraction are rejected.
- [ ] Delete operation is permission-checked and recoverable according to retention policy.
- [ ] Lifecycle/cleanup removes expired temporary render files.

**AI providers and model routers**

- [ ] Correct model ID, endpoint and request schema are used.
- [ ] API key is stored encrypted and never shipped to frontend.
- [ ] Usage, provider errors, latency and estimated cost are tracked.
- [ ] Provider timeout, rate limit, quota exhaustion and malformed response are handled.
- [ ] Fallback provider does not silently receive data against user privacy settings.
- [ ] Model output is treated as untrusted and passes validation before execution.
- [ ] Provider terms and generated-output rights are reviewed for the chosen feature.

**Cloud GPU / render providers**

- [ ] Worker image, runtime, GPU model and dependency versions are recorded.
- [ ] Worker can start, process a small test job, upload output and shut down.
- [ ] GPU time, storage, egress and idle time are measured.
- [ ] Job cancellation and provider shutdown prevent unexpected runaway cost.
- [ ] Temporary worker credentials expire and are least-privilege.

---

## 6. MCP tests

MCP must sit behind the platform's internal tool gateway and permission system. MCP must not become a route for bypassing connector scopes or user approvals.

### 6.1 MCP client and server basics

- [ ] `MCP-001` — Client connects to an allowlisted test server using supported transport/authentication.
- [ ] `MCP-002` — Protocol version negotiation and SDK compatibility are tested.
- [ ] `MCP-003` — Tools, resources and prompts are discovered and schema-validated.
- [ ] `MCP-004` — Tool input/output schemas reject malformed and oversized data.
- [ ] `MCP-005` — Server disconnect, timeout and restart are handled without stuck jobs.
- [ ] `MCP-006` — Tool progress/notifications map to the correct job and project.
- [ ] `MCP-007` — Unapproved/unknown MCP servers cannot connect.
- [ ] `MCP-008` — Admin can disable a server or individual dangerous tool.
- [ ] `MCP-009` — MCP server identity, owner, version, transport and trust status are visible.

### 6.2 MCP authorization and threat tests

- [ ] `MCP-010` — Every tool call re-checks user, workspace, project and connector authorization server-side.
- [ ] `MCP-011` — Tool access is limited to the selected workspace/project and asset prefix.
- [ ] `MCP-012` — Read-only tool cannot write; write tool cannot perform unlisted actions.
- [ ] `MCP-013` — Raw API keys, passwords and session tokens are never sent as tool output/resource data.
- [ ] `MCP-014` — Prompt injection inside an MCP result cannot override platform policy or authorization.
- [ ] `MCP-015` — Tool output is treated as untrusted data and sanitized before display or follow-up actions.
- [ ] `MCP-016` — Tool calls have rate limits, timeout, budget cap, audit event and idempotency as required.
- [ ] `MCP-017` — Destructive actions require explicit confirmation and show exact target/action.
- [ ] `MCP-018` — Production deployment, database migration, external message and expensive render approval paths work.
- [ ] `MCP-019` — SSRF protections block localhost, private network ranges, cloud metadata endpoints and unsafe redirects for remote MCP URLs.
- [ ] `MCP-020` — Disconnect/revoke removes access and stops new tool calls.
- [ ] `MCP-021` — Community MCP server is labelled untrusted until reviewed and approved.
- [ ] `MCP-022` — Audit log identifies user, server, tool, project, result, cost and approval decision without storing secrets.

### 6.3 Internal MCP server coverage

- [ ] `project-mcp`: read project summary, list permitted files, inspect version history.
- [ ] `github-mcp`: list allowed repositories, create branch, inspect commit/PR status.
- [ ] `database-mcp`: inspect schema, draft migration; apply only after approval.
- [ ] `storage-mcp`: upload/list/read/delete within scoped project storage.
- [ ] `web-mcp`: build, lint, test, preview and deploy only to authorized target.
- [ ] `video-mcp`: create timeline, render preview/final, inspect/cancel job.
- [ ] `blender-mcp`: validate scene, create preview, submit approved render and inspect status.
- [ ] `game-mcp`: run tests, launch preview and export supported target.
- [ ] `connector-mcp`: discover capabilities and initiate the normal user-authorized connection flow.
- [ ] `billing-mcp`: read estimate/usage only; cannot modify payment records or mint credits.

Only expose a server/tool group once its underlying capability passes the feature-specific tests in this document.

---

## 7. Studio-specific functional tests

## 7.1 Web Studio

**Creation and editing**

- [ ] `WEB-001` — Generate a basic one-page website from a prompt.
- [ ] `WEB-002` — Generate a multi-page website with working navigation.
- [ ] `WEB-003` — Generate a data-backed web app using a test project database.
- [ ] `WEB-004` — AI plan lists pages, components, data model, dependencies and deployment assumptions.
- [ ] `WEB-005` — User can revise text, layout, components and assets without losing unrelated edits.
- [ ] `WEB-006` — Project saves and can be reopened after refresh/logout/login.
- [ ] `WEB-007` — Source tree is understandable and exportable.
- [ ] `WEB-008` — No hidden credentials are written into client-side source or build assets.
- [ ] `WEB-009` — Generated dependency versions are pinned/lockfile is valid.

**Build and preview**

- [ ] `WEB-010` — Lint/type checks/build run in a disposable worker.
- [ ] `WEB-011` — Broken generated code returns actionable error details.
- [ ] `WEB-012` — Preview starts and is isolated from other tenants.
- [ ] `WEB-013` — Preview URL is unguessable or access-controlled when project is private.
- [ ] `WEB-014` — Build timeout, memory and disk limits are enforced.
- [ ] `WEB-015` — User can download source bundle and reopen it locally using documented steps.
- [ ] `WEB-016` — Browser console has no unhandled critical errors on supported pages.

**Database and deployment**

- [ ] `WEB-020` — Generated app uses its own test database, not the platform database.
- [ ] `WEB-021` — Database migration is shown for review before apply.
- [ ] `WEB-022` — Preview deploy works before production publish.
- [ ] `WEB-023` — Production publish requires correct project/account permission and confirmation.
- [ ] `WEB-024` — Deployment failure preserves previous working release or provides rollback.
- [ ] `WEB-025` — Environment variables are injected server-side and masked in UI/logs.
- [ ] `WEB-026` — Custom domain/DNS changes require explicit approval and verification.

**Acceptance:** A new user can prompt a website, inspect the plan, generate it, preview, make one revision, export source and (if enabled) deploy it without developer intervention.

## 7.2 2D Video Studio

- [ ] `VID2-001` — Prompt produces a storyboard/timeline with ordered scenes.
- [ ] `VID2-002` — Template, aspect ratio, resolution, frame rate and duration are validated.
- [ ] `VID2-003` — User can replace/reorder images, text, clips and transitions.
- [ ] `VID2-004` — Captions remain inside safe area and are readable.
- [ ] `VID2-005` — Audio/voice-over duration is synchronized or handled with a clear rule.
- [ ] `VID2-006` — Missing asset/font/audio produces a clear error or safe fallback.
- [ ] `VID2-007` — Low-resolution preview renders before expensive final output.
- [ ] `VID2-008` — FFmpeg/Remotion worker renders final MP4 with expected duration and dimensions.
- [ ] `VID2-009` — Audio is present, not clipped unexpectedly, and plays in supported players.
- [ ] `VID2-010` — Render job can be monitored, retried safely and cancelled where possible.
- [ ] `VID2-011` — Failed render does not bill as a successful final export; reservation is reconciled.
- [ ] `VID2-012` — Output file can be downloaded and decoded by a media validation tool.
- [ ] `VID2-013` — Free watermark is visible and correctly positioned; paid eligible output has no platform watermark.
- [ ] `VID2-014` — Watermark policy does not remove third-party asset attribution or provider watermark required by provider terms.
- [ ] `VID2-015` — User owns/has permission to use uploaded media, music and fonts; licence notice is available.

**Acceptance:** User can create, edit, preview, render, download and reopen a short video project. A final file must pass basic technical validation before the job is marked successful.

## 7.3 2D Game Studio

- [ ] `GAME2-001` — Prompt creates a playable simple 2D prototype using the selected supported engine/template.
- [ ] `GAME2-002` — Player movement, controls, collision and objective behave as described.
- [ ] `GAME2-003` — Game can restart/reset without corrupting project state.
- [ ] `GAME2-004` — Required assets load and missing assets are reported.
- [ ] `GAME2-005` — Browser preview runs on supported viewport sizes.
- [ ] `GAME2-006` — Keyboard and touch controls work where advertised.
- [ ] `GAME2-007` — Frame rate and memory remain within the declared target on reference devices.
- [ ] `GAME2-008` — Automated gameplay smoke test can start, interact and reach a known state.
- [ ] `GAME2-009` — Exported source/build opens in the supported runtime.
- [ ] `GAME2-010` — Imported assets' licences and attribution are preserved.
- [ ] `GAME2-011` — Free-tier branding/watermark works without breaking gameplay.

**Acceptance:** A user can create a simple 2D game, play it in preview, make a change and export a working project/build.

## 7.4 3D Game Studio

- [ ] `GAME3-001` — Prompt creates a valid 3D scene/project in a supported engine.
- [ ] `GAME3-002` — Camera, player/controller, lighting and collision are functional.
- [ ] `GAME3-003` — 3D models/materials/textures load at expected scale and orientation.
- [ ] `GAME3-004` — User can orbit/inspect preview where supported.
- [ ] `GAME3-005` — Interaction/gameplay loop can be completed in a sample level.
- [ ] `GAME3-006` — Physics settings do not produce obvious tunnelling, jitter or stuck objects in test scenarios.
- [ ] `GAME3-007` — Missing/unsupported model formats return a clear error or conversion path.
- [ ] `GAME3-008` — Scene complexity limits prevent abusive polygon/texture/memory loads.
- [ ] `GAME3-009` — Browser preview performance is measured on reference mobile and desktop devices.
- [ ] `GAME3-010` — Exported project/build opens and runs in the declared target runtime.
- [ ] `GAME3-011` — Repeated builds are deterministic enough to compare and debug; engine version is recorded.
- [ ] `GAME3-012` — Asset licence/attribution and watermark policy are correct.

**Acceptance:** A user can create and interact with a simple 3D game prototype, preview it, change a scene/gameplay value and export a working supported project.

## 7.5 Blender / 3D Studio and 3D Video

- [ ] `BLEND-001` — Blender worker image starts and reports its Blender/Python/add-on versions.
- [ ] `BLEND-002` — A simple known-good `.blend` test scene opens in background mode.
- [ ] `BLEND-003` — AI-generated Python scene script passes syntax and safe-operation validation.
- [ ] `BLEND-004` — Scene creates expected objects, camera, materials and lights.
- [ ] `BLEND-005` — Asset paths resolve; missing textures are detected before render.
- [ ] `BLEND-006` — Preview frame renders at low resolution before final render.
- [ ] `BLEND-007` — Render output has expected resolution, frame range and frame count.
- [ ] `BLEND-008` — Animation frames combine into a playable video with correct frame rate/duration.
- [ ] `BLEND-009` — Render job logs progress and exposes a useful failure reason.
- [ ] `BLEND-010` — Worker timeout, memory/GPU limits, cancellation and cleanup work.
- [ ] `BLEND-011` — Worker restart does not lose completed frames or double-bill; resume behavior is tested if supported.
- [ ] `BLEND-012` — Output uploads to the correct project storage prefix.
- [ ] `BLEND-013` — Watermark is applied to eligible final output without modifying the user's original `.blend` source.
- [ ] `BLEND-014` — Render cost estimate and actual GPU/CPU time are measured and reconciled.
- [ ] `BLEND-015` — Untrusted `.blend` files, Python scripts and external assets run in a disposable sandbox with network disabled unless explicitly required.
- [ ] `BLEND-016` — Unsupported render features or hardware fallback are communicated before final job submission.

**Acceptance:** A user can create or import a supported scene, preview it, render a short animation, download the video and project source, and see accurate job/cost status.

## 7.6 AI image, 3D model and video generation providers

- [ ] `GEN-001` — Provider/model capability metadata matches the actual endpoint.
- [ ] `GEN-002` — Prompt, negative prompt, seed, dimensions and duration are validated for each model.
- [ ] `GEN-003` — Async prediction ID/state is stored and mapped to the correct user/job.
- [ ] `GEN-004` — Webhook or polling completion is idempotent.
- [ ] `GEN-005` — Provider moderation/rejection status is shown accurately.
- [ ] `GEN-006` — Provider timeout/failed generation does not create a completed/billed output.
- [ ] `GEN-007` — Output file is downloaded or copied into user-owned storage with validated content type and size.
- [ ] `GEN-008` — Generated asset metadata records provider/model, timestamp, parameters and licence notices.
- [ ] `GEN-009` — Model fallback respects user choice, privacy settings and budget.
- [ ] `GEN-010` — User can delete generated assets and related provider job metadata according to retention terms.

---

## 8. Storage, export, publishing and watermark tests

### 8.1 File and asset storage

- [ ] `STORE-001` — Upload validates MIME type, extension, size and quota.
- [ ] `STORE-002` — File content is checked; extension alone is not trusted.
- [ ] `STORE-003` — Project files are isolated by tenant and project prefix.
- [ ] `STORE-004` — Signed URLs expire and are limited to intended action/object.
- [ ] `STORE-005` — Large upload/download can resume or fail safely according to product design.
- [ ] `STORE-006` — Duplicate uploads do not corrupt project manifests.
- [ ] `STORE-007` — Archive extraction blocks path traversal, symlinks escaping the workspace and decompression bombs.
- [ ] `STORE-008` — Delete/retention rules work and are explained to the user.
- [ ] `STORE-009` — Temporary worker files are cleaned after success, failure and cancellation.
- [ ] `STORE-010` — Backup/restore preserves critical metadata and required object references.

### 8.2 Export and publishing

- [ ] `PUB-001` — Export contains the expected files and no secret/config files that should remain private.
- [ ] `PUB-002` — Export manifest records app/engine/runtime version and required setup instructions.
- [ ] `PUB-003` — Private preview cannot be accessed by an unauthorized user.
- [ ] `PUB-004` — Publish action shows the provider, account, project and target URL before confirmation.
- [ ] `PUB-005` — Production publish requires user authorization and cannot be triggered by an untrusted prompt alone.
- [ ] `PUB-006` — Rollback restores a known-good deployment.
- [ ] `PUB-007` — Domain/SSL status is checked before declaring a site live.
- [ ] `PUB-008` — User can unpublish or disconnect deployment where supported.

### 8.3 Watermark rules

- [ ] `WM-001` — Free-tier eligible exports have the expected visible platform watermark.
- [ ] `WM-002` — Paid-tier eligible exports remove only the platform watermark covered by the paid plan.
- [ ] `WM-003` — Changing plan after a job is queued follows a documented billing/plan snapshot rule.
- [ ] `WM-004` — Preview and final export use consistent, documented watermark rules.
- [ ] `WM-005` — Original source files remain unmodified by the platform watermark process.
- [ ] `WM-006` — Third-party/provider-required watermarks and attributions are not improperly removed.
- [ ] `WM-007` — User cannot bypass watermark by changing a client-side flag or editing an API request.
- [ ] `WM-008` — Watermark does not cover essential game UI, captions, safety information or important content.
- [ ] `WM-009` — Project export clearly states whether watermark is baked into video/image output or applied by publishing layer.

---

## 9. Credits, billing, subscriptions and cost tests

Financial correctness is a release blocker. Test with payment sandbox accounts and simulated provider usage before real payments.

### 9.1 Credit ledger

- [ ] `BILL-001` — Credit balance is calculated from append-only ledger entries, not a mutable client value.
- [ ] `BILL-002` — Estimate is shown before a cost-bearing job is submitted.
- [ ] `BILL-003` — Required credits are reserved atomically before job execution.
- [ ] `BILL-004` — Insufficient balance blocks job submission before external provider/GPU spend.
- [ ] `BILL-005` — Successful job settles actual usage once.
- [ ] `BILL-006` — Failed job releases/refunds unused reservation according to policy.
- [ ] `BILL-007` — Cancelled job settles actual incurred cost and refunds unused reserve according to policy.
- [ ] `BILL-008` — Replayed webhook or retry does not duplicate credits, refunds or charges.
- [ ] `BILL-009` — Concurrent jobs cannot overdraw the same balance.
- [ ] `BILL-010` — Negative balance prevention works server-side.
- [ ] `BILL-011` — User can see usage history and a reason for each entry.
- [ ] `BILL-012` — Admin adjustment requires permission, reason and audit event.

### 9.2 BYOK and platform-paid usage

- [ ] `BILL-020` — UI clearly states whether provider charges use platform credits or the user's own provider account.
- [ ] `BILL-021` — BYOK job does not charge platform provider spend a second time unless a platform fee is disclosed.
- [ ] `BILL-022` — Platform-paid job has a maximum spend/credit cap.
- [ ] `BILL-023` — Provider response usage and platform estimate are reconciled.
- [ ] `BILL-024` — User is warned when provider pricing is unknown, variable or subject to change.
- [ ] `BILL-025` — Admin can pause an unexpectedly expensive provider/model.

### 9.3 Payment and subscription

- [ ] `PAY-001` — Sandbox payment success activates the correct plan/credit package once.
- [ ] `PAY-002` — Failed, cancelled, pending and expired payments do not grant paid entitlement.
- [ ] `PAY-003` — Verified payment webhook signature is required.
- [ ] `PAY-004` — Webhook replay/idempotency prevents double crediting.
- [ ] `PAY-005` — Refund/chargeback updates ledger and entitlement correctly.
- [ ] `PAY-006` — Subscription renewal, cancellation and failed renewal behavior is tested.
- [ ] `PAY-007` — Invoice/receipt has accurate plan, amount, currency, tax fields and transaction reference where applicable.
- [ ] `PAY-008` — Payment provider account eligibility, settlement and business requirements are confirmed before live billing.
- [ ] `PAY-009` — User can access billing/support policy before purchase.

### 9.4 Unit economics and guardrails

- [ ] `COST-001` — Measure average and worst-case AI cost per task type.
- [ ] `COST-002` — Measure CPU/GPU time, storage, bandwidth/egress and failed-job waste.
- [ ] `COST-003` — Free-plan quotas have explicit per-user, per-day and concurrency limits.
- [ ] `COST-004` — Expensive renders require a cost estimate and confirmation above the configured threshold.
- [ ] `COST-005` — Provider/model caps prevent an accidental infinite generation loop.
- [ ] `COST-006` — Admin can pause new expensive jobs if spend spikes.
- [ ] `COST-007` — Compare actual cost with credit revenue and update quotas/pricing before broad rollout.

---

## 10. Admin, moderation, support and operations tests

- [ ] `ADMIN-001` — Role-based access prevents normal users from opening admin routes/APIs.
- [ ] `ADMIN-002` — Admin actions are audited with actor, target, reason and timestamp.
- [ ] `ADMIN-003` — Admin can disable a studio, connector, provider/model or MCP server independently.
- [ ] `ADMIN-004` — Admin can set/test per-plan limits, provider limits and queue concurrency.
- [ ] `ADMIN-005` — Job inspection shows redacted logs and useful provider/worker IDs.
- [ ] `ADMIN-006` — Admin retry is available only for safe/idempotent job types.
- [ ] `ADMIN-007` — Admin cannot reveal raw user API keys or passwords.
- [ ] `ADMIN-008` — User suspension/revocation stops future work and protects data according to policy.
- [ ] `ADMIN-009` — Abuse report/support ticket can be created and linked to a project/job.
- [ ] `ADMIN-010` — Status page or clear service-status message can be updated during incidents.
- [ ] `ADMIN-011` — User feedback/bug report flow captures app version and optional job ID without collecting secrets.
- [ ] `ADMIN-012` — Moderation/abuse controls exist for malicious uploads, spam, illegal content and resource abuse, consistent with published policy.

---

## 11. Security, privacy and compliance tests

Security review must cover the browser, API, connector gateway, MCP, workers, storage, payment webhooks and admin console.

### 11.1 Application and API security

- [ ] `SEC-001` — Authentication is required for private resources and all write operations.
- [ ] `SEC-002` — Server enforces object-level authorization for every project/workspace/job/asset/connector ID.
- [ ] `SEC-003` — API validates input types, lengths, enums, file sizes and content types.
- [ ] `SEC-004` — Rate limiting protects login, generation, uploads, connector tests and expensive endpoints.
- [ ] `SEC-005` — CORS, CSRF and cookie/session settings are appropriate for deployed origins.
- [ ] `SEC-006` — XSS, SQL injection, command injection and path traversal test cases are blocked.
- [ ] `SEC-007` — SSRF attempts cannot reach localhost, private networks or cloud metadata.
- [ ] `SEC-008` — Security headers and TLS are enabled for production.
- [ ] `SEC-009` — Production stack traces and internal paths are not exposed to users.
- [ ] `SEC-010` — Dependency, container and secret scans have no unresolved critical/high issue without an approved exception.

### 11.2 Tenant isolation and secrets

- [ ] `SEC-020` — Tenant A cannot query Tenant B resources by changing IDs, URLs, filters or request bodies.
- [ ] `SEC-021` — Worker temp directories and containers are isolated between jobs/tenants.
- [ ] `SEC-022` — Database queries always apply tenant/project scope server-side.
- [ ] `SEC-023` — API keys and database passwords are encrypted at rest and masked in UI.
- [ ] `SEC-024` — Browser bundles, source exports, logs, telemetry and prompts contain no secrets.
- [ ] `SEC-025` — Secret rotation, expiry and revoke workflows are tested.
- [ ] `SEC-026` — Backups containing secrets are access-controlled and encrypted.

### 11.3 Sandboxing and unsafe content

- [ ] `SEC-030` — Generated code runs in disposable, resource-limited workers, never directly inside the main API process.
- [ ] `SEC-031` — Network is denied by default for arbitrary user code; allowlist required dependencies/endpoints where necessary.
- [ ] `SEC-032` — CPU, memory, disk, process count and execution time limits are enforced.
- [ ] `SEC-033` — Worker has no host filesystem, Docker socket, cloud admin credential or platform database superuser access.
- [ ] `SEC-034` — Uploaded projects, archives, model files, scripts and assets are validated and treated as untrusted.
- [ ] `SEC-035` — Worker is destroyed/cleaned after job completion, failure or timeout.
- [ ] `SEC-036` — Malicious build scripts, Blender Python, package lifecycle scripts and game plugins are tested in isolation.

### 11.4 Privacy and legal checks

- [ ] `PRIV-001` — Privacy notice explains what user content is sent to each AI/provider and why.
- [ ] `PRIV-002` — Provider data retention/training options are reviewed and accurately described.
- [ ] `PRIV-003` — Users can disconnect integrations and request account/data deletion through a defined process.
- [ ] `PRIV-004` — Data retention and deletion behavior covers database rows, object storage, logs and backups.
- [ ] `PRIV-005` — Third-party asset/model/music/font licences and attribution are retained and displayed where required.
- [ ] `PRIV-006` — Generated content ownership/commercial-use statements do not exceed provider terms.
- [ ] `PRIV-007` — Public sharing and user-uploaded content have reporting/takedown procedures.
- [ ] `PRIV-008` — Applicable regional privacy, consumer, tax and payment requirements are reviewed before the relevant feature is offered.

---

## 12. Reliability, performance and compatibility tests

### 12.1 Reliability and recovery

- [ ] `REL-001` — Database connection loss is detected and recovered safely.
- [ ] `REL-002` — Queue outage does not lose accepted jobs without an explicit failed status.
- [ ] `REL-003` — Provider outage triggers backoff/circuit breaker or disables affected feature.
- [ ] `REL-004` — Worker crash during render/build has a clear retry/resume/fail path.
- [ ] `REL-005` — Repeated retry does not duplicate provider work, output or credit settlement.
- [ ] `REL-006` — Object storage outage does not mark an incomplete export successful.
- [ ] `REL-007` — Database backup schedule and retention are configured.
- [ ] `REL-008` — Restore drill recreates critical platform data and valid object references in a clean environment.
- [ ] `REL-009` — Rollback to previous app version is rehearsed.
- [ ] `REL-010` — Incident runbook identifies who can pause jobs, disable providers and communicate status.

### 12.2 Performance and capacity

Set numeric targets only after baseline measurement on the actual infrastructure. Record baseline and threshold per release.

- [ ] `PERF-001` — Measure login/dashboard/API latency under expected beta load.
- [ ] `PERF-002` — Measure project list/open/save latency with realistic project sizes.
- [ ] `PERF-003` — Measure upload/download speed and failure rate for representative files.
- [ ] `PERF-004` — Measure queue wait time and execution time by job type.
- [ ] `PERF-005` — Run concurrent generation/render tests within configured quotas.
- [ ] `PERF-006` — Confirm per-user limits prevent noisy-neighbor resource starvation.
- [ ] `PERF-007` — Confirm autoscaling/worker limits do not exceed budget guardrails.
- [ ] `PERF-008` — Run a short spike test and a longer soak test before broad public rollout.
- [ ] `PERF-009` — Monitor memory leaks, orphan workers, temporary files and storage growth.
- [ ] `PERF-010` — Record cost per successful generation/render at tested concurrency.

### 12.3 Browser, device and accessibility

- [ ] `UX-001` — Main flows work on current Chrome/Chromium desktop and Android mobile browser.
- [ ] `UX-002` — Test at narrow mobile, tablet and desktop viewport widths.
- [ ] `UX-003` — Forms, dialogs, menus and editors are keyboard navigable where applicable.
- [ ] `UX-004` — Labels, focus states, contrast and error messages are understandable.
- [ ] `UX-005` — Long-running jobs remain understandable on mobile and after page refresh.
- [ ] `UX-006` — Upload and download actions work on mobile devices.
- [ ] `UX-007` — Unsupported browsers/device features display an explanation rather than a broken screen.
- [ ] `UX-008` — Accessibility checks cover headings, form labels, keyboard focus and contrast.

---

## 13. Feature-specific release gates

These gates stop a feature from being marked `Available` before it is actually usable.

| Feature | Minimum conditions before `Beta` | Minimum conditions before `Available` |
|---|---|---|
| Web Studio | Prompt, preview, save, one revision, source export, isolation and error handling pass | Stable build/deploy, rollback, monitoring, support docs and broader regression pass |
| 2D Video | Storyboard, preview, final render, download, watermark and credit reconciliation pass | Render reliability, asset licences, cost limits, mobile UX and capacity tested |
| 2D Game | Playable prototype, preview, restart, source/build export pass | Gameplay smoke tests, target compatibility, performance and asset attribution pass |
| 3D Game | Valid 3D scene, interaction, preview and supported export pass | Engine/runtime compatibility, device performance, asset pipeline and resource limits pass |
| Blender / 3D Video | Known-good scene, sandboxed worker, preview render, short final render, output validation and cost cap pass | Worker recovery/scaling, frame resume, cost model, security and queue capacity pass |
| Connector | Auth, minimum scope, test connection, revoke, secret redaction and adapter tests pass | Provider contract monitoring, runbook, quotas, licence/pricing review and admin kill switch pass |
| MCP server | Allowlisted, scoped tools, schema validation, audit and approval tests pass | Threat review, tenant isolation, SSRF controls, monitoring, revoke and documentation pass |
| Payments | Sandbox success/failure/refund/webhook and ledger tests pass | Eligibility, compliance, reconciliation, support and incident handling approved |

A feature may be labelled `Beta` only if beta limitations are visible and the user data/cost/security protections are complete. A feature must not be shown as generally available while core tests remain failing.

---

## 14. Beta user feedback and update cycle

The goal is to learn from actual use without destabilizing existing users.

### 14.1 Before inviting users

- [ ] Create a feedback form or in-app `Report a problem` action.
- [ ] Capture optional project ID, job ID, app version and browser/device info.
- [ ] Do not capture secrets, full API keys, private files or unnecessary personal data.
- [ ] Create a simple issue tracker with labels: `bug`, `feature-request`, `UX`, `connector`, `billing`, `security`, `performance`.
- [ ] Publish what is in beta, what is not ready and how user data is handled.
- [ ] Define who monitors the support channel and how urgent issues are escalated.
- [ ] Give beta users an easy way to report a failed job and attach a redacted error reference.

### 14.2 Feedback triage

For each report, record:

1. What the user tried to do.
2. What they expected.
3. What actually happened.
4. Reproduction steps and affected app/build version.
5. Project/job ID (only when needed and authorized).
6. Severity and number of affected users.
7. Workaround, fix owner and target release.

Prioritize in this order:

1. Security, privacy, data loss and incorrect charges.
2. Core workflow failures and service outages.
3. Repeated generation/render failures and high costs.
4. Confusing UX and onboarding problems.
5. New features and cosmetic improvements.

Do not build every feature request immediately. Look for repeated problems and validate demand before expanding scope.

### 14.3 Update/release loop

- [ ] Review errors, job success rate, queue wait and cost on a regular schedule.
- [ ] Select a small batch of fixes/improvements.
- [ ] Add a regression test for every confirmed bug before or with the fix.
- [ ] Test on staging and use a feature flag/limited rollout when possible.
- [ ] Publish a short changelog: added, improved, fixed, known issue.
- [ ] Monitor the release and compare error/cost metrics with the previous version.
- [ ] Roll back or disable the feature if critical metrics worsen.

### 14.4 Safe rollout pattern

For a risky change:

1. Release to internal account.
2. Release to a small beta cohort.
3. Verify job success, errors, costs and feedback.
4. Increase access gradually.
5. Make generally available only after the rollout is stable.

Database migrations must be backward-compatible where practical: deploy code that can handle old/new schema, migrate safely, verify, then remove obsolete fields in a later release.

---

## 15. Production monitoring and incident response

Track at least these metrics:

- Sign-up/login success and failures.
- Active users and projects created.
- Prompt-to-plan and plan-to-output success rate per studio.
- Job queue depth, wait time, duration, retries, cancellation and failure reason.
- Provider latency, rate limit, outage and spend per model/provider.
- GPU/CPU time, render duration, worker utilization and orphan worker count.
- Credit reservations, settlements, refunds and payment reconciliation mismatches.
- Storage usage, upload/download failures and egress cost.
- Connector connection failures, revocations and permission denials.
- MCP tool calls, approvals, denials, errors and unusual call volume.
- 4xx/5xx rate, frontend exceptions and database health.

### Incident response checklist

- [ ] Identify affected users, studios, providers and time window.
- [ ] Stop or limit new risky/expensive jobs if needed.
- [ ] Disable the affected connector/model/MCP tool using a kill switch.
- [ ] Preserve redacted logs and relevant job IDs.
- [ ] Protect data first; do not run ad-hoc destructive database fixes.
- [ ] Restore service or roll back to last known-good release.
- [ ] Reconcile credits/payments after recovery.
- [ ] Notify affected users with a clear status/update when appropriate.
- [ ] Record root cause, fix and a regression test.
- [ ] Review whether quotas, monitoring or runbooks need improvement.

---

## 16. Release checklists

### 16.1 Every pull request

- [ ] Change is small and has a clear purpose.
- [ ] Related unit/integration tests pass.
- [ ] Type check, lint and build pass.
- [ ] No secrets or personal data added to code, logs or fixtures.
- [ ] Authorization and tenant scoping are checked for new endpoints/actions.
- [ ] Failure, timeout and cancellation paths are handled.
- [ ] Relevant docs and environment variable examples are updated.
- [ ] Database migration has forward/rollback or recovery notes.
- [ ] Screenshots/recording or test evidence is attached for UI changes.
- [ ] Regression test is added for a bug fix.

### 16.2 Every staging release

- [ ] CI checks pass.
- [ ] Migrations run successfully on staging.
- [ ] Core smoke tests pass.
- [ ] Changed feature tests pass.
- [ ] Connector sandbox tests pass if connector-related.
- [ ] Credit/payment sandbox tests pass if billing-related.
- [ ] Security scan has no unreviewed critical finding.
- [ ] Logs/metrics and kill switch are verified.
- [ ] Rollback path is known.

### 16.3 First soft public launch

- [ ] Only ready studios/features are enabled.
- [ ] `Coming soon` and `Beta` labels are accurate.
- [ ] All minimum launch gates in Section 2.3 pass.
- [ ] No P0/P1 issue remains open in released scope.
- [ ] User data isolation, secret protection and safe worker sandbox are tested.
- [ ] Cost caps, free plan limits and queue quotas are active.
- [ ] Credit ledger and any live payment path have been reconciled in test/sandbox first.
- [ ] Backups and a restore drill are proven.
- [ ] Error monitoring, support, feedback and incident owner are active.
- [ ] Privacy, terms, licence and billing policies are visible.
- [ ] Production deploy and rollback are rehearsed.
- [ ] Initial user cohort is small enough to support.

### 16.4 Every production update

- [ ] Release notes list changes and known issues.
- [ ] Staging regression suite passes.
- [ ] Migration is backward-compatible or has a tested maintenance plan.
- [ ] Feature flag/gradual rollout is configured for risky changes.
- [ ] Monitoring dashboard and alert owner are ready.
- [ ] Post-deploy smoke tests pass.
- [ ] Error rate, job success, cost and payment reconciliation are checked.
- [ ] Rollback/disable path remains available.

### 16.5 Every new connector

- [ ] Official docs, terms, pricing and region support reviewed.
- [ ] Correct category, integration type and status displayed.
- [ ] Minimum scopes/permissions selected.
- [ ] Secret encryption, redaction and revoke tested.
- [ ] Adapter unit and sandbox integration tests pass.
- [ ] Timeout, rate limit, retry and webhook/idempotency behavior tested.
- [ ] Audit events and admin kill switch work.
- [ ] Cost and user billing disclosure are correct.
- [ ] Runbook and owner are recorded.

### 16.6 Every new MCP server/tool

- [ ] Owner/source/trust status recorded.
- [ ] Tool schemas and capabilities reviewed.
- [ ] Authentication and authorization enforced per call.
- [ ] Read/write separation and risk class defined.
- [ ] Destructive/costly actions require approval.
- [ ] SSRF, prompt injection and secret leakage tests pass as applicable.
- [ ] Rate limits, timeout, audit and revoke tested.
- [ ] Admin disable/kill switch works.

---

## 17. Test run report template

Copy this block for every release candidate or significant feature test run.

```text
Test run ID:
Build / commit:
Environment: Local / CI / Staging / Production smoke
Date and tester:
Feature / studio:
Browser / device:
Provider / model / engine versions:
Tests executed:
Passed:
Failed:
Blocked / not run:
Open P0/P1/P2/P3 defects:
Security scan result:
Cost / usage result:
Evidence links (redacted):
Known limitations:
Release recommendation: GO / NO-GO / LIMITED BETA
Approver:
```

### Bug report template

```text
Title:
Severity: P0 / P1 / P2 / P3
Environment and build:
User journey:
Steps to reproduce:
Expected result:
Actual result:
Frequency / affected users:
Project/job reference (no secrets):
Redacted logs or screenshot:
Workaround:
Regression test to add:
Fix owner:
Retest result:
```

---

## 18. Roadmap-to-test traceability

Use this table to ensure each phase in `Plan.md` has a matching test gate.

| Plan.md phase | Main tests to complete | Release decision |
|---|---|---|
| Phase 0 — Validation | Provider API/licence checks, cost proof, threat model, end-to-end prototype | Proceed only when one real user journey is feasible |
| Phase 1 — Platform foundation | Auth, tenant isolation, project CRUD, PostgreSQL, R2/S3, GitHub, job queue, credits, audit, secret vault | Internal alpha |
| Phase 2 — Web Studio MVP | `WEB-*`, `AUTH-*`, `PROJ-*`, `AI-*`, `JOB-*`, `STORE-*`, `PUB-*`, security and rollback | First launch candidate |
| Phase 3 — 2D Video MVP | `VID2-*`, FFmpeg/Remotion worker, media validation, watermark, cost and credit tests | Add 2D Video beta/available |
| Phase 4 — 2D Game | `GAME2-*`, game worker, browser preview and export | Add 2D Game beta |
| Phase 5 — 3D Game | `GAME3-*`, engine compatibility, performance and asset tests | Add 3D Game beta |
| Phase 6 — Blender / 3D Studio | `BLEND-*`, sandbox, render recovery, GPU cost and output checks | Add 3D/Blender beta |
| Phase 7 — AI generation marketplace | `GEN-*`, provider contract tests, moderation/licence/cost checks | Add verified generation providers |
| Phase 8 — MCP ecosystem | `MCP-*`, SSRF, authorization, tool approvals, audit and revoke | Enable approved MCP ecosystem |
| Phase 9 — Public launch and scale | Load/soak, restore, incident, payment, privacy, operations and full regression | Expand public access gradually |

---

## 19. Current execution checklist

This is the order to follow from an empty repository. Mark items only when implemented and tested.

### Milestone A — Foundation

- [ ] Confirm final frontend/API/database/queue/runtime choices from `Plan.md`.
- [ ] Create local, CI and staging environments.
- [ ] Add formatting, lint, type-check, unit-test and build pipeline.
- [ ] Implement auth, workspace and tenant isolation.
- [ ] Implement project and file metadata.
- [ ] Implement object storage adapter with per-project scope.
- [ ] Implement audit log and encrypted secret references.
- [ ] Implement jobs, idempotency, timeout, retry and cancellation.
- [ ] Implement credit ledger and usage caps before enabling paid provider jobs.
- [ ] Add monitoring, error tracking and admin kill switches.

### Milestone B — First usable Web Studio

- [ ] One AI text provider is connected and cost-bounded.
- [ ] Prompt → plan → project generation flow works.
- [ ] Generated website builds in a disposable worker.
- [ ] Preview and one revision work.
- [ ] Source export works.
- [ ] One deployment target works or remains visibly disabled until proven.
- [ ] Tenant, secret, sandbox, credit and rollback tests pass.
- [ ] Founder completes the full journey using a new test account.

### Milestone C — First limited launch

- [ ] Minimum launch gate in Section 2.3 passes.
- [ ] Invite a small group and explain beta limitations.
- [ ] Watch support reports, job failures, queue time and actual costs.
- [ ] Fix any P0/P1 immediately; prioritize recurring P2 issues.
- [ ] Add a regression test for every confirmed bug.
- [ ] Decide whether to widen access based on stability and capacity.

### Milestone D — Add studios one by one

- [ ] 2D Video passes its complete acceptance gate.
- [ ] 2D Game passes its complete acceptance gate.
- [ ] 3D Game passes its complete acceptance gate.
- [ ] Blender/3D Video passes its complete acceptance gate.
- [ ] Each new studio is first released to a limited cohort behind a feature flag.
- [ ] Existing user flows pass regression tests after each addition.

### Milestone E — Expand connector and MCP ecosystem

- [ ] Add connectors one at a time through the standard connector workflow.
- [ ] Mark only tested integrations as Verified.
- [ ] Add MCP only after the internal tool gateway is secure.
- [ ] Review every third-party/community MCP server before approval.
- [ ] Publish connector and MCP developer documentation after stable behavior is proven.

---

## 20. Final rules

1. **Ship a small complete product, not a large unfinished dashboard.**
2. **Launch early, but never skip privacy, security, financial correctness or recovery tests.**
3. **Keep unavailable studios visible as Coming soon, not falsely functional.**
4. **Test each connector independently; a provider in the catalogue is not an integration.**
5. **Test MCP through the same authorization gateway as every other tool.**
6. **Every bug fix gets a regression test.**
7. **Every costly job gets an estimate, cap, status and auditable credit settlement.**
8. **Every release has monitoring, known limitations and a rollback/disable path.**
9. **Use real user feedback to choose improvements; do not expand scope blindly.**
10. **Keep `Plan.md` for what we intend to build and `Test.md` for how we prove it works. Update both when scope or architecture changes.**

**End of Test.md**

---

## Execution addendum — 19 December 2026

### Current environment and tool checks

- [x] `GH-001` — Confirm the working branch is `prep/day0-2026-12-19`; verify `main` remains unchanged.
- [x] `GH-002` — Preserve the original website ZIP and record its blob/commit identity before extracting or moving files.
- [ ] `GH-003` — Verify Pages workflow YAML, permissions, artifact upload and deployment result.
- [ ] `GH-004` — Verify published URL returns the expected page and all static assets load.
- [ ] `AZ-001` — Verify GitHub OIDC read/validation workflow; do not create Azure resources during this check.
- [ ] `AZ-002` — Confirm deployment scope is restricted to `polyforge-rg`; do not touch other resource groups.
- [ ] `MDB-001` — Verify MongoDB organization/project access using read-only connector calls.
- [ ] `MDB-002` — Verify Atlas promotional credit in the billing UI; connector visibility of an organization/project is not proof of credit.
- [ ] `BS-001` — Confirm BrowserStack Automate Mobile entitlement and available parallel capacity in the account dashboard before relying on it.
- [ ] `BS-002` — Run one Android and one iOS browser/device smoke test when the deployed URL is available and entitlement permits.
- [ ] `BS-003` — Run accessibility scan on the public landing page; review false positives before reporting issues.
- [ ] `KAG-001` — Confirm prototype notebooks and outputs are reproducible; never treat Kaggle temporary storage as production storage.

### Landing page release gate

- [ ] `WEB-001` — Desktop viewport renders without horizontal overflow or clipped content.
- [ ] `WEB-002` — Android mobile viewport renders without horizontal overflow or clipped content.
- [ ] `WEB-003` — Navigation, anchor links and CTAs lead to real destinations.
- [ ] `WEB-004` — No fake AI generation, fake connector success, fake testimonials or unverified usage claims.
- [ ] `WEB-005` — All images, fonts, scripts and styles load; no broken asset paths.
- [ ] `WEB-006` — Browser console and network requests have no unresolved critical errors.
- [ ] `WEB-007` — Reduced-motion preference is respected and animations do not block interaction.
- [ ] `WEB-008` — GitHub Actions deployment succeeds and the live URL is independently checked.
- [ ] `WEB-009` — Existing prototype/localStorage authentication is clearly labelled demo-only or replaced with real server-side auth before production use.

### Test evidence rules

Use the existing test-run and bug-report templates above. Mark a test PASS only after execution and evidence capture. BrowserStack entitlement, MongoDB credit, Azure resources and production readiness must never be inferred from connector availability alone.



**Execution evidence — 19 December 2026**
- `GH-001` PASS: confirmed current prep ref and unchanged main head.
- `GH-002` PASS: original ZIP identity recorded as 46,070 bytes, blob SHA `af765a7083f1fdebc7af5af19cd22d3b01f436c8`; the same blob is present on main and prep. No archive modification or extraction has occurred.
- ZIP tree inspection is BLOCKED: the connected GitHub file reader rejects binary materialization, and the Library has no copy. Attach the original ZIP before marking extraction, Pages workflow, CI/deployment, or browser checks complete.


## Execution update — 19 December 2026

- `GH-001` PASS — working ref remains `prep/day0-2026-12-19`; `main` is still at `9115c2e0459c3a046b7b330949ff4e801fe81987`.
- `GH-002` PASS — original ZIP unchanged (46,070 bytes; blob SHA `af765a7083f1fdebc7af5af19cd22d3b01f436c8`).
- `GH-003` PARTIAL — Pages workflow was accepted and ran; archive extraction, local HTML references and Node syntax validation passed. `configure-pages` could not create the Pages site because GitHub returned `Resource not accessible by integration`. Artifact upload/deployment remain blocked until Pages is enabled in repository Settings.
- `GH-004` BLOCKED — no published URL yet.
- The original ZIP has no `assets/cartoon_girl.glb`. The missing model-viewer request was removed so the existing CSS fallback remains visible rather than generating a broken asset request. The 3D character preview is not restored.
- Playwright desktop/mobile smoke tests are defined in the workflow but have not run because deployment has not succeeded. BrowserStack entitlement also remains unverified, so no BrowserStack minutes were consumed.
- Root static files were committed at `a31ade4f145f17a3d9cf60c8a7010c76ac239ebd`; the source ZIP was not changed.


---

## Product scope and model-policy update — 19 December 2026

This section supersedes older first-release scope wording where it conflicts with the current five-mode 2D MVP and paid-only 3D policy.

### Five 2D mode acceptance gates

- [ ] MODE-2D-WEB-001 — Generate a real website from a prompt, build it in an isolated worker, preview it, revise it, and export source.
- [ ] MODE-2D-ANIM-001 — Generate a timeline/scene project, render a valid 2D animation preview and final output, and download it.
- [ ] MODE-2D-ADS-001 — Generate a valid static or animated 2D ad creative in the selected aspect ratio and export it.
- [ ] MODE-2D-GAME-001 — Generate a Phaser-based 2D game, run smoke tests, play it in browser preview, restart it, and export source/build.
- [ ] MODE-2D-DESIGN-001 — Generate/edit a 2D design asset (for example sprite, icon, character sheet, illustration or UI asset), validate its dimensions/format, and export it.

A mode is not Available until its own end-to-end test passes. Other modes may remain Preview/Coming soon while an early Web Studio beta is launched.

### Five-model registry and provider billing tests

- [ ] MODEL-001 — Registry contains exactly the initial five model IDs: gemini-3.8-flash, gemini-3.5-flash-lite, gpt-6-luna, claude-sonnet-5-5, and deepseek-flash.
- [ ] MODEL-002 — Gemini Free-tier requests respect live per-project/per-model quotas and handle 429/rate-limit responses without loops.
- [ ] MODEL-003 — User sees the Google Free-tier data-use notice and gives consent before user content is sent to the Gemini Free-tier API.
- [ ] MODEL-004 — OpenAI, Claude, and DeepSeek routes remain unavailable until provider credentials, billing balance, plan entitlement and job budget are configured.
- [ ] MODEL-005 — No paid provider fallback occurs silently when a Gemini quota is exhausted.
- [ ] MODEL-006 — Provider keys are server-side only; never returned to browser, model context, job logs or generated source.
- [ ] MODEL-007 — Usage logs record provider, exact model ID/version, input/output tokens, cost, project/job, plan, and any fallback/denial reason.
- [ ] MODEL-008 — Provider price snapshot is refreshed before activation; displayed customer credit price is based on actual provider and infrastructure costs.

### Paid 3D entitlement and quality-cost tests

- [ ] PLAN-3D-001 — Free users are denied all 3D capabilities by server-side authorization even when they modify frontend requests.
- [ ] PLAN-3D-002 — Pro/Studio 3D access works only for the enabled and tested capabilities in that plan.
- [ ] PLAN-3D-003 — Quality presets (Draft/Standard/High/Ultra) map to measured worker profiles; a preset is hidden until benchmarked.
- [ ] PLAN-3D-004 — Estimate is shown and credits are reserved before a paid render starts.
- [ ] PLAN-3D-005 — Actual provider tokens, CPU/GPU time, render duration, frames, resolution, storage and egress are reconciled after completion.
- [ ] PLAN-3D-006 — Hard budget stops or requests approval before over-budget work continues.
- [ ] PLAN-3D-007 — Unused reservations are released; failed/cancelled jobs do not create duplicate charges.
- [ ] PLAN-3D-008 — Free watermark and paid watermark entitlements are applied by the server/export pipeline.

### Pricing and launch qualification

- [ ] No numeric Free quota, Pro/Studio price, or 3D quality price is advertised until measured and approved.
- [ ] A provider's public free tier is not described as unlimited, guaranteed capacity, or Polyforge-owned infrastructure.
- [ ] Render/model costs, provider data policy, and third-party asset licences are disclosed before the relevant workflow is enabled.
- [ ] The five 2D modes are released incrementally; only modes with completed acceptance evidence receive an Available label.
