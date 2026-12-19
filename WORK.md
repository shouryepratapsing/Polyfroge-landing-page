# WORK.md — Polyforge execution ownership

**Version:** 1.0  
**Updated:** 19 December 2026  
**Status:** Active working agreement  
**Related:** [Plan.md](./Plan.md) · [Test.md](./Test.md)

## 1. Purpose

This file defines who owns each task, which tool is used, what it may change, and the evidence required before moving forward. The repository is the source of truth for code and project decisions.

## 2. Roles and responsibility

| Owner | Responsibility | Allowed actions | Must not do |
|---|---|---|---|
| Founder / user | Product decisions, priorities, account ownership, approvals, final acceptance | Choose scope; approve spending, deployments, data changes and releases; perform account-only verification when needed | Share passwords, OTPs, API keys or recovery codes in chat |
| ChatGPT — engineering coordinator | Break work into small tasks, inspect files, draft code/docs, use connected GitHub/Azure/MongoDB/BrowserStack tools, review diffs and report evidence | Read connected project data; create commits on the prep branch when requested; run documented tests; prepare deployment changes | Claim tests passed without evidence; spend credits, provision paid resources, mutate production data, merge to main or publish without approval |
| GitHub | Source control, pull-request review, CI and deployment workflow | Store source/docs; run GitHub Actions; preserve branch history and rollback points | Hold plaintext secrets in repository files |
| GitHub Actions | Repeatable CI, static checks, OIDC-based Azure validation/deployment | Run least-privilege workflows on approved branches | Use long-lived Azure client secrets; deploy unapproved changes |
| Azure | Preferred production backend/cloud platform | Later host approved APIs, functions, identity and object storage within approved resource scope | Create resources or incur costs without explicit approval |
| MongoDB Atlas | Candidate document database for project metadata/configuration where the schema fits | Read-only account/project verification now; later use a least-privilege app user after database decision | Assume the $50 credit is active; store large video/3D binaries as ordinary database documents; expose DB credentials |
| BrowserStack | Real browser/device testing, mobile browser automation, accessibility and test reporting | Test an available staging/public URL or uploaded app build; capture redacted evidence | Treat connection as proof of plan entitlement; run paid tests without checking allowance |
| Kaggle | GPU research and prototype experiments | Run bounded experiments and export reproducible artifacts | Use as always-on production hosting, queue worker or permanent user storage |
| Founder-operated Android / Termux | Local inspection and manual acceptance where needed | Upload source ZIP, inspect mobile UI, confirm visual behaviour | Commit secrets or modify unrelated projects |

## 3. Tool-to-work mapping

| Work area | Primary tool | Supporting tools | Output / evidence |
|---|---|---|---|
| Source of truth and code review | GitHub | GitHub Actions | Commit SHA, diff, PR/check status |
| Static landing page | GitHub Pages (candidate; verify first) | GitHub Actions, BrowserStack | Live URL, deployment run, smoke-test report |
| Backend/API | Azure (preferred; not provisioned yet) | GitHub OIDC, Azure Functions/App Service after approval | Architecture decision, deployment validation, health checks |
| Identity | Microsoft Entra External ID (candidate) | Azure, app integration tests | Signup/login and tenant-isolation evidence |
| Database | Decision pending: PostgreSQL for relational ledger/workflows; MongoDB Atlas only where document model fits | Atlas connector, Azure database options | Schema decision, migration tests, backup/restore proof |
| User-generated files | Azure Blob Storage (preferred candidate) | Signed URLs, lifecycle rules, malware/file validation | Upload/download, access-control and retention tests |
| Browser/device QA | BrowserStack | Playwright/Selenium/Cypress as selected | Android/iOS/browser session links, screenshots, logs |
| Accessibility | BrowserStack Accessibility | WCAG checklist, manual keyboard/screen-reader review | Scan report and reviewed issue list |
| GPU/model experiments | Kaggle | Hugging Face/model repositories | Notebook, pinned model/version, reproducible output |
| Documentation | Markdown in GitHub + ChatGPT Library | Pull requests | Updated WORK.md, Plan.md and Test.md |

## 4. Execution sequence and ownership

### Milestone 0 — Repository safety and audit
- [x] Founder + ChatGPT: verify repository identity, default branch and prep branch.
- [x] Founder + ChatGPT: create and verify `backup/pre-deploy-2026-12-19` branch snapshot.
- [x] ChatGPT: record existing site audit and known prototype limitations.
- [x] ChatGPT: inspect the existing website ZIP file tree before extraction.
- [x] GitHub Actions inspected and safely extracted the original ZIP; a separate upload was not required.

**Gate:** no files are moved until the ZIP contents and destination paths are known.

**Execution evidence — 19 December 2026:** The working branch was verified as `prep/day0-2026-12-19`; `main` remains at `9115c2e0459c3a046b7b330949ff4e801fe81987`. The original `Polyforge-website (2).zip` remains unchanged on both branches (46,070 bytes; blob SHA `af765a7083f1fdebc7af5af19cd22d3b01f436c8`). The connected GitHub reader cannot materialize the binary ZIP, and no copy was found in the Library. ZIP tree inspection and extraction are blocked until the Founder attaches the ZIP.

### Milestone 1 — Static website baseline
- [x] ChatGPT: extract/copy only verified website files to repository root on `prep/day0-2026-12-19`.
- [x] ChatGPT: retain the original ZIP in the repository.
- [x] ChatGPT: add GitHub Pages workflow with least-privilege permissions.
- [ ] GitHub Actions: run workflow and publish only the prep branch preview/site.
- [ ] ChatGPT + BrowserStack: verify desktop and Android/iOS browser rendering where plan access allows.
- [ ] Founder: accept visual and functional result.

**Gate:** successful build, deployment URL, working assets, no critical console/network errors, responsive checks pass. Do not merge to `main` without approval.

### Milestone 2 — Production identity and backend foundation
- [ ] Founder + ChatGPT: approve backend framework and identity architecture.
- [ ] ChatGPT: draft Azure resource plan and monthly cost estimate before provisioning.
- [ ] Founder: explicitly approve any Azure resource creation and expected cost.
- [ ] ChatGPT: implement auth, workspace/project APIs, database migrations and audit trail.
- [ ] ChatGPT: add storage adapter and signed upload/download flow.
- [ ] GitHub Actions: validate and deploy only after approval.
- [ ] BrowserStack: test real login and project flows on supported devices.

**Gate:** authentication, authorization, tenant isolation, backup/restore and health checks pass.

### Milestone 3 — First real Web Studio vertical slice
- [ ] Founder: approve first supported prompt-to-website scope and output format.
- [ ] ChatGPT: implement one safe generation path with deterministic build/test/preview.
- [ ] GitHub: persist generated source through an approved GitHub App flow.
- [ ] Azure: run isolated build/preview jobs only after worker design and cost approval.
- [ ] BrowserStack: verify generated preview on desktop and mobile.
- [ ] Founder: accept output quality and workflow.

**Gate:** prompt → source → build → preview → edit → export works end-to-end; no fake generation UI.

### Milestone 4 — Add studios incrementally
Implement 2D video, 2D games, 3D games, Blender/3D rendering and external generation providers only as separate gated milestones. Each requires its own cost model, worker isolation, licence review, tests and approval.

## 5. Working rules

1. Work on `prep/day0-2026-12-19`; keep `main` untouched until an explicit merge decision.
2. One bounded change and one verification step at a time.
3. Never use `git add -A`; stage only named files.
4. Do not modify Ads+, A1 AI or Neon AI while working on Polyforge.
5. Railway and Render are excluded from the current stack.
6. Do not create Azure resources, enable paid plans, top up wallets or spend credits without explicit approval.
7. MongoDB Atlas $50 promotional credit and BrowserStack one-year entitlement are unverified until their billing/plan pages or authoritative usage endpoints confirm them.
8. Never put credentials, tokens, connection strings or personal data in GitHub, docs, screenshots or logs.
9. Use least-privilege scopes, separate staging from production, and prefer read-only checks until write access is necessary.
10. No production database mutation, public release, destructive operation or merge to `main` without explicit approval.
11. A connector being connected does not mean its feature is integrated into Polyforge.
12. A page opening does not prove a feature works. Record actual test evidence in `Test.md`.

## 6. Current verified status (19 December 2026)

- Repository: `shouryepratapsing/Polyfroge-landing-page` — public.
- Default branch: `main`; working branch: `prep/day0-2026-12-19`.
- Rollback branch: `backup/pre-deploy-2026-12-19`, pointing to the verified prep snapshot.
- Prep branch contains Day 0 audit/runbook/product rules/technical foundation and Azure OIDC validation workflow.
- Azure OIDC validation workflow succeeded; no Azure application resources have been created.
- Resource group `polyforge-rg` exists in the Azure for Students subscription; existing unrelated resource groups must not be touched.
- MongoDB connector can read one organization and one project; exact Atlas promotional credit balance is not available through the connected tool.
- BrowserStack connector exposes browser/device automation and accessibility/test-management capabilities; account-specific Mobile Automate allowance still needs confirmation.
- Existing landing-page ZIP, prototype localStorage authentication, empty Supabase config and UI-only connector controls remain subject to the Day 0 audit. The website is not production-ready.

## 7. Definition of done

A task is done only when:
- the requested files/code are committed to the correct branch;
- the diff contains only intended changes;
- the relevant tests have actually run;
- evidence and limitations are recorded;
- rollback is understood;
- any required founder approval has been obtained.



## Execution update — 19 December 2026

- Original archive tree inspected by the GitHub Actions runner. The ZIP contains the static `index.html`, `app.html`, `login.html`, `signup.html`, CSS, JavaScript and logos under `polyforge/`.
- Root website files were extracted and committed on `prep/day0-2026-12-19` at commit `a31ade4f145f17a3d9cf60c8a7010c76ac239ebd`. The original ZIP remains untouched.
- The original repository ZIP does not include `assets/cartoon_girl.glb`. The workflow removes the broken model-viewer request and keeps the existing CSS fallback; the GLB hero is therefore not yet restored.
- `.github/workflows/pages-preview.yml` is committed. Archive extraction, local HTML reference checks and Node JavaScript syntax checks passed.
- GitHub Pages creation was rejected by the GitHub Actions integration with `Resource not accessible by integration`. The repository owner must enable Pages under **Settings → Pages → Build and deployment → Source → GitHub Actions**. Artifact upload, deployment and browser smoke tests remain pending.
- No Azure resources were created; `main` remains untouched.


## Product direction update — 19 December 2026

The founder's current product decision is recorded here and supersedes conflicting older scope notes:

- The initial product has five 2D modes: Website, Animation, Ads, Game, and Model/Design.
- Free plan is 2D-only. 3D capabilities are reserved for paid Pro/Studio tiers and are priced by measured quality/compute usage.
- Initial model registry: Gemini 3.8 Flash and Gemini 3.5 Flash-Lite (Google API Free-tier quota); GPT-6 Luna, Claude Sonnet 5.5, and DeepSeek Flash (paid provider APIs, enabled only after funding, secrets, plan budget and metering are configured).
- Do not claim OpenAI, Claude or DeepSeek API use is free. Do not silently route Free users to a paid provider.
- The latest optional website ZIP is intentionally not being used for this milestone because it adds only one model asset. Keep the current website source and existing repository archive unchanged; do not upload or replace from that ZIP unless the founder changes this decision.
- The five LLMs are orchestration/code-generation models, not substitutes for website build workers, animation/ad renderers, the Phaser game runtime, the 2D asset pipeline, or paid Blender/3D workers.
- Update Plan.md, docs/PRODUCT_RULES.md, policy/free-tier-policy.json, and Test.md together whenever this direction changes.
