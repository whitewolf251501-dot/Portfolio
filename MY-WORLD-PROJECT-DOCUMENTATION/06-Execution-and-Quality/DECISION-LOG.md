# Decision log

| ID | Decision | Status | Notes |
|---|---|---|---|
| D-001 | Product is a personal portfolio, not a standalone public platform | Confirmed | Large, interactive and cinematic, but portfolio purpose remains primary |
| D-002 | Provide compact non-game portfolio mode | Confirmed | Same essential content, no 3D navigation required |
| D-003 | First-person visitor perspective | Confirmed | No visible full player avatar required |
| D-004 | Seven destinations connected by central hub | Confirmed | Origin, AI Realm, Workshop, Business District, Creative Realm, Archives, Contact |
| D-005 | Opening particle-hand countdown and glass-break sequence | Confirmed | Must be skippable and have reduced-motion alternative |
| D-006 | Public AI interaction is limited | Confirmed | Basic role/personality/capability Q&A; no private tools/data |
| D-007 | Agent personalities and detailed roles will be provided later | Confirmed | Do not invent final personalities |
| D-008 | Supporting team character designs are deferred | Confirmed | Build extensible team architecture and placeholders |
| D-009 | Prefer prebuilt assets; no Blender dependency | Confirmed | Verify license and technical suitability |
| D-010 | Victor is guide and potential coordinator | Confirmed with boundary | Orchestration must be permission-checked |
| D-011 | Existing agent services should be audited before rebuild | Confirmed (audited 2026-12-27) | Completed in Stage 01 ([STAGE-01-AUDIT-REPORT.md](./STAGE-01-AUDIT-REPORT.md)); Victor/Thalos/Yuvi are live & auth-gated (401), Orion API is 530 |
| D-012 | Frontend framework choice: Vite + React 19 vs. Next.js | Confirmed (2026-12-27) | Shlok selected Vite + React 19 + TypeScript + React Three Fiber + Vercel Functions for `/api/public/*` |
| D-013 | Public agent API strategy for MVP | Proposed | Use static approved profiles + optional lightweight rate-limited Q&A endpoint; do NOT connect directly to owner-only Victor/Thalos/Yuvi DBs |
| D-014 | Yuvi public positioning (Personal Assistant vs. Agency SaaS OS) | Open — Shlok to decide | Recent `D:\yuvi - update\yuvi` commits added multi-tenant SaaS/Billing/Super Admin features |
| D-015 | Reuse Victor's `retargeted_animations.glb` 3D wolf asset | Evaluated — Held pending license/compression | 13.26 MB (`SHA-256: 9FC3355C...8E4A`); no adjacent LICENSE file found in `D:\Victor`. Hold until rights verified & Draco-compressed (< 2 MB) |
| D-016 | Tradosphere (`Orion`, `TWM-App`) & `JFS` public display permission | Open — permission required | Label as Preview/synthetic-only and exclude client screenshots/brands until confirmed |
| D-017 | Initialize Git repository & target remote for `D:\portfolio\Portfolio-myworld` | Open — Shlok to decide | Workspace currently has no `.git` or remote |
| D-018 | Local `/api/*` dev/preview parity via Vite middleware plugin | Confirmed (2026-12-27) | `vite-api-plugin.ts` mounts the exact `api/` handlers on dev & preview servers so local testing matches Vercel JSON routing |
