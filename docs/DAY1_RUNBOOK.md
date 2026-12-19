# Day 1 runbook — 20 December 2026

## Gate 0 — safe start
1. Confirm repository `shouryepratapsing/Polyfroge-landing-page` and branch `main`.
2. Take a snapshot of repository files and head SHA.
3. Work on a new branch first; preserve the current ZIP.
4. Do not touch Ads+, A1 AI or Neon AI.

## Gate 1 — publish static site
1. Extract website source to repository root, not one folder too deep.
2. Keep `.github/workflows/pages.yml` in that exact location.
3. Ensure `index.html`, `assets/`, `css/`, `js/`, `login.html`, `signup.html` and `app.html` are at root paths.
4. Deploy with GitHub Pages Actions.
5. Verify the Actions run is green and test the published URL plus model, CSS and JS asset responses.
6. Test hero rotation and touch drag on Android; check desktop, mobile and reduced-motion behaviour.

## Gate 2 — truthful public copy
- Explain that Free creation is limited to five 2D modes: Website, Animation, Ads, Game, and Model/Design.
- State that all 3D capabilities are paid-plan features only; keep 3D games, 3D animation, 3D models and Blender rendering disabled for Free users.
- Show only Gemini 3.8 Flash and Gemini 3.5 Flash-Lite as Free-tier model routes; paid OpenAI, Claude and DeepSeek routes stay locked until funding, secrets and plan budgets are configured.
- Disclose Google's Free-tier content-use policy before sending user prompts/files to Gemini.
- Do not show final prices or exact usage quotas until cost estimates are complete.
- Mark untested connectors as Coming soon, not Connected.

## Gate 3 — secure authentication
- Select and configure a real authentication provider.
- Test signup, email verification, login, logout, expiry and recovery.
- Keep service-role credentials server-side.
- Do not collect real passwords in demo mode; the current demo stores passwords in browser localStorage.

## Gate 4 — first real generation workflow
- Choose one vertical slice (recommended: website generation).
- Define input/output schema and job states.
- Enforce plan and quota checks server-side before dispatch.
- Run the worker in isolation; add preview, export, failure handling, redacted logs and usage accounting.

## Day 1 done when
- Pages deployment passes and the live URL is manually verified.
- Hero model loads and rotates on phone and desktop.
- No broken local assets or JS syntax errors.
- Free-tier copy matches the 2D-only rule.
- Demo auth is not presented as production login.
- Remaining blockers are documented with test evidence.


## Product decision update — 19 December 2026

- The five Free modes are 2D Website, 2D Animation, 2D Ads, 2D Game, and 2D Model/Design.
- All 3D creation and Blender cloud rendering are reserved for paid plans, with quality-based pricing only after measured compute costs.
- The five-model catalogue is Gemini 3.8 Flash, Gemini 3.5 Flash-Lite, GPT-6 Luna, Claude Sonnet 5.5, and DeepSeek Flash. Only the two Gemini models are planned for Google's limited Free-tier quota. The other three are paid API routes and must not be treated as free.
- The newest optional ZIP is deliberately not being used in this milestone; it only adds one model asset. Keep the current website source and repository archive unchanged.
- The current landing-page wording and selector data still need a separate truthful UI-alignment pass before public launch.
