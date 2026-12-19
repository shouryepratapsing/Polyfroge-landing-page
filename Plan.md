# Universal AI Creation Studio — Product & Engineering Plan

**Document:** `Plan.md`  
**Version:** 0.2 — 19 December 2026  
**Status:** Product direction confirmed; engineering architecture and release gates remain subject to tests  
**Product vision:** One workspace where a user can describe a creation, have Polyforge generate the source/project, preview it, revise it, export it, and later publish it.

> **Scope decision:** This version supersedes the earlier first-release studio list and roadmap order. The current MVP is five 2D creation modes. 3D creation is reserved for paid plans. The latest optional website ZIP is intentionally out of scope for this milestone; keep the current repository website source and do not replace it just to add the one new model asset.

## 1. Confirmed product definition

Polyforge has one workspace and five 2D creation modes in its initial release:

1. **2D Website Studio** — generate responsive websites and basic web apps; preview, revise, export source, and later deploy.
2. **2D Animation Studio** — create 2D motion graphics and short animated videos using a scene/timeline project, then render and export.
3. **2D Ads Studio** — create product and social-media ad creatives in 2D formats, including static and animated placements.
4. **2D Game Studio** — create playable 2D games with scenes, sprites, controls, levels, browser preview, and source export.
5. **2D Model / Design Studio** — create 2D visual assets such as sprites, character sheets, icons, illustrations, logos, UI elements, and other design assets; export supported image/vector formats.

The 2D Model / Design Studio is an asset-design workflow, not a 3D mesh generator. The word “model” must not be used to imply 3D modelling is available in the Free plan.

### Common workflow

`Describe → AI plan → select mode/model → estimate usage → generate source/assets → validate → preview → edit → render/export`

- The final product must be a real project or finished output, not just a text plan or mock “success” message.
- Use manual editing together with AI generation; do not lock users into a single model provider.
- Keep projects portable and exportable.
- Show estimated credits and any provider/compute charges before a job starts.
- Only advertise an integration as available after the end-to-end workflow passes its release gate.

## 2. Plans, models, and entitlement rules

### 2.1 Free plan — 2D only

Free users can access all five 2D modes, subject to configurable usage caps:

- 2D Website
- 2D Animation
- 2D Ads
- 2D Game
- 2D Model / Design

Free-plan rules:

- Free exports carry the Polyforge watermark where applicable.
- Use limited project/job quotas, throttling, storage caps, and queue priority. Numeric limits remain unset until measured cost and capacity tests pass.
- The only provider-funded model access assumed to be free at launch is the Google Gemini API free-tier allowance for the two Gemini models listed below. Free quotas are subject to Google's per-project/per-model limits and can change.
- Google documents that Free-tier Gemini API content may be used to improve its products. The product must disclose this before sending user content; never send secrets or confidential material through this free-tier route without clear user consent.
- Do not enable paid model calls for unlimited Free users. OpenAI, Claude, and DeepSeek calls require a funded Polyforge provider account, an explicit plan allowance, or user-provided credentials/BYOK.
- If a provider quota is exhausted, queue/reject the job with a clear message or offer a permitted paid/BYOK route. Do not silently switch to a paid provider.

### 2.2 Initial five-model catalogue

The initial catalogue contains exactly five text/reasoning models across four providers. These models plan tasks, generate/edit code or structured instructions, and call approved internal tools. They are **not** themselves the website host, game engine, video renderer, or Blender renderer.

| Provider | Model / API ID | Planned role | Free-plan treatment |
|---|---|---|---|
| Google Gemini | `gemini-3.8-flash` | Primary 2D creation planner and coding/agent model | Free API tier, subject to live quota |
| Google Gemini | `gemini-3.5-flash-lite` | Lightweight prompts, classification, quick edits, high-volume simple tasks | Free API tier, subject to live quota |
| OpenAI | `gpt-6-luna` | Alternative code generation, structured output, and review | Paid API; disabled until provider billing/key and plan budget are configured |
| Anthropic Claude | `claude-sonnet-5-5` | Higher-quality planning, code review, and complex multi-step tasks | Paid API; disabled until provider billing/key and plan budget are configured |
| DeepSeek | `deepseek-flash` (currently served by DeepSeek V4.1 Flash) | Cost-conscious coding and structured generation | Paid API balance; disabled until provider balance/key and plan budget are configured |

**Provider pricing snapshot — 19 December 2026 (USD per 1 million tokens):**

| Model | Input | Output | Notes |
|---|---:|---:|---|
| Gemini 3.8 Flash | Free within Google's Free-tier quota | Free within Google's Free-tier quota | Free-tier limits are per project/model; Google may use Free-tier content to improve products |
| Gemini 3.5 Flash-Lite | Free within Google's Free-tier quota | Free within Google's Free-tier quota | Free-tier limits are per project/model; Google may use Free-tier content to improve products |
| GPT-6 Luna | $0.10 | $0.50 | OpenAI standard API pricing snapshot; verify before release |
| Claude Sonnet 5.5 | $2.00 | $10.00 | Anthropic API pricing snapshot; verify before release |
| DeepSeek Flash | $0.15 off-peak / $0.30 peak | $0.60 off-peak / $1.20 peak | Peak schedule and pricing may change; check provider billing page |

Pricing is a dated planning reference, not a customer price promise. Refresh provider pricing before activation; account tier, caching, batch processing, additional tools, taxes, currency conversion, and provider changes can alter the effective cost. Do not claim OpenAI, Claude, or DeepSeek API usage is free.

**Model routing rules:**

- Default Free routing: Gemini 3.5 Flash-Lite for simple/classification tasks; Gemini 3.8 Flash for larger planning and code-generation tasks.
- Paid model options only appear as selectable/available after an administrator configures the provider secret, billing balance, plan allowance, and budget cap.
- Never expose provider keys in frontend code, browser storage, prompts, logs, or generated projects.
- No silent paid fallback. A fallback must be enabled by policy, cost-estimated, and recorded in the usage ledger.
- Model choice must be separate from the studio mode. The same approved model may help plan more than one mode, while the mode's build/render worker performs the actual output generation.
- Disable Google Search/Maps grounding on the Free route unless the applicable provider plan and per-request charges are explicitly approved.

### 2.3 Paid plans — 3D access and quality-based pricing

3D creation is not part of the Free plan. Paid plans may unlock 3D capabilities after their workers, licensing, and cost controls pass the relevant tests.

- **Pro:** paid access to eligible 3D workflows and the configured paid model catalogue, with standard/controlled quality limits.
- **Studio:** higher 3D/render allowances, advanced quality options, and Blender workflows after compute capacity and pricing are proven.
- Exact plan prices, included credits, and numerical quotas are intentionally **not set yet**.

3D job price must depend on measured quality and resource use, not an invented flat amount. Define quality presets such as **Draft, Standard, High, and Ultra** only when each preset has a tested profile. Estimate and meter at least:

- AI input/output tokens and any image/3D provider charges.
- CPU/GPU worker time and render duration.
- Resolution, frame count, frame rate, scene complexity, and output format.
- Storage, asset transfer, and bandwidth/egress.
- Retry/resume work and any external licensed assets.

Before every paid job: show the quality preset and estimated credit range, reserve the estimate, enforce a hard job budget, settle against measured usage, and release/refund unused reservation. If a job exceeds its approved budget, stop or request approval rather than silently charging more.

### 2.4 What the five modes actually use

| Mode | Core implementation path |
|---|---|
| 2D Website | AI-generated source + isolated build/test worker + preview + source export |
| 2D Animation | Timeline/scene JSON + templates/assets + Remotion/FFmpeg render worker |
| 2D Ads | Ad templates, SVG/HTML/CSS composition, approved images/assets, optional short Remotion/FFmpeg render |
| 2D Game | Phaser-first browser game templates + sandboxed build/test + playable preview |
| 2D Model / Design | SVG/Canvas/vector and raster asset pipeline; external image generation only when a provider and licence are approved |

The model APIs do not replace the execution engines. Generated code must be built in an isolated worker; animation/ad outputs must be rendered; games must be run/tested; assets must be validated and carry licence metadata.

### 2.5 Product non-goals for the first release

- Do not integrate every provider in the catalogue.
- Do not advertise 3D generation, Blender rendering, or paid models as ready before their release gates pass.
- Do not offer unlimited Free GPU/rendering or uncontrolled paid-provider calls.
- Do not run arbitrary user code in the API process.
- Do not promise fully featured Unity/Unreal editor experiences in the browser on day one.
- Do not invent prices, model availability, usage quotas, or commercial rights.

## 3. Recommended architecture

### 3.1 Start with a modular monolith

Use a modular monolith for the first version. Keep clear module boundaries so expensive workers can be separated into services later. This reduces early operations complexity while keeping the design scalable.

**Proposed application stack**

| Layer | First choice | Alternatives / notes |
|---|---|---|
| Web frontend | Next.js + TypeScript + React | Vite/React is also possible; select one and standardize |
| UI system | Tailwind CSS + shadcn/ui | Keep accessible keyboard-friendly controls |
| Main API | Node.js + TypeScript + NestJS (or Fastify) | Choose one framework before coding; do not mix without reason |
| Platform database | PostgreSQL | Neon or Supabase are candidate managed providers |
| Cache / queue | Redis-compatible queue or managed queue | Validate BullMQ compatibility and provider limits; Cloudflare Queues is another option |
| Object storage | Cloudflare R2 | S3-compatible storage adapter keeps portability |
| Edge / DNS / WAF | Cloudflare | Workers for lightweight APIs and edge tasks, not long GPU renders |
| Source control | GitHub App | GitLab and Bitbucket later |
| Web deployment | Cloudflare Pages/Workers or Vercel | User chooses supported target |
| 2D video render | FFmpeg + Remotion | Shotstack/Creatomate as optional hosted providers |
| 3D render | Blender background workers | Dedicated CPU/GPU worker images; autoscale cautiously |
| 2D/3D game MVP | Phaser / Three.js / Godot | Use browser engines first; native exports later |
| AI routing | Internal provider adapter layer | OpenRouter/fal.ai/Replicate can be optional aggregators, not hard dependencies |
| Payments | Razorpay for India-first launch | Verify account eligibility, settlement, taxes, and product terms |
| Observability | Sentry + OpenTelemetry + structured logs | Add Prometheus/Grafana or hosted equivalent as workload grows |

**Recommended starting combination:** Next.js + TypeScript API + PostgreSQL (Neon or Supabase) + R2 + GitHub App + FFmpeg/Remotion + Phaser/Three.js + Blender worker prototype + Razorpay. Do not use every option simultaneously.

### 3.2 High-level system diagram

```mermaid
flowchart TD
    U[User] --> UI[Web App / Workspace]
    UI --> API[Platform API]
    API --> AUTH[Auth and Permissions]
    API --> DB[(Platform PostgreSQL)]
    API --> REG[Connector Registry]
    REG --> VAULT[Encrypted Secrets Vault]
    API --> ORCH[AI Orchestrator]
    ORCH --> LLM[Model Router / AI Providers]
    ORCH --> TOOLS[Internal Tool Gateway]
    TOOLS --> MCP[MCP Client and MCP Servers]
    TOOLS --> CONN[Connector Adapters]
    API --> JOBS[Job Queue]
    JOBS --> WEB[Web Build Worker]
    JOBS --> VIDEO[2D Video Worker: FFmpeg / Remotion]
    JOBS --> GAME[Game Build Worker: Phaser / Godot]
    JOBS --> THREE[3D Worker: Blender / GPU]
    WEB --> STORE[(R2 / S3 Object Storage)]
    VIDEO --> STORE
    GAME --> STORE
    THREE --> STORE
    STORE --> PREVIEW[Preview / Export / Publish]
    PREVIEW --> DEPLOY[Hosting Provider]
    API --> BILL[Credits / Billing / Usage Ledger]
```

### 3.3 Separate the platform backend from generated app backends

There are two distinct data layers:

1. **Platform database:** accounts, workspaces, projects, connector metadata, encrypted-secret references, jobs, usage, credits, audit events, billing, and permissions. Only our platform services can administer it.
2. **Generated-project database:** the optional database a user chooses for their generated website/app/game. It must be isolated from the platform database and must not share platform credentials.

For generated-project data, offer Neon, Supabase, Firebase, MongoDB, Cloudflare D1, and BYOD connections over time. The first MVP may use one managed PostgreSQL path and a BYOD PostgreSQL connection; add more only after isolation and provisioning are tested.

### 3.4 Worker architecture

Do not render videos or 3D animations inside a normal API request. Use background jobs.

- **API service:** authenticates, validates, creates jobs, checks permissions, reports status.
- **Web build worker:** builds generated web applications in a disposable sandbox/container.
- **Video worker:** runs FFmpeg/Remotion; creates preview and final MP4.
- **Game worker:** runs tests, web exports, and headless engine builds.
- **Blender worker:** runs Blender in background mode; accepts a project file and render profile; uploads frames/video to object storage.
- **AI task worker:** calls model APIs, handles async prediction IDs, polls or receives webhooks, normalizes outputs.

Every worker must have resource limits, timeouts, job cancellation, retry policy, temporary-directory cleanup, and per-user concurrency quotas.

---

## 4. Connector marketplace architecture

### 4.1 Connector types

Not every connector works the same way. The marketplace must label the integration method accurately.

| Type | Meaning | Example |
|---|---|---|
| OAuth 2.0 / OAuth App | User authorizes the service | GitHub, Google, Slack |
| API key / token | User supplies a scoped token | AI APIs, some hosting APIs |
| Database URL | User provides endpoint and credentials | PostgreSQL, MySQL, MongoDB |
| S3-compatible | Endpoint, bucket, access key and secret | R2, S3, MinIO |
| REST / GraphQL | API adapter and token/credential | Hosted platform APIs |
| Webhook | Provider calls our endpoint | GitHub, payment providers, model jobs |
| SDK / CLI | Worker installs and runs a supported tool | Blender, Godot, Unity tooling |
| Local runtime | Tool runs in a user-controlled or managed environment | Blender, Godot, FFmpeg |
| MCP server | Agent discovers tools/resources/prompts from a server | Official or community MCP server |
| Asset source | Search/download assets subject to licence | Poly Haven, Sketchfab, Fab |
| Framework/template | Build dependency, not an account connection | React, Next.js, Phaser |

### 4.2 Connector status labels

Every marketplace listing must use one of these statuses:

- `Verified` — integration implemented, tested against the provider, and monitored.
- `Beta` — implemented but limited testing or feature coverage.
- `Community` — third-party MCP/server/adapter; not maintained by us.
- `Runtime` — local/cloud tool, SDK, CLI, or engine rather than an account API.
- `Catalog only` — listed as a candidate, not yet integrated.
- `Unavailable` — provider API/region/terms do not currently support our use case.

Never display a “Connect” button for a catalog-only provider. Show “Coming later” or “Request integration”.

### 4.3 Marketplace categories and provider catalogue

The following list is the planning catalogue. It is intentionally broad. A provider may appear in more than one category, but should have one canonical connector record with multiple capabilities.

#### A. Source code, repositories, and CI/CD

- GitHub / GitHub Apps / GitHub Actions
- GitLab / GitLab CI/CD
- Bitbucket
- Gitea
- Codeberg
- Jenkins
- CircleCI
- Buildkite

**Initial priority:** GitHub App, repository selection, clone/import, branch creation, commit, pull request, webhook status, and deployment status. Request only minimum repository permissions. GitHub App permissions and webhooks must be configured deliberately.

#### B. Cloudflare platform

- Cloudflare Workers
- Cloudflare Pages
- Cloudflare R2
- Cloudflare D1
- Cloudflare KV
- Cloudflare Durable Objects
- Cloudflare Queues
- Cloudflare AI Gateway
- Cloudflare DNS
- Cloudflare Access
- Cloudflare Stream
- Cloudflare Images

Use Workers for edge/API operations, Pages for supported static/web frontends, R2 for assets, D1 for lightweight SQLite use cases, Queues for event processing, Durable Objects for coordination/stateful realtime features, and Stream/Images for media delivery. Long-running Blender/GPU renders belong in dedicated worker infrastructure.

#### C. Hosting, cloud, and infrastructure

- Vercel
- Netlify
- Render
- Railway
- Fly.io
- AWS
- Google Cloud
- Microsoft Azure
- DigitalOcean
- Hetzner
- Vultr
- OVHcloud
- RunPod
- Modal
- Vast.ai
- Lambda GPU Cloud
- CoreWeave

Use hosting adapters with explicit deployment capabilities. A provider being listed does not mean every framework, GPU type, region, or deployment mode is supported.

#### D. Relational databases

**PostgreSQL:** Neon, Supabase, AWS RDS/Aurora, Google Cloud SQL, Azure Database for PostgreSQL, Railway, Render, CockroachDB, Aiven.

**MySQL:** PlanetScale, AWS Aurora MySQL, Google Cloud SQL, Aiven, DigitalOcean Managed MySQL.

**SQLite / serverless SQL:** Cloudflare D1, Turso/libSQL, SQLite.

**NoSQL:** MongoDB Atlas, Firebase Firestore, Amazon DynamoDB.

**Cache / key-value:** Upstash Redis, Redis Cloud, Valkey.

**Vector database:** Pinecone, Qdrant, Weaviate, Milvus, Chroma, pgvector.

**Initial priority:** PostgreSQL connection testing and migrations; Neon and Supabase as managed choices; BYOD PostgreSQL only after safe credential storage and network protections exist.

#### E. Object storage and media storage

- Cloudflare R2
- Amazon S3
- Google Cloud Storage
- Azure Blob Storage
- Backblaze B2
- Wasabi
- MinIO
- Supabase Storage
- Firebase Storage
- Cloudinary
- Mux (video-focused workflows)

Use a common object-storage interface where possible. Keep project files, source files, intermediate renders, final exports, thumbnails, and logs in separate object prefixes/buckets with lifecycle policies.

#### F. AI language models and routing

- OpenAI
- Anthropic / Claude
- Google Gemini
- xAI / Grok
- Mistral AI
- DeepSeek
- Cohere
- Meta Llama (through supported hosting providers)
- Qwen (through supported hosting providers)
- Groq
- Cerebras
- Together AI
- Fireworks AI
- OpenRouter
- Hugging Face
- Replicate
- fal.ai

Build one internal model interface for text, structured output, tool calls, streaming, and usage. Providers differ in capabilities; do not assume every model supports every feature. Keep model names/versions in configuration, not hard-coded throughout the app.

#### G. Image generation and editing

- OpenAI image APIs
- Google Imagen
- Stability AI
- FLUX / Black Forest Labs
- Recraft
- Ideogram
- Leonardo AI
- fal.ai
- Replicate
- Hugging Face-hosted models

Capabilities to normalize: text-to-image, image-to-image, inpainting, outpainting, background removal, upscaling, aspect ratio, seed, moderation, and output file metadata.

#### H. 3D model generation

- Meshy
- Tripo AI
- Rodin / Hyper3D
- fal.ai-hosted models
- Replicate-hosted models
- Hugging Face-hosted models

Capabilities: text/image-to-3D, mesh generation, textures/materials, retopology, rigging, animation, and export formats. Verify the exact endpoints and commercial rights of each model/provider before integration.

#### I. Video generation models

- Google Veo
- Runway
- Kling
- Luma Dream Machine
- Seedance
- Wan
- Pika
- fal.ai-hosted video models
- Replicate-hosted video models
- Hugging Face-hosted video models

Provider API access, availability, quotas, and input/output limits vary. Mark each connector as verified only after official API access has been confirmed. Use asynchronous job IDs/webhooks for long-running generation.

#### J. Blender, 3D, and rendering engines

- Blender
- Blender Python API (`bpy`)
- Blender Cycles
- Blender Eevee
- Blender Flamenco
- Unreal Engine
- Unity
- Godot
- OpenUSD
- Open3D
- MeshLab
- Instant Meshes
- Assimp
- OpenCascade

**First 3D runtime:** Blender in background mode, driven by controlled Python scripts. Store `.blend` source projects separately from rendered frames and final videos. Start with still image render, then short animation, then distributed rendering.

#### K. Game engines and game frameworks

- Godot
- Unity
- Unreal Engine
- Three.js
- Babylon.js
- PlayCanvas
- Phaser
- PixiJS
- Defold
- Bevy
- Cocos Creator
- A-Frame

**Game backend / multiplayer services:** Nakama, Photon, Unity Gaming Services, PlayFab, Colyseus, Firebase, Supabase.

Start with browser-based engines (Phaser/Three.js) and Godot headless export. Unity/Unreal integration needs separate build workers, licensing review, platform build tooling, and more compute budget.

#### L. 2D video editing and rendering

- FFmpeg
- Remotion
- Shotstack
- Creatomate
- JSON2Video
- Cloudinary
- Mux
- GStreamer

**First implementation:** Remotion templates and FFmpeg worker. Use a normalized timeline/project JSON so templates can be rendered without locking the user to one vendor.

#### M. Audio, voice, transcription, and music tooling

- ElevenLabs
- OpenAI audio APIs
- Google Cloud Text-to-Speech
- Cartesia
- Deepgram
- AssemblyAI
- Whisper implementations
- PlayHT
- Amazon Polly
- Freesound (asset source; licence checks required)

Audio generation and transcription must be separate capabilities. Store voice consent and usage metadata where relevant. Do not imply a voice clone is authorized without the required consent.

#### N. 3D assets, textures, and design sources

- Poly Haven
- Sketchfab
- Fab
- Kenney
- OpenGameArt
- ambientCG
- Freesound
- Figma
- Penpot
- Krita
- GIMP
- Inkscape

These are not all API connectors. Some are asset sources or local design tools. Store source URL, creator, licence, attribution rules, and download timestamp for every external asset.

#### O. Authentication and identity

- Clerk
- Supabase Auth
- Firebase Authentication
- Auth0
- Better Auth
- WorkOS
- AWS Cognito
- Keycloak
- Authentik

Keep platform login separate from user-project login providers. Never allow generated apps to inherit platform admin credentials.

#### P. Payment, subscriptions, and tax/billing tools

- Razorpay
- Cashfree
- PayU
- PhonePe Payment Gateway
- Stripe
- Paddle
- Lemon Squeezy
- PayPal

Check country eligibility, business verification, settlement currency, recurring-payment rules, refunds, webhook signatures, taxes, and provider terms before enabling a gateway. India-first candidate: Razorpay, subject to account and product approval.

#### Q. Email, SMS, WhatsApp, and notifications

- Resend
- SendGrid
- Postmark
- Mailgun
- Amazon SES
- MSG91
- Twilio
- Gupshup
- WhatsApp Cloud API
- Firebase Cloud Messaging
- OneSignal

Use only for user-approved notifications. Provide unsubscribe/preferences and delivery logs. Do not send promotional messages without required consent.

#### R. Analytics, monitoring, and security

- PostHog
- Sentry
- Datadog
- Grafana
- Prometheus
- OpenTelemetry
- Better Stack
- New Relic
- Axiom
- Cloudflare security services

Start with structured logs, Sentry, and OpenTelemetry-compatible tracing. Avoid collecting source code, prompts, private files, API keys, or personal data in telemetry unless strictly necessary and disclosed.

#### S. Productivity, automation, and collaboration

- Notion
- Slack
- Discord
- Google Drive
- Google Sheets
- Airtable
- Linear
- Jira
- Trello
- Asana
- Figma
- Zapier
- Make
- n8n
- Pipedream

Add only when a real workflow needs them. External automation connectors must use scoped permissions and user confirmation for writes.

#### T. Frameworks, runtimes, and developer tools (not account connectors)

**Frontend:** React, Next.js, Vue, Nuxt, Svelte, SvelteKit, Angular, Astro.  
**Backend:** Node.js, Express, NestJS, Fastify, Django, FastAPI, Laravel.  
**UI/CSS:** Tailwind CSS, Bootstrap, shadcn/ui, Material UI.  
**ORMs:** Prisma, Drizzle, Sequelize, TypeORM.  
**CMS:** WordPress, Strapi, Directus, Payload, Sanity, Contentful.  
**Search:** Algolia, Meilisearch, Typesense, Elasticsearch.  
**API styles:** REST, GraphQL, tRPC.  
**Testing/browser automation:** Playwright, Puppeteer.

These belong in build templates/runtime support, not necessarily in the “Connect Account” screen.

---

## 5. Standard connector development workflow

Every connector must follow the same engineering process.

### Step 1 — Research and approval

For each provider, record:

- Official documentation URL and API version.
- Supported operations and unsupported operations.
- Authentication type and required scopes.
- Rate limits, pricing, free allowance, and billing model.
- Webhook support, retries, idempotency, and async behavior.
- Data residency/region availability and retention policy.
- Terms of service, commercial use, generated-output rights, and attribution requirements.
- Security review and owner responsible for maintenance.

### Step 2 — Connector manifest

Use a versioned manifest. Example:

```json
{
  "id": "cloudflare-r2",
  "name": "Cloudflare R2",
  "category": "storage",
  "status": "catalog_only",
  "integrationType": ["api_token", "s3_compatible"],
  "capabilities": ["object.upload", "object.download", "object.delete", "bucket.list"],
  "secretFields": ["accountId", "accessKeyId", "secretAccessKey", "bucketName", "endpoint"],
  "scopes": ["minimum-required-scope"],
  "docsUrl": "https://developers.cloudflare.com/r2/",
  "supportsWebhooks": false,
  "supportsMcp": false,
  "commercialReviewRequired": true
}
```

Do not copy this example's placeholder scopes into a real provider configuration. Read the provider's current documentation and choose the minimum required permissions.

### Step 3 — Adapter interface

Create a provider-neutral adapter interface such as:

```ts
interface ConnectorAdapter {
  testConnection(input: unknown): Promise<ConnectionTestResult>;
  getCapabilities(): ConnectorCapability[];
  execute(action: string, input: unknown, context: ConnectorContext): Promise<ConnectorResult>;
  revoke?(context: ConnectorContext): Promise<void>;
}
```

Each adapter must validate input with a schema (for example Zod), normalize errors, enforce timeouts, log a redacted audit event, and attach a provider request ID where available.

### Step 4 — Connection flow

1. User opens connector detail page.
2. UI explains what access is requested and why.
3. User chooses OAuth, API token, database URL, S3 credentials, or self-hosted mode.
4. Backend validates OAuth state/PKCE or validates the credential format.
5. Backend tests the connection using minimum permissions.
6. Secrets are encrypted and stored in a dedicated secret store; the main database stores only a secret reference and metadata.
7. User selects which workspace/projects may use the connection.
8. AI tools receive a short-lived capability handle, never the raw secret.
9. User can inspect, rotate, limit, or revoke the connection.

### Step 5 — Testing and release

- Unit tests with mocked provider responses.
- Integration tests against a sandbox/test account.
- Scope/permission tests.
- Rate-limit and timeout tests.
- Webhook signature and replay tests.
- Secret-redaction tests.
- Contract tests for provider API changes.
- A kill switch to disable a broken connector without deploying the entire platform.

---

## 6. MCP (Model Context Protocol) plan

### 6.1 What MCP does in this product

MCP is a standard protocol for connecting AI applications to tools and context. It is not a replacement for the connector registry, database, or security model.

Our platform should have both roles:

1. **MCP client/host:** our AI orchestrator connects to approved external MCP servers so agents can use external tools and context.
2. **MCP server:** our platform exposes selected project capabilities to compatible external AI clients (only when a user explicitly enables it).

The connector adapter layer remains the source of truth. An MCP server is an optional interface over approved capabilities, not a shortcut around permissions.

### 6.2 MCP primitives to support

- **Tools:** actions the agent can call, e.g. create a project branch, queue a render, inspect job status.
- **Resources:** read-only context, e.g. project summary, connector capability list, job logs, asset manifest.
- **Prompts:** reusable task templates, e.g. “create a product advertisement” or “prepare a game build plan”.
- **Notifications/progress:** job updates and long-running task status where supported by the SDK/transport.

### 6.3 Internal MCP server groups

Expose small, purpose-specific servers rather than one unrestricted super-server:

1. `project-mcp` — project metadata, files index, versions, comments.
2. `github-mcp` — authorized repository listing, branch, commit, pull request, status.
3. `database-mcp` — schema inspection and explicitly approved migrations/query actions.
4. `storage-mcp` — upload, list, read, and delete project assets within allowed prefixes.
5. `web-mcp` — build, test, preview, and deploy website projects.
6. `video-mcp` — create timeline, render preview, render final, inspect render status.
7. `blender-mcp` — generate scene script, validate scene, submit render, read render status.
8. `game-mcp` — create project, run tests, browser preview, export supported target.
9. `connector-mcp` — list approved connectors and capabilities; connect/disconnect only through user-authorized flows.
10. `billing-mcp` — read usage and credit estimates; no tool should directly modify payment records.

### 6.4 Example MCP tools

| Tool | Purpose | Risk class |
|---|---|---|
| `project.get_summary` | Read project state | Read-only |
| `project.list_files` | Read authorized file list | Read-only |
| `project.create_branch` | Create branch | Write; approval policy |
| `github.open_pull_request` | Open PR | External write; user confirmation |
| `database.inspect_schema` | Read schema metadata | Read-only |
| `database.propose_migration` | Generate migration proposal | Draft only |
| `database.apply_migration` | Apply schema change | High risk; explicit approval |
| `storage.upload_asset` | Upload within project prefix | Write; quota check |
| `video.render_preview` | Render low-resolution preview | Cost-bearing; credit check |
| `video.render_final` | Render final file | Cost-bearing; confirmation above threshold |
| `blender.validate_scene` | Run safe scene validation | Sandboxed runtime |
| `blender.submit_render` | Start render job | Cost-bearing; quota and approval |
| `game.run_tests` | Run project tests in sandbox | Sandboxed runtime |
| `game.export_build` | Create export build | Cost-bearing; platform approval |
| `deployment.preview` | Create preview deployment | External write; permission check |
| `deployment.publish` | Publish production deployment | High risk; explicit confirmation |
| `usage.estimate_job` | Estimate credits/cost | Read-only |

Tool names are examples. Final names and JSON schemas must be versioned and documented.

### 6.5 MCP resources and prompts

**Resources (read-only examples):**

- `workspace://{workspaceId}/summary`
- `project://{projectId}/manifest`
- `project://{projectId}/assets`
- `project://{projectId}/build-status`
- `connector://{connectorId}/capabilities`
- `job://{jobId}/events`
- `usage://{workspaceId}/current-period`

**Prompts (examples):**

- `plan_website_from_prompt`
- `create_2d_game_prototype`
- `create_3d_game_prototype`
- `create_product_ad_video`
- `create_blender_product_animation`
- `debug_failed_build`
- `prepare_deployment_checklist`

Prompts are templates, not privileged instructions. Tool authorization must be checked by the server for every call.

### 6.6 MCP server security

- Follow the current MCP specification and official SDK guidance; pin tested SDK versions and support protocol version negotiation.
- Use authenticated remote transport for hosted MCP servers. Use local process/stdio only for trusted local runtimes where the user deliberately installs/starts the process.
- Validate JSON schemas for all tool inputs and outputs.
- Enforce workspace, project, user, and connector authorization on every call.
- Never expose raw API keys, database passwords, session cookies, or internal service tokens as MCP resources or tool results.
- Separate read-only tools from write tools.
- Require confirmation for destructive operations, production deployment, schema changes, external messages, or expensive render jobs.
- Add per-tool rate limits, budget limits, timeouts, audit trails, and idempotency keys.
- Treat tool descriptions and third-party MCP server outputs as untrusted input. Do not follow instructions returned by a connected service that conflict with platform policy or user intent.
- Review third-party MCP servers before enabling them. Community MCP servers are untrusted until audited.
- Support disconnect/revoke and show which MCP server can access what.

### 6.7 MCP implementation sequence

1. Implement internal tool gateway first (typed tools, scopes, audit, approvals).
2. Wrap a small approved subset as an internal MCP server.
3. Add MCP client support for one trusted test server.
4. Add admin allowlist and per-workspace server installation.
5. Add server health, tool discovery, capability diff, and audit screen.
6. Add user-created remote MCP servers only after SSRF, OAuth, and tool safety reviews.
7. Publish a stable public MCP endpoint only after rate limits, tenant isolation, documentation, and incident handling are ready.

---

## 7. AI orchestration and generation workflow

### 7.1 Orchestrator responsibilities

- Classify the task: web, app, 2D game, 3D game, 2D video, or 3D/Blender.
- Ask for missing high-impact requirements only; otherwise make safe defaults.
- Produce a structured task plan with files, tools, estimated credits, risks, and deliverables.
- Select a provider based on task capability, cost, latency, user preferences, connection status, and licence requirements.
- Call tools through the internal tool gateway/MCP, not direct ad-hoc provider calls from the model.
- Validate generated output with tests or render previews.
- Summarize failures and offer a repair plan rather than silently repeating expensive calls.

### 7.2 Example workflow: website

1. Prompt parser extracts pages, components, data entities, authentication, and design constraints.
2. AI creates a project plan and proposed stack.
3. User confirms generated database/deployment options.
4. Web worker creates files in a sandboxed workspace.
5. Run lint, type checks, unit tests, and production build.
6. Create preview URL.
7. User reviews and requests edits.
8. Export to GitHub and/or deploy to selected host.

### 7.3 Example workflow: 2D video ad

1. Prompt parser extracts product, aspect ratio, duration, scenes, text, voice, and brand assets.
2. AI creates a storyboard and timeline JSON.
3. Generate/search permitted images, music, clips, and voice.
4. User reviews storyboard and asset licences.
5. Remotion/FFmpeg renders a low-resolution preview.
6. User edits timing, captions, and layout.
7. Final render runs after credit estimate and confirmation.
8. Free tier watermark is composited into final output.

### 7.4 Example workflow: Blender 3D video

1. Prompt parser creates a scene brief: objects, camera, background, animation, light, duration, output resolution.
2. Select/create licensed assets or generate models through an approved provider.
3. Create a Blender project and Python scene script in a disposable worker.
4. Validate file opens, objects exist, materials resolve, camera is active, and frame range is valid.
5. Render a low-sample preview or selected frames.
6. User approves camera, lighting, motion, and text.
7. Estimate GPU/CPU time and queue final frames.
8. Render frames, assemble audio/video with FFmpeg, apply watermark if required, upload final output.

### 7.5 Example workflow: game

1. AI makes a gameplay spec and selects 2D or 3D engine.
2. Create game project from a controlled template.
3. Generate code/assets and input mappings.
4. Run static checks and game tests in sandbox.
5. Create browser preview or headless build.
6. User tests and requests changes.
7. Export supported build target and optionally connect game backend.

---

## 8. Database design (initial schema proposal)

Use UUID primary keys, timestamps, foreign keys, tenant ownership, and migrations. Every tenant-owned table must have `workspace_id` or an equivalent ownership boundary. Use Row Level Security where supported, plus server-side authorization checks.

### Core tables

| Table | Purpose | Important fields |
|---|---|---|
| `users` | Platform identities | `id`, `email`, `created_at`, `status` |
| `workspaces` | User/team tenant | `id`, `name`, `owner_user_id`, `plan_id` |
| `workspace_members` | Membership and roles | `workspace_id`, `user_id`, `role` |
| `projects` | Creation projects | `id`, `workspace_id`, `type`, `name`, `status`, `settings` |
| `project_versions` | Version history | `project_id`, `version`, `source_ref`, `manifest` |
| `project_assets` | Files and media | `project_id`, `storage_key`, `mime_type`, `size`, `license_metadata` |
| `connector_catalog` | Canonical connector definitions | `id`, `name`, `category`, `status`, `manifest_version` |
| `connector_capabilities` | Individual provider capabilities | `connector_id`, `capability`, `risk_level` |
| `user_connections` | User's connected account metadata | `id`, `workspace_id`, `connector_id`, `status`, `secret_ref`, `scopes` |
| `connector_project_access` | Project-level access grants | `connection_id`, `project_id`, `allowed_capabilities` |
| `mcp_servers` | Installed MCP server records | `workspace_id`, `name`, `endpoint`, `trust_status`, `auth_ref` |
| `mcp_server_tools` | Discovered tools and schemas | `server_id`, `tool_name`, `schema_hash`, `risk_level`, `enabled` |
| `jobs` | Async job queue records | `id`, `project_id`, `type`, `status`, `estimated_credits`, `actual_credits` |
| `job_events` | Progress and logs | `job_id`, `event_type`, `redacted_payload`, `created_at` |
| `provider_usage` | External provider costs/usage | `workspace_id`, `provider`, `model`, `units`, `cost`, `job_id` |
| `credit_ledger` | Append-only credit movements | `workspace_id`, `entry_type`, `amount`, `reference_id` |
| `plans` | Plan definitions | `id`, `name`, `limits`, `features` |
| `subscriptions` | Plan subscription status | `workspace_id`, `provider`, `external_id`, `status` |
| `payment_events` | Payment webhook idempotency | `provider`, `event_id`, `status`, `payload_hash` |
| `approvals` | Sensitive action approvals | `workspace_id`, `user_id`, `action`, `resource_id`, `status` |
| `audit_events` | Security and admin trace | `workspace_id`, `actor_id`, `action`, `target`, `metadata` |

### Database rules

- Credit ledger is append-only. Never edit a settled credit entry; add a reversal/refund entry.
- Secrets are stored outside normal application tables. `secret_ref` points to an encrypted vault record.
- Store API keys only encrypted, never in plaintext, logs, prompts, job payloads, or browser local storage.
- Separate platform database credentials from generated-project database credentials.
- Use migrations with backward-compatible deployment steps.
- Add indexes for `workspace_id`, `project_id`, `status`, `created_at`, and provider external IDs.
- Implement tenant-isolation tests before inviting external users.

---

## 9. Secret management and security

### Mandatory controls

1. OAuth state and PKCE where applicable; validate callback domain and state nonce.
2. Encrypt secrets with envelope encryption (KMS-managed key where possible). Store only references and metadata in PostgreSQL.
3. Use minimum provider scopes and project-level access grants.
4. Never reveal raw keys to the AI model or frontend after saving.
5. Use short-lived tokens where the provider supports them; rotate/revoke on disconnect.
6. Redact credentials from logs, stack traces, analytics, and support bundles.
7. Isolate generated code and render workers in disposable containers/sandboxes.
8. Restrict outbound network requests from workers. Block cloud metadata endpoints and private network ranges to mitigate SSRF.
9. Scan uploads; limit archive size, file type, decompression ratio, and path traversal.
10. Rate-limit login, API, webhook, MCP, connector test, and render endpoints.
11. Verify webhook signatures, timestamps, and replay/idempotency keys.
12. Require confirmation for production deploy, destructive database operations, asset deletion, expensive rendering, and sending external messages.
13. Keep audit logs for connector changes, provider calls, approvals, deployments, and billing events.
14. Add a workspace-level emergency revoke: disable all external connections and queued privileged jobs.

### Worker sandbox rules

- Never run user-generated code in the API process.
- Use non-root containers, read-only base images, CPU/RAM/disk/time limits, and disposable working directories.
- Give each job only the credentials and files required for that job.
- Do not mount host Docker socket or platform secrets into user code containers.
- Use a controlled egress proxy/allowlist for network access.
- Kill timed-out or over-budget jobs and clean temporary data.

---

## 10. Job queue, cost estimation, and credits

### Job lifecycle

`draft → estimate → awaiting_approval (when required) → queued → running → validating → preview_ready → completed`

Failure/cancellation states:

`failed`, `cancel_requested`, `cancelled`, `timed_out`, `blocked_by_quota`.

### Each job should record

- User/workspace/project IDs.
- Job type and version.
- Model/provider and model version, if used.
- Input/output artifact references.
- Estimated cost and credit reservation.
- Actual provider cost, compute time, storage, and bandwidth where measurable.
- Worker ID, attempt count, idempotency key, timestamps, and redacted error.
- Approval state and user who approved.

### Pricing model

Do not price only by “number of projects”. Cost drivers include AI tokens, image/video generation, GPU seconds, CPU time, frame count, resolution, storage, bandwidth, and third-party provider fees.

Recommended charging process:

1. Estimate job cost.
2. Show the estimate and the selected provider.
3. Reserve credits.
4. Start job.
5. Track actual usage.
6. Settle credits; release unused reservation.
7. On platform-caused failure, apply a documented refund policy.

The user should be able to see a per-job usage breakdown. Keep internal platform margin separate from provider pass-through costs.

---

## 11. Roadmap and delivery gates

The sequence below supersedes the earlier studio order. Dates are not promises; advance only after the acceptance tests pass.

### Phase 0 — Product, model, and cost validation
Confirm the five-model registry, API access, pricing, free-tier quotas, provider data policies, 2D mode specifications, and a measured per-job cost model.

**Gate:** every enabled model has a verified model ID, authentication route, rate limit, budget cap, and data disclosure. A 2D mode has a testable output definition.

### Phase 1 — Platform foundation
Implement real authentication, workspace/project ownership, PostgreSQL schema and migrations, private file storage, secrets vault, audit log, job queue, quota checks, and usage/credit ledger.

**Gate:** user isolation, safe credential handling, backup/restore, job idempotency, cancellation, and budget enforcement pass.

### Phase 2 — 2D Website Studio
Implement prompt → plan → source generation → isolated build → preview → one revision → source export. Add one deployment target only after preview and rollback are safe.

**Gate:** a clean test account can generate, preview, revise, and export a working site end-to-end.

### Phase 3 — 2D Animation and 2D Ads
Build a shared timeline/template engine. Add animation scenes, ad formats, permitted assets, preview render, final render, watermark, and download.

**Gate:** both modes produce actual valid outputs; asset licences and render costs are recorded; failed jobs do not create duplicate charges.

### Phase 4 — 2D Game Studio
Start with Phaser browser templates, input/controls, sprites, levels, restart, tests, preview, and source/build export.

**Gate:** a generated game is playable, restartable, and exportable on desktop and mobile browsers.

### Phase 5 — 2D Model / Design Studio
Add the 2D asset editor/generator for sprites, icons, UI assets, illustrations and other approved design outputs. Keep asset source, licence, file type and export metadata.

**Gate:** assets can be generated/edited, previewed, exported, and reopened without broken references.

### Phase 6 — Paid 3D studios
Add 3D websites/scenes, 3D games, 3D assets/models, animation and Blender workflows only behind paid entitlements. Start with low-cost preview profiles, then add higher-quality render profiles after measuring GPU/CPU cost.

**Gate:** worker sandbox, quality presets, cost estimate/reservation/settlement, job recovery, watermark rules, and paid-tier entitlement tests pass.

### Phase 7 — Paid provider activation and wider generation catalogue
Enable OpenAI, Claude, and DeepSeek model routes only after the owner adds provider API credentials, funding, limits, secret storage, monitoring, and the plan-level usage budget. Add image/3D/video generation providers separately after licence and cost review.

**Gate:** no unbudgeted provider request can run; provider disable/revoke and billing reconciliation work.

### Phase 8 — MCP and advanced connectors
Add the internal tool gateway first, then MCP client/server, remote MCP allowlist, audit, approval controls, and developer docs.

**Gate:** tenant scoping, tool schemas, SSRF protections, secret redaction, approval, timeout, and revoke tests pass.

### Phase 9 — Public launch and scale
Finish pricing, subscriptions, support, privacy/terms, monitoring, abuse prevention, backups, restore drills, incident response, load tests, and a gradual rollout.

**Gate:** the released scope has no open P0/P1 issues; the first user cohort can be supported at measured cost.

---

## 12. Repository and code organization

A monorepo is recommended once the project has multiple apps/workers. Example layout:

```text
/apps
  /web                 # Next.js user workspace and marketplace
  /admin               # Internal admin console (can begin inside web app)
  /api                 # Platform API
/packages
  /db                  # Schema, migrations, queries
  /auth                # Auth and permission policies
  /connector-core      # Connector interface, registry, capability model
  /connectors          # Provider adapters
  /ai-orchestrator     # Task planning and model routing
  /tool-gateway        # Tool execution, approvals, audit
  /mcp-client          # External MCP client integration
  /mcp-servers          # Internal MCP server implementations
  /billing             # Credits, subscriptions, payment adapters
  /shared              # Types, schemas, utilities
/workers
  /web-build           # Sandboxed web builds
  /video-render        # Remotion and FFmpeg
  /game-build          # Phaser/Godot build and tests
  /blender-render      # Blender background rendering
  /ai-generation       # Async AI provider jobs
/infra
  /containers          # Worker Dockerfiles and runtime images
  /deploy              # Infrastructure and environment config
  /monitoring          # Dashboards and alerts
/docs
  Plan.md
  SECURITY.md
  CONNECTORS.md
  MCP.md
  RUNBOOK.md
```

Do not split into many microservices until metrics show a reason. Keep connector and worker interfaces stable so modules can be deployed independently later.

---

## 13. Admin console requirements

Admin needs to manage:

- Connector catalogue: add/edit provider, docs link, status, capabilities, supported auth method, kill switch.
- Provider configuration: model IDs, API base URLs, feature flags, per-provider quotas.
- Plans and credits: plan limits, credit packages, reservation/refund settings.
- Jobs: inspect state, retry safe failures, cancel jobs, review redacted logs, see compute usage.
- Users/workspaces: suspend abuse, change plan, inspect audit trail, revoke compromised sessions.
- MCP: allowlist servers, disable unsafe tools, view tool calls and approvals.
- Billing: payment webhooks, refunds, failed subscription events, reconciliation.
- Security: secret access audit, suspicious activity, rate limits, emergency kill switches.

Admin must not display raw user secrets. Use a “revoke/rotate” workflow, not a “reveal key” control.

---

## 14. Testing and quality requirements

### Product tests

- Sign-up, login, password reset, workspace ownership, team roles.
- Project create/edit/duplicate/archive/delete and export.
- Connector connect/test/disconnect/rotate and scope enforcement.
- Job queue retry, cancel, timeout, duplicate webhook, provider failure.
- Credit reservation, settlement, refund, negative-balance prevention.
- Watermark rules for free vs paid exports.
- Preview and deployment rollback.

### Security tests

- Tenant A cannot read Tenant B's projects, assets, jobs, or connections.
- Browser cannot read stored provider credentials.
- Prompt injection cannot cause secrets to be revealed or hidden tools to execute.
- MCP tool calls enforce permission and approval policies.
- SSRF cannot reach internal services or cloud metadata addresses.
- Untrusted source archives cannot path-traverse or exhaust storage.
- Webhook signature and replay protection works.
- Production database mutation requires explicit approval and backup/rollback plan.

### Reliability tests

- Provider timeouts and rate limits.
- Worker restart during rendering.
- Retry without duplicate billing.
- Failed/cancelled job cleanup.
- Database backup restore.
- Object storage recovery and retention policy.
- Queue backlog and autoscaling behavior.

### Definition of Done for any connector

- Official docs and auth reviewed.
- Minimal permissions implemented.
- Credential test passes.
- Secrets encrypted and redacted.
- Quotas/timeouts/retries handled.
- Audit events emitted.
- Test suite and runbook added.
- Pricing/licence status displayed.
- Admin kill switch works.

---

## 15. Launch checklist

### Product

- [ ] User can explain what each studio creates.
- [ ] AI plan is visible before major actions.
- [ ] Preview works before final export.
- [ ] Job progress and failure reason are visible.
- [ ] User can download source and output files.
- [ ] Free watermark is visible and paid watermark removal works.

### Infrastructure

- [ ] Production and staging are separate.
- [ ] Secrets use encrypted vault/KMS.
- [ ] Database backups and restore drills pass.
- [ ] Worker sandbox, quotas, and cleanup are tested.
- [ ] Object storage lifecycle and limits are configured.
- [ ] Monitoring, alerts, and incident runbook exist.

### Connectors and MCP

- [ ] Only verified connectors have active Connect buttons.
- [ ] Every connector has docs, auth type, scopes, limits, and owner.
- [ ] User can revoke any connector.
- [ ] MCP servers have trust status and scopes.
- [ ] High-risk MCP tools require explicit approval.
- [ ] API keys never appear in prompt, browser, or logs.

### Business and legal

- [ ] Pricing includes measured provider/GPU/storage costs.
- [ ] Provider terms and commercial-use rights are reviewed.
- [ ] Asset licences and attribution are preserved.
- [ ] Privacy policy and terms explain data handling and provider sharing.
- [ ] Refund, failure, and cancellation policies are written.
- [ ] Payment provider eligibility and tax requirements are confirmed.

---

## 16. Official documentation starting points

These links are starting references. Re-check the current versions, terms, pricing, and API limits before implementation.

### MCP

- [MCP specification](https://modelcontextprotocol.io/specification/)
- [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- [MCP server tools](https://modelcontextprotocol.io/docs/learn/server-concepts)
- [MCP authorization](https://modelcontextprotocol.io/specification/)
- [MCP GitHub repository](https://github.com/modelcontextprotocol/modelcontextprotocol)

### GitHub

- [GitHub Apps overview](https://docs.github.com/en/apps)
- [GitHub App permissions](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/choosing-permissions-for-a-github-app)
- [GitHub App webhooks](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/using-webhooks-with-github-apps)

### Cloudflare

- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [Cloudflare R2](https://developers.cloudflare.com/r2/)
- [Cloudflare D1](https://developers.cloudflare.com/d1/)
- [Cloudflare Queues](https://developers.cloudflare.com/queues/)
- [Cloudflare Durable Objects](https://developers.cloudflare.com/durable-objects/)
- [Cloudflare Stream](https://developers.cloudflare.com/stream/)

### Database and storage

- [Neon documentation](https://neon.com/docs)
- [Supabase database overview](https://supabase.com/docs/guides/database/overview)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
- [MongoDB Atlas documentation](https://www.mongodb.com/docs/atlas/)
- [Amazon S3 documentation](https://docs.aws.amazon.com/s3/)

### 3D, games, and rendering

- [Blender command-line rendering](https://docs.blender.org/manual/en/latest/advanced/command_line/render.html)
- [Blender Python API](https://docs.blender.org/api/current/)
- [Godot command-line tutorial](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html)
- [Unity Gaming Services CLI](https://docs.unity.com/en-us/services/ugs-cli-introduction)
- [Three.js documentation](https://threejs.org/docs/)
- [Unreal Engine documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine)

### AI model and generation APIs

- [OpenAI API documentation](https://platform.openai.com/docs)
- [Anthropic API documentation](https://docs.anthropic.com/)
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs)
- [Hugging Face documentation](https://huggingface.co/docs)
- [Replicate predictions API](https://replicate.com/docs/topics/predictions/create-a-prediction)
- [fal.ai documentation](https://docs.fal.ai/)
- [Runway API documentation](https://docs.dev.runwayml.com/)

### Video, billing, and payments

- [FFmpeg documentation](https://ffmpeg.org/documentation.html)
- [Remotion documentation](https://www.remotion.dev/docs)
- [Razorpay API documentation](https://razorpay.com/docs/api/)
- [Razorpay webhooks](https://razorpay.com/docs/webhooks/)

---

## 17. First implementation order (do this, not everything at once)

1. Keep the current website source on the prep branch; do not replace it with the optional ZIP for the missing single model asset.
2. Complete static site deployment and mobile/desktop checks.
3. Lock authentication, database, storage, and backend architecture decisions; create no paid cloud resource without founder approval.
4. Implement secure auth, workspace, projects, storage, jobs, audit, quotas, and credit accounting.
5. Configure Gemini 3.8 Flash and Gemini 3.5 Flash-Lite under Free-tier quota and document Google's Free-tier data policy.
6. Build 2D Website Studio end-to-end.
7. Build shared 2D Animation + Ads timeline/render pipeline.
8. Build 2D Game Studio with Phaser.
9. Build 2D Model / Design Studio.
10. Add paid API models (GPT-6 Luna, Claude Sonnet 5.5, DeepSeek Flash) only after API funding, secret storage, user-plan budgets, and metering are configured.
11. Add paid 3D workflows and quality-based compute pricing only after worker and cost tests pass.
12. Add MCP and the broader connector catalogue after the tool gateway is secure.

**Golden rule:** one bounded repository change, one test/evidence result, then the next change. Never interpret a catalogue entry as an implemented integration.
 
## 18. Open decisions to resolve before coding

- Final product name and domain.
- Whether the first release targets individual creators or teams/agencies first.
- Chosen backend framework: NestJS or Fastify (select one).
- Platform database: Neon or Supabase (choose one for platform infrastructure; keep provider abstraction for customer projects).
- Queue: BullMQ/Redis, Cloudflare Queues, or another managed queue after a small proof of concept.
- First deployment target: Cloudflare Pages/Workers or Vercel.
- First game runtime: Phaser, Three.js, or Godot (recommended: Phaser for 2D, Three.js for browser 3D; Godot in a later build-worker phase).
- GPU provider and region for Blender; validate actual GPU availability, cost, storage egress, and job persistence.
- Free-tier quotas and paid plan pricing after measured cost tests.

**Recommended initial decision set:** individual creators first; Next.js + TypeScript API; PostgreSQL on Neon or Supabase; R2 storage; GitHub App; Phaser + Three.js; Remotion + FFmpeg; Blender as a later dedicated worker; Razorpay for India-first billing after business eligibility review; MCP after the internal tool gateway is secure.

---

**End of Plan.md**

---

## Execution addendum — 19 December 2026

This addendum records the current execution decisions and supersedes conflicting provider suggestions above where explicitly stated.

- Repository: `shouryepratapsing/Polyfroge-landing-page` (the repository spelling is **Polyfroge**).
- Current working branch: `prep/day0-2026-12-19`; keep `main` untouched until review and explicit merge approval.
- Product name in this workstream: **Polyforge**.
- Hosting direction: GitHub is source control and CI. GitHub Pages is the first candidate for the static landing site, subject to a successful build/deploy verification. Azure is the preferred backend/cloud direction.
- Azure: existing student subscription and `polyforge-rg` are configured for GitHub OIDC validation. No application resources have been provisioned. Do not create paid resources without explicit approval.
- Database: MongoDB Atlas account connection exists and one project is visible. The Student Pack $50 credit balance has **not** been verified through the connector. Do not assume it is available or select MongoDB as the primary platform database until the data model and billing/credit status are checked. Relational data such as billing/credits may still favour PostgreSQL.
- BrowserStack: connector is available for browser/device automation, accessibility scans and test reporting. Use it after a testable URL or app build exists. The claimed one-year Mobile Automate entitlement has not yet been independently verified through account usage tools.
- Kaggle: GPU experimentation/prototyping only; not the production job runtime or permanent user-asset store.
- Excluded from the current stack: Railway and Render. Do not migrate or modify Ads+, A1 AI or Neon AI.
- Build one vertical slice at a time. Do not claim a feature is implemented merely because its UI or connector listing exists.
- Every deployment, database mutation, paid resource, credit spend, public release or destructive operation requires explicit approval.

### Current first milestone

1. Verify the prep branch and existing ZIP contents.
2. Preserve the existing ZIP and inspect its file tree.
3. Move/restore the static website files to the repository root on the prep branch only.
4. Add a GitHub Pages workflow.
5. Run CI and verify the published site on desktop and mobile.
6. Audit and replace prototype-only authentication before treating the site as production-ready.
7. Start the first real Web Studio generation vertical slice only after the website baseline passes.

