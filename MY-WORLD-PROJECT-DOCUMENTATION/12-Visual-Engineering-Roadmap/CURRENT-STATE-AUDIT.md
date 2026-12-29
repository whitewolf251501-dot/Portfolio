# MY WORLD — Current State Audit (Visual & Technical Baseline)

**Mission Type:** Audit-Only (Zero source modifications, zero installs, zero config changes, zero deployments)  
**Audit Date:** 2026-12-29  
**Git HEAD Inspected:** `e7820bb` (`merge: integrate owner welcome and AI universe experience (Victor GLB excluded pending D-015)`)  
**Branches Observed:** `main` (current), `claude/my-world-transformation`, `feat/owner-intro-universes`; remote `origin` = `https://github.com/whitewolf251501-dot/Portfolio.git`  
**Working Tree:** Clean prior to creating this documentation directory (`12-Visual-Engineering-Roadmap/`).

> [!IMPORTANT]
> This report strictly distinguishes **verified current code on disk** from **historical reports** in `06-` through `11-`. No runtime FPS measurements, browser screenshots, or live production HTTP probes were executed during this static audit-only pass.

---

## 1. React / TypeScript & Build Architecture

| Layer | Technology / Version (`package.json`) | Key Files | Verified Current Behavior |
|---|---|---|---|
| Runtime UI | React `^19.1.0`, React DOM `^19.1.0` | `src/main.tsx`, `src/App.tsx` | Lazy-loads `WorldCanvas` via `React.lazy` + `Suspense` only when `mode` is `'cinematic'` or `'immersive'`. Entry (`'entry'`) and Compact 2D (`'compact'`) avoid downloading Three.js/R3F chunks. |
| Styling | Tailwind CSS `^4.1.6`, `@tailwindcss/vite`, `@fontsource-variable/cinzel` `^6.0.0` | `src/index.css`, `index.html` | Self-hosted Cinzel display font, twilight palette CSS custom properties, glassmorphism panels (`.glass-panel`, `.glass-card-subtle`), `.keycap`, `.gold-btn`, and `@media (prefers-reduced-motion: reduce)` rule. |
| State | React Context (`WorldProvider`) | `src/state/worldStore.tsx` | Single context managing `mode`, `currentRealm`, `visitedRealms`, `activePrompt`, `previewGateway`, `activeAgent`, `activeExhibit`, `mapOpen`, `paused`, `tour*`, `pointerLocked`, `reducedMotion`, `muted`, `volume`, `sensitivity`, `invertLook`, `quality` (`high`/`medium`/`low`), `webglSupported`, and mutable `mobileInput` ref. |
| 3D Stack | `three ^0.176.0`, `@react-three/fiber ^9.1.2`, `@react-three/drei ^10.0.6` | `src/experience/**` | No post-processing (`@react-three/postprocessing` / `postprocessing`), no physics engine (Rapier/Cannon/Ammo), no animation state-machine library, and no custom GLSL shaders anywhere in `src/`. |
| Icons | `lucide-react ^0.511.0` | UI components | Crisp vector HUD and modal icons. |
| Build | Vite `^6.3.5`, TypeScript `^5.8.3` | `vite.config.ts`, `tsconfig.json` | Strict TS (`strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`). Manual chunks isolate `three` (`695.95 kB` raw in `dist/`) and `r3f` (`548.07 kB` raw in `dist/`). App shell `index-*.js` is `104.82 kB` raw; `WorldCanvas-*.js` is `30.95 kB` raw. |
| Backend / API | Vercel serverless functions + Vite dev middleware | `api/health.ts`, `api/public/agents/index.ts`, `api/public/agents/[agentId]/chat.ts`, `vite-api-plugin.ts` | Grounded-demo public endpoints (`victor`, `yuvi`, `thalos`, `orion`). Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) defined in `vercel.json`. |
| CI & Tests | GitHub Actions + Node `--experimental-strip-types` | `.github/workflows/ci.yml`, `scripts/verify.mjs` | Runs `typecheck`, `build`, and `npm test` (13 unit/contract assertions). Zero WebGL, shader, E2E browser, or visual-regression tests in CI. |

---

## 2. 3D Scene Graph & Environment Architecture

### 2.1 Canvas & Renderer (`src/experience/world/WorldCanvas.tsx`)
- DPR clamping by quality tier: `high` → `[1, 2]`, `medium` → `[1, 1.5]`, `low` → `[0.8, 1]`.
- Camera: perspective, `fov: 60`, `near: 0.1`, `far: 120`, initial `position: [0, 1.75, 13.5]`.
- WebGL context options: `gl={{ antialias: quality !== 'low', powerPreference: 'high-performance' }}`.
- **Notable omissions:**
  - `shadows` prop is **not enabled** on `<Canvas>` (so `receiveShadow` on `CentralHub.tsx:167` has zero effect).
  - No explicit `toneMapping` or `toneMappingExposure` configuration (relies on R3F v9 default ACES Filmic).
  - No `onCreated` hook to monitor `webglcontextlost` / `webglcontextrestored`.
  - No `<EffectComposer>` or custom render pipeline.
- Error recovery: `CanvasErrorBoundary` offers one-click fallback to Compact 2D mode.
- Quality governor: `AdaptiveFpsGovernor.tsx` measures rolling 2.5s windows; two consecutive windows `< 24 FPS` step quality down (`high` → `medium` → `low`). Never steps back up automatically.

### 2.2 Active Scenes
| Scene | File | Lighting & Fog | Sky / Backdrop | Floor & Architecture | Interactive Entities |
|---|---|---|---|---|---|
| Owner Welcome (`cinematic`) | `src/experience/cinematic/OpeningCinematic.tsx` | Linear fog (`#141c38`, 12–48), `studio_small_09_1k.hdr` (0.8), ambient (0.55), dir (1.3), point (1.8) | `TwilightBackdrop` (`showIslands`) | Simple cylinder dais + torus ring, 220 static dust points | `HumanVariantStandIn` (calm greeting wave, no hand GLB) |
| Central Hub | `src/experience/environments/CentralHub.tsx` | Linear fog (`#1d223c`, 22–68), `kloppenheim_06_puresky_1k.hdr` (0.85), ambient (0.52), 2 dir lights (1.35, 0.55), 2 center point lights (4.2, 2.4) | `TwilightBackdrop` (`showIslands`, 14 floating islands) | `stone_tiles_02` PBR floor (9×9 repeat, `receiveShadow` inert), brass parapet, 4 basic inlay rings, `SanctumArchitecture` (28 columns), astrolabe spire + 2 hollow energy beam cylinders, 7 `ArchPortal` gateways, 4 CC0 GLTF props | `VictorWolfAvatar` (stand-in only by default), 7 gateway portals, 5 `TOUR_WAYPOINTS` |
| AI Realm | `src/experience/environments/AIRealm.tsx` | Linear fog (`#141b36`, 18–56), `studio_small_09_1k.hdr` (0.85), ambient (0.5), 2 dir lights (1.25, 0.55), center point (4.0) + per-chamber points | `TwilightBackdrop` (`showIslands`) | `stone_tiles_02` PBR floor (7×7 repeat), `SanctumArchitecture` (20 columns), overhead astrolabe rings, crystal spire + hollow beam | 4 distinct chambers (`victor`, `yuvi`, `thalos`, `orion`); Victor stand-in + 3 `HumanVariantStandIn` + 5 placeholder slot markers each; return `ArchPortal` |
| 6 Other Realms (`origin`, `workshop`, `business-district`, `creative-realm`, `archives`, `contact`) | `src/experience/environments/OtherRealms.tsx` | Per-realm linear fog (16–52), alternating HDRIs, ambient (0.52), dir (1.2), point (3.2); `creative-realm` adds 2 `spotLight`s | `TwilightBackdrop` with per-realm gradient hex stops (`showIslands`) | `stone_tiles_02` PBR floor (6×6 repeat), `SanctumArchitecture` (16 columns), realm-specific primitive geometry (`creative-realm` adds `dark_wooden_planks` runway), CC0 props | Exhibit pedestals with `<Html>` labels and return `ArchPortal` |

### 2.3 Dormant / Unwired Code in `src/experience/assets/`
- **`AnimatedRobotAvatar.tsx`** — Uses `useGLTF('/assets/characters/robot-expressive.glb')`, `SkeletonUtils.clone` (from `three-stdlib`), and `useAnimations`. **Zero imports across `src/`**.
- **`RiggedWebXRHand.tsx`** — Uses `useGLTF('/assets/hand/generic-hand-right.glb')`, `SkeletonUtils.clone` (from `three/examples/jsm/utils/SkeletonUtils.js`), and procedural finger bone curling. **Zero imports across `src/`**.
- **`soundEngine.ts` unused methods** — `playCountdownTick()` and `playGlassShatter()` remain from the former countdown/punch intro; neither is called in the active codebase.
- **`VictorWolfAvatar.tsx` GLB path** — `WolfInner` references `/assets/characters/victor-wolf.glb`, gated behind `VITE_ENABLE_VICTOR_GLB === 'true'`. The GLB is listed in `.gitignore` and **does not exist on disk**.

---

## 3. Controls, Camera, UI & Accessibility Audit

| Area | Current Implementation | Assessment & Gaps |
|---|---|---|
| First-person movement | `FirstPersonController.tsx` — WASD/Arrows, `Shift` run (9.5 vs 5.5), `Space` jump (`GRAVITY = 20`, `JUMP_VELOCITY = 7.2`), circular obstacle collision (`collision.ts`), arena radius clamp | Functional and clean. Uses `camera.rotation.order = 'YXZ'`, clamps pitch to `[-1.15, 1.15]`. |
| Look controls | Optional pointer lock (`dblclick` or `KeyL`), left-mouse drag fallback, touch swipe look | `pointerGuard.ts` (6px threshold) prevents drag-clicks on 3D objects. |
| Mobile / touch | `useTouchDevice.ts` (coarse pointer + `maxTouchPoints`), virtual joystick + Jump/Run + swipe area in `HudOverlay.tsx` | Well-structured; defaults quality tier to `'low'` when `innerWidth < 768`. |
| Accessibility | `AccessibleDialog.tsx` (focus trap, `Escape`, focus restore, `role="dialog"`, `aria-modal`), WebGL probe (`webgl.ts`), `reducedMotion` toggle synced with OS `prefers-reduced-motion`, full Compact 2D parity (`CompactPortfolio.tsx`) | Good baseline. Note: `index.html` sets `maximum-scale=1.0, user-scalable=no` (hurts mobile pinch-zoom accessibility). `<Html>` world labels inside 3D scenes are `pointer-events-none` overlays rather than keyboard-focusable landmarks. |
| Audio | `soundEngine.ts` — Hybrid Kenney CC0 WAV (`ui_click`, `ui_confirm`, `ui_open`, `ui_select`) + Web Audio API oscillator fallback | Clean mute/volume controls. No spatial/3D positional audio (`PositionalAudio`) or ambient realm soundscapes. |

---

## 4. Verified Contradictions & Deployment State Clarification

| # | Topic | Historical / Conflicting Document | Verified Current Code / Disk State |
|---|---|---|---|
| 1 | Opening intro & AI Realm avatars | `09-Visual-Transformation/VISUAL-TRANSFORMATION-REPORT.md` states `OpeningCinematic` uses the rigged MIT WebXR hand and AI Realm uses `robot-expressive.glb`. | `OpeningCinematic.tsx` renders `HumanVariantStandIn` (calm wave, no hand/punch). `RiggedWebXRHand.tsx` and `AnimatedRobotAvatar.tsx` are orphaned. |
| 2 | Victor GLB presence | `11-Owner-Intro-and-Universes/ASSET-INVENTORY-AND-ARCHITECTURE-PROPOSAL.md` cites `public/assets/characters/victor-wolf.glb` (13.26 MB) as copied. | `.gitignore` excludes `victor-wolf.glb`; `Test-Path` confirms it is **absent** from disk; `VictorWolfAvatar.tsx` gates it off behind `VITE_ENABLE_VICTOR_GLB`. |
| 3 | Asset integration status | `02-Art-and-Assets/ASSET-REGISTER.md` states assets are *"NOT yet wired into R3F scenes"*. | PBR stone/wood maps, both HDRIs, all 3 Poly Haven GLTF props, and all 4 Kenney WAVs **are** actively wired in `src/`. |
| 4 | Real-time shadows | `CentralHub.tsx:167` sets `receiveShadow` on the stone plaza mesh. | `WorldCanvas.tsx` `<Canvas>` omits `shadows`, and no light sets `castShadow`. Shadows are completely disabled. |
| 5 | Branch & merge state | `11-Owner-Intro-and-Universes` states branch is *"not pushed or deployed"*. | `git log` shows commit `e7820bb` merged `feat/owner-intro-universes` into `main`, and `remotes/origin/feat/owner-intro-universes` + `remotes/origin/main` both exist. |
| 6 | Production deployment | `.vercel/project.json` (`my-world-shlok-pandya`) exists locally (gitignored) and `vercel.json` is committed. | **Unverified live state:** This audit did not hit any external Vercel URL, so live deployment status must NOT be claimed as verified. |
| 7 | `SkeletonUtils` import source | `VictorWolfAvatar.tsx` & `AnimatedRobotAvatar.tsx` import from `'three-stdlib'` (transitive, not in `package.json`). | `RiggedWebXRHand.tsx` imports from `'three/examples/jsm/utils/SkeletonUtils.js'`. |
| 8 | Historical runtime defects | `10-Claude-Implementation/CLAUDE-IMPLEMENTATION-REPORT.md` reported a `removeChild` error on first hub-to-realm switch and 166 Hub draw calls (software renderer). | Not re-tested in this static audit-only pass; must be benchmarked on real GPU + mobile hardware before Phase 01 graphics upgrades. |
| 9 | Documentation count | `DOCUMENT-INDEX.md` says *"Total Markdown documents: 49"*. | Directory tree now spans `00-` through `11-` (plus this new `12-`), exceeding 49 documents. |
