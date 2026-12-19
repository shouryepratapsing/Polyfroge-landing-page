# Polyforge product rules — MVP baseline

Date: 19 December 2026  
Plan source: [Plan.md](../Plan.md)

## Initial Free plan — five 2D modes only

Free users can access these five product modes, once each mode has passed its end-to-end release gate:

1. **2D Website** — responsive website/basic web-app creation.
2. **2D Animation** — motion graphics and short animated outputs.
3. **2D Ads** — static and animated 2D ad creatives.
4. **2D Game** — playable browser-based 2D games.
5. **2D Model / Design** — 2D sprites, character sheets, icons, illustrations, logos and UI/design assets.

The 2D Model / Design mode is not a 3D modelling capability.

Free-plan controls:
- Free exports carry a watermark where applicable.
- Usage, project count, storage, render duration and queue priority are capped. Exact numbers remain unset until measured.
- Free model selection uses only the Google Gemini API free-tier allowances for `gemini-3.8-flash` and `gemini-3.5-flash-lite`, subject to live model/project quotas.
- Google's Free-tier API policy says submitted content may be used to improve Google products. Disclose this before sending user prompts/files. Do not send secrets or confidential project data through this route without explicit user consent.
- OpenAI, Claude and DeepSeek are paid APIs. Do not fund unlimited calls for Free users. Enable them only with an admin-configured provider key/balance and an explicit plan-level usage budget, or user-provided BYOK.
- No silent paid-provider fallback when a Gemini quota is exhausted.

## Initial five-model catalogue

| Provider | Model ID | Intended use | Free-plan status |
|---|---|---|---|
| Google Gemini | `gemini-3.8-flash` | Main planner, coding and multi-step tasks | Free-tier quota |
| Google Gemini | `gemini-3.5-flash-lite` | Lightweight planning, classification and quick edits | Free-tier quota |
| OpenAI | `gpt-6-luna` | Alternative coding and structured generation | Paid; admin funding/budget required |
| Anthropic Claude | `claude-sonnet-5-5` | Higher-quality reasoning, code review and complex tasks | Paid; admin funding/budget required |
| DeepSeek | `deepseek-flash` | Cost-conscious coding and structured generation | Paid balance; admin funding/budget required |

Planning price snapshot (USD per 1M tokens, checked 19 December 2026): GPT-6 Luna $0.10 input / $0.50 output; Claude Sonnet 5.5 $2.00 / $10.00; DeepSeek Flash $0.15 / $0.60 off-peak and $0.30 / $1.20 peak. These are not customer prices; refresh before activation.

The five LLMs plan and generate instructions/source. They do not replace the execution layer: websites need isolated build/preview workers, animations/ads need a render worker, games need a game runtime/test worker, and design outputs need a validated asset pipeline.

## Paid plans — 3D and quality-based pricing

3D creation is excluded from Free. Paid tiers may unlock 3D websites/scenes, 3D games, 3D assets/models, 3D animation, and Blender workflows after the relevant worker and security gates pass.

- **Pro:** controlled/standard 3D capabilities and provider model access within a configured usage budget.
- **Studio:** higher render/compute allowances, advanced quality settings and Blender workflows after infrastructure is ready.
- Final plan prices, included credits and numerical quotas are not set yet.

Quality pricing must be metered per job. Candidate presets are Draft, Standard, High and Ultra, activated only after benchmarking. Estimate and charge using actual model tokens, CPU/GPU time, render duration, resolution, frame count, scene complexity, asset/provider costs, storage and egress. Show an estimate, reserve credits, enforce a hard cap, settle actual usage and release unused reservation. Never invent a fixed 3D price before measuring costs.

## Product integrity

- Label a feature Available only after an end-to-end integration test; otherwise use Coming soon or Preview.
- Do not promise unlimited generation or rendering.
- Do not claim all five models are free. Only two Gemini API models are planned for Google's limited Free tier; other provider calls cost money.
- Do not expose provider keys to the browser, prompts, logs or generated code.
- Enforce plan entitlements and quotas on the server before job creation. Frontend hiding is not security.
- Estimate provider/compute cost before dispatch, reserve credits, and settle against measured usage.
- The 3D hero model on the landing page is a marketing visual, not proof that user-facing 3D generation is live.
