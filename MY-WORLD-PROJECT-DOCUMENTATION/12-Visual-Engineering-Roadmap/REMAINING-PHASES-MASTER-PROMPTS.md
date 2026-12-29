# MY WORLD — Standalone Crisp CLI Prompts (Phases 02–07)

**Source Roadmap (Authoritative):** [VISUAL-ENGINEERING-MASTER-ROADMAP.md](./VISUAL-ENGINEERING-MASTER-ROADMAP.md)  
**Supporting Sources:** `CURRENT-STATE-AUDIT.md`, `ADVANCED-RENDERING-CAPABILITY-MATRIX.md`, `EXISTING-ASSET-AND-DEPENDENCY-INVENTORY.md`, `PERFORMANCE-AND-DEVICE-RISK-ASSESSMENT.md`, `PHASE-01-VERIFICATION-REPORT.md`.  
**Order & Titles:** Preserved verbatim from `VISUAL-ENGINEERING-MASTER-ROADMAP.md` (zero phases invented, renamed, omitted, or reordered).

---

## Dependency Index

```mermaid
flowchart LR
    P1["Phase 01: Rendering Foundation (3fa22aa)"] --> P15["Phase 01.5: React 19 / Drei Html Fix"]
    P15 --> P2["Phase 02: Custom GLSL Atmosphere, Portals & Light Shafts"]
    P2 --> P3["Phase 03: PBR Enrichment, Instancing & Selective Reflections"]
    P3 --> P4["Phase 04: GPU Environmental Particles & Realm Weather"]
    P2 --> P5["Phase 05: Distinct Realm Landmarks & Terrain Islands"]
    P5 --> P6["Phase 06: Approved Characters & Banner Wind (Owner-Gated)"]
    P6 --> P7["Phase 07: Optimization, Ambience & Release Gate"]
```

---

## Phase 02 — Custom GLSL Atmosphere, Animated Portals & Volumetric Light Shafts

- **Prerequisites:** Phase 01 (`3fa22aa`) + Phase 01.5 (`removeChild` fix) + Phase 01 physical-device validation + owner approval.
- **Standalone CLI Prompt:**

```text
Execute MY WORLD Phase 02 — Custom GLSL Atmosphere, Animated Portals & Volumetric Light Shafts as defined in MY-WORLD-PROJECT-DOCUMENTATION/12-Visual-Engineering-Roadmap/VISUAL-ENGINEERING-MASTER-ROADMAP.md. First inspect the current Git branch, working tree, latest commit, src/experience/assets/TwilightBackdrop.tsx, ArchPortal.tsx, CentralHub.tsx, AIRealm.tsx, OtherRealms.tsx, PostFX.tsx, and worldStore.tsx. Keep main untouched; work on a new local feature branch from the approved Phase 01.5 checkpoint. Record baseline state before editing. Implement: (1) Replace TwilightBackdrop's 4x512px CanvasTexture linear gradient with a single-draw-call custom GLSL twilight sky shader featuring Rayleigh-inspired horizon glow, subtle upper-hemisphere star twinkle, and drifting soft cloud band noise preserving per-realm zenith/mid/horizon/glow palettes; (2) Upgrade ArchPortal.tsx flat translucent energy curtains with an animated GLSL swirling/ripple portal shader (realm-colored edges, vertical energy wisps, Fresnel rim, calibrated for Phase 01 selective Bloom without neon washout); (3) Upgrade CentralHub and AIRealm hollow energy beam cylinders into soft Fresnel-faded, noise-scrolling volumetric god-ray cones (no ray-marching); (4) Respect reducedMotion by freezing uTime or gently damping motion, and dispose all custom ShaderMaterial/BufferGeometry resources on unmount. Do not alter navigation, collision, Compact 2D parity, or add paid/unnecessary dependencies. Out of scope: planar reflections, instancing, aoMap/emissiveMap, weather rain, bespoke landmark geometry, and character GLBs. Run npm run typecheck, npm test, npm run build, and headless production navigation checks across all 7 realms (0 console/page errors). Capture genuine before/after screenshots for Hub, AI Realm, and at least 2 Other Realms on desktop and mobile/low tier. Label physical GPU FPS NOT VERIFIED unless tested on real hardware. Never push, merge, deploy, or start Phase 03. Write PHASE-02-VERIFICATION-REPORT.md with exact changed files, commands, metrics, screenshots, risks, and rollback instructions, commit locally, and stop at the owner-approval gate.
```

---

## Phase 03 — PBR Enrichment, Architectural Trim & Selective Planar Reflections

- **Prerequisites:** Phase 01 + Phase 02 approved.
- **Standalone CLI Prompt:**

```text
Execute MY WORLD Phase 03 — PBR Enrichment, Architectural Trim & Selective Planar Reflections as defined in MY-WORLD-PROJECT-DOCUMENTATION/12-Visual-Engineering-Roadmap/VISUAL-ENGINEERING-MASTER-ROADMAP.md. Inspect Git state, AssetEnvironment.tsx, SanctumArchitecture.tsx, CentralHub.tsx, AIRealm.tsx, OtherRealms.tsx, WorldCanvas.tsx, and PostFX.tsx. Branch cleanly from the approved Phase 02 commit; keep main untouched. Implement: (1) Extend SafePBRMaterial to support optional aoMap, emissiveMap, metalnessMap, and normalScale while preserving anisotropic filtering, fallbacks, and disposal; (2) Add subtle procedural or CC0 emissiveMap/aoMap detail (golden astrolabe/circuit inlays) to hero architectural surfaces; (3) Introduce InstancedMesh architectural accents (floating lanterns, balusters, or ambient crystals) to enrich Hub and realms while controlling draw calls; (4) Add a bounded planar reflector (Drei MeshReflectorMaterial) inside the central Hub sanctuary basin / inner astrolabe ring gated STRICTLY to quality === 'high', with crisp PBR marble/gold fallback on medium and low; (5) Evaluate directional key shadows (single key light or baked contact-shadow rings beneath monuments/characters) without hurting mobile FPS. Preserve all existing interactions, navigation, reducedMotion, accessibility, and Compact 2D parity. Out of scope: rain/weather particle systems, bespoke realm landmarks, character GLBs, motion blur, and deployment. Run npm run typecheck, npm test, npm run build, and automated multi-realm navigation checks verifying zero errors and quality-tier switching (high reflector on, medium/low fallback). Capture before/after screenshots on high/medium/low, document exact gl.info counts and software-vs-hardware caveats, update MASTER-EXECUTION-TRACKER.md, write PHASE-03-VERIFICATION-REPORT.md with rollback instructions, commit locally, and stop for owner approval before Phase 04.
```

---

## Phase 04 — GPU-Animated Environmental Particles & Realm Weather

- **Prerequisites:** Phase 02 + Phase 03 approved.
- **Standalone CLI Prompt:**

```text
Execute MY WORLD Phase 04 — GPU-Animated Environmental Particles & Realm Weather as defined in MY-WORLD-PROJECT-DOCUMENTATION/12-Visual-Engineering-Roadmap/VISUAL-ENGINEERING-MASTER-ROADMAP.md. Inspect Git state, softParticleTexture.ts, CentralHub.tsx, AIRealm.tsx, OtherRealms.tsx, OpeningCinematic.tsx, and worldStore.tsx. Branch cleanly from the approved Phase 03 commit; keep main untouched. Implement: (1) Convert static <points> dust layers into a reusable GPU vertex-animated GLSL particle component (zero CPU per-particle loops in useFrame, smooth sinusoidal drift, subtle twinkle, distance attenuation, clean disposal); (2) Scale particle counts strictly by quality tier (high 100%, medium 60%, low 30% or minimal dust); (3) Extend cohesive realm-specific ambient particles to AIRealm and all 6 OtherRealms (e.g., gold embers in origin, cyan data motes in workshop, gentle sparks in creative-realm, subtle twilight mist/rain accent option in contact or business-district); (4) Pause particle motion cleanly when reducedMotion is enabled. Preserve frame budgets, accessibility, Compact 2D fallback, and all existing interactions. Out of scope: ray-marched fog, physics engines, bespoke landmarks, character GLBs, and deployment. Run typecheck, tests, production build, and multi-realm navigation checks (0 errors). Capture genuine screenshots across Hub, AI Realm, and themed realms plus reduced-motion verification. Label unrun physical-device checks NOT VERIFIED. Write PHASE-04-VERIFICATION-REPORT.md, update tracker, commit locally, and stop for owner approval before Phase 05.
```

---

## Phase 05 — Distinct Realm Landmarks & Procedural / Baked Terrain Islands

- **Prerequisites:** Phase 02 approved (recommended after Phase 04 for clean sequencing).
- **Standalone CLI Prompt:**

```text
Execute MY WORLD Phase 05 — Distinct Realm Landmarks & Procedural / Baked Terrain Islands as defined in MY-WORLD-PROJECT-DOCUMENTATION/12-Visual-Engineering-Roadmap/VISUAL-ENGINEERING-MASTER-ROADMAP.md. Inspect Git state, SanctumArchitecture.tsx, TwilightBackdrop.tsx, OtherRealms.tsx, AIRealm.tsx, CentralHub.tsx, and collision.ts. Branch cleanly from the latest approved commit; keep main untouched. Implement: (1) Differentiate each of the 6 non-hub realms so they no longer share an identical silhouette (origin golden memory arch/tree, workshop blueprint rig, business-district skyline observatory, creative-realm proscenium stage, archives vaulted rotunda, contact horizon beacon tower), matching existing collision obstacles cleanly; (2) Upgrade TwilightBackdrop distant floating islands using deterministic multi-octave FBM/erosion-inspired vertex displacement computed once at mount (zero per-frame terrain cost) with proper geometry/material disposal; (3) Keep triangle counts and draw calls balanced across all quality tiers. Out of scope: live runtime erosion solvers, character GLBs, audio ambience, production deployment, or inventing portfolio content. Run typecheck, tests, production build, collision verification, and automated navigation across all 7 realms (0 errors). Capture before/after screenshots of every distinct realm landmark. Update tracker, write PHASE-05-VERIFICATION-REPORT.md with exact risks and rollback, commit locally, and stop for owner approval before Phase 06.
```

---

## Phase 06 — Approved Rigged Characters & Baked Cloth / Banner Motion

- **Prerequisites:** **OWNER-BLOCKED** until Shlok supplies approved human Shlok variant GLB models/references and resolves **`D-015`** (`victor-wolf.glb` license provenance & Draco compression `< 2 MB`).
- **Standalone CLI Prompt:**

```text
Execute MY WORLD Phase 06 — Approved Rigged Characters & Baked Cloth / Banner Motion as defined in MY-WORLD-PROJECT-DOCUMENTATION/12-Visual-Engineering-Roadmap/VISUAL-ENGINEERING-MASTER-ROADMAP.md. STOP IMMEDIATELY if owner-approved human GLBs or D-015 license clearance for victor-wolf.glb are not present and verified in the repo; never invent real-person likenesses or bypass D-015. Inspect asset sizes (strict <= 2 MB compressed per character GLB), licenses, VictorWolfAvatar.tsx, HumanVariantStandIn.tsx, AnimatedRobotAvatar.tsx, RiggedWebXRHand.tsx, OpeningCinematic.tsx, CentralHub.tsx, and AIRealm.tsx. Branch cleanly from the latest approved commit; keep main untouched. Implement: (1) Wire approved rigged human Shlok variant GLBs (SkeletonUtils clone from three/examples/jsm/utils/SkeletonUtils.js, calm idle/greeting animations) and verified compressed victor-wolf.glb (Victor remains the ONLY wolf); (2) Add subtle GLSL vertex-shader wind sway to decorative sanctum banners/pennants (no heavy live cloth physics solver), pausing under reducedMotion; (3) Cleanly archive/remove orphaned AnimatedRobotAvatar/RiggedWebXRHand and unused public/ GLBs only after confirming owner approval. Run typecheck, tests, production build, GLB load/fallback checks (error boundaries intact), and multi-realm navigation checks. Capture screenshots of Intro, Hub, and AI Realm characters. Update ASSET-REGISTER.md, tracker, and PHASE-06-VERIFICATION-REPORT.md with verified license notices and rollback, commit locally, and stop for owner approval before Phase 07.
```

---

## Phase 07 — Device Optimization, Audio Ambience & Production Release Gate

- **Prerequisites:** Phases 01–06 approved + real desktop GPU and mobile test devices available.
- **Standalone CLI Prompt:**

```text
Execute MY WORLD Phase 07 — Device Optimization, Audio Ambience & Production Release Gate as defined in MY-WORLD-PROJECT-DOCUMENTATION/12-Visual-Engineering-Roadmap/VISUAL-ENGINEERING-MASTER-ROADMAP.md. Inspect Git state, public/assets sizes, dist/ chunk sizes, soundEngine.ts, WorldCanvas.tsx, Accessibility components, API routes, and CI workflow. Branch cleanly from the latest approved commit; keep main untouched. Implement: (1) Optimize heavy textures/assets (WebP/KTX2 where appropriate, keeping lazy per-realm loading and <= 5 MB desktop / <= 2.5 MB mobile realm budgets); (2) Add optional, subtle, verified-CC0 ambient soundscape beds per realm in soundEngine.ts (strictly muted-friendly, zero autoplay errors); (3) Verify full E2E matrix: desktop Chrome/Edge/Firefox/Safari, mobile Safari/Android touch controls, keyboard-only navigation, reduced-motion, WebGL context-loss fallback, Compact 2D parity, API security contract tests, and CI green. Label any browser/device not physically tested NOT VERIFIED. Do NOT push, merge into main, or deploy to production without explicit final owner approval. Write PHASE-07-VERIFICATION-REPORT.md with exact bundle budgets, license audit, performance summary, remaining risks, and rollback plan, update tracker, commit locally, and stop at the final release-approval gate.
```
