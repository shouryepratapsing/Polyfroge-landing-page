# Day 0 audit — 19 December 2026

Scope: current static website package and uploaded character GLB. This is not a live browser or production deployment test.

## Verified
- Website ZIP integrity: PASS.
- Uploaded `cartoon_girl (1).glb` matches `website/assets/cartoon_girl.glb`: PASS.
- GLB: glTF 2.0; declared size 364,452 bytes matches actual size.
- GLB scene: 50 nodes, 30 meshes, 14 materials, one scene.
- Hero markup includes `<model-viewer auto-rotate>`, `rotation-per-second="20deg"` and `camera-controls`.
- All relative local asset references in the four HTML pages exist.
- `node --check` passes for all JavaScript files.

## Qualifications
- GLB contains zero embedded animation clips. The 360-degree preview is produced by model-viewer's auto-rotate camera orbit around the static model; it is not a skeletal character animation.
- Desktop/mobile visual and slow-network testing is still required.
- model-viewer is loaded from Google's CDN; test fallback behaviour if the CDN is unavailable.

## Production blockers
1. Supabase config values are empty. Demo auth stores demo passwords in browser localStorage; do not use it for real accounts.
2. Prompt composer saves a local draft. Dashboard creates a local Draft record; no AI generation backend is connected.
3. Connector toggles are local UI state; they do not establish OAuth/API connections or verify access.
4. Current mode catalogue contains 3D creation options, but the new Free 2D-only policy is not enforced by a backend entitlement system.
5. The Pages workflow is included in the prepared website bundle, but no Pages deployment was verified.
6. GitHub main remains at commit `9115c2e0459c3a046b7b330949ff4e801fe81987` and currently contains only `Polyforge-website (2).zip` plus `README.md`. The preparation branch is separate; main has not been changed.
