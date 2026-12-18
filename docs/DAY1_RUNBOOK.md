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
- Explain that Free creation is 2D-only.
- Mark 2D Game and 2D Animation as Free (limited).
- State that 3D games, 3D animation, 3D models and Blender rendering are not Free features.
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
