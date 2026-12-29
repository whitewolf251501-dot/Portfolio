# MY WORLD — Recommended Phase 01 Implementation Specification

**Status:** **PROPOSAL ONLY — Awaiting Owner Approval (Not Started)**  
**Goal:** Establish a rock-solid, leak-free, properly tone-mapped and color-graded rendering foundation with immediate visual lift (selective Bloom + crisp anisotropic PBR floors + cleaner lighting), while benchmarking real FPS and fixing existing hygiene bugs before adding custom GLSL shaders in Phase 02.

---

## 1. Why Phase 01 Is the Highest-Leverage First Mission
1. **Zero content or asset blockers:** Does not wait on `D-015` (`victor-wolf.glb`), human Shlok GLBs, CV uploads, or project screenshots.
2. **Fixes real verified issues first:** Eliminates GPU memory leaks on realm switching, inert `receiveShadow`, `three-stdlib` transitive import drift, missing WebGL context-loss recovery, and excessive per-portal point lights.
3. **Unlocks every downstream visual phase:** Custom GLSL portals, god rays, and emissive maps (Phase 02–04) depend on explicit ACES Filmic exposure tuning and selective mipmap Bloom already being calibrated.

---

## 2. Exact Proposed Changes (Scope Boundary)

### A. Hygiene & Stability Fixes (No New Dependencies)
1. **Standardize `SkeletonUtils` import**
   - Files: `src/experience/assets/VictorWolfAvatar.tsx`, `src/experience/assets/AnimatedRobotAvatar.tsx`
   - Change: Replace `'three-stdlib'` with `'three/examples/jsm/utils/SkeletonUtils.js'` (matches `RiggedWebXRHand.tsx`).
2. **Explicit GPU resource disposal**
   - File: `src/experience/assets/TwilightBackdrop.tsx`
   - Change: Add `useEffect` cleanup calling `.dispose()` on `skyTex` and all generated `rocks` `BufferGeometry` objects.
3. **WebGL context loss recovery & explicit tone mapping**
   - File: `src/experience/world/WorldCanvas.tsx`
   - Change: Add `onCreated` listener for `webglcontextlost` (prevent default + trigger fallback UI) and `webglcontextrestored`. Explicitly set `toneMapping: THREE.ACESFilmicToneMapping` and `toneMappingExposure: 1.05` on `<Canvas gl={...}>`.
4. **Harden `AdaptiveFpsGovernor`**
   - File: `src/experience/world/AdaptiveFpsGovernor.tsx`
   - Change: Reset frame window and apply a 1.5s warmup grace period whenever `currentRealm` or `mode` changes so initial shader compilation does not falsely downgrade capable GPUs.
5. **Anisotropic PBR floor filtering**
   - File: `src/experience/assets/AssetEnvironment.tsx`
   - Change: Read `gl.capabilities.getMaxAnisotropy()` via `useThree()` and apply `Math.min(max, quality === 'low' ? 2 : 8)` to `map`, `normalMap`, and `roughnessMap` in `SafePBRMaterial`.
6. **Point-light budget cleanup**
   - Files: `src/experience/assets/ArchPortal.tsx`, `src/experience/environments/CentralHub.tsx`, `src/experience/environments/AIRealm.tsx`
   - Change: Remove mandatory per-portal `<pointLight>` from all 7 `ArchPortal` instances (replace with emissive energy spill plane/halo or gate local light behind optional prop enabled only on `high` tier for hero portals). Brings Hub dynamic point lights down from **9 → 2–3** for dramatic mobile shader savings.
7. **Remove dead `receiveShadow` or enable clean key shadow**
   - File: `src/experience/environments/CentralHub.tsx`
   - Change: Remove inert `receiveShadow` until Phase 03 formally enables soft shadows across scenes (keeps intent and runtime behavior honest).

### B. Cinematic Post-Processing Pipeline (Requires Approval for 2 Packages)
- **Proposed packages:** `@react-three/postprocessing` + `postprocessing` (verify React 19 + R3F v9 compatibility via peer dependency check before installing).
- **New component:** `src/experience/world/PostFX.tsx`
  - Mounts inside `WorldCanvas.tsx` **only when `quality !== 'low'`**.
  - `EffectComposer` with `multisampling={quality === 'high' ? 4 : 0}`:
    - `Bloom` (`mipmapBlur`, `luminanceThreshold={1.0}`, `intensity={quality === 'high' ? 0.42 : 0.28}`) — only emissive highlights with intensity > 1.0 bloom cleanly, preserving crisp UI/text.
    - `Vignette` (`offset={0.32}`, `darkness={0.38}`) — subtle cinematic framing.
    - `ToneMapping` (`mode={ToneMappingMode.ACES_FILMIC}`).
  - Tune key emissive accents (`ArchPortal` keystone, monument core, gold rings) slightly above `1.0` (`toneMapped={false}` where needed) so they catch restrained luxury glow without neon washout.

### C. Measurement & Defect Isolation
- Capture real browser baseline metrics before and after Phase 01:
  - Draw calls, triangle count, geometries/textures in `gl.info` per realm.
  - Console error check across all 7 realm switches (specifically reproducing/resolving the historical `removeChild` error noted in `10-Claude-Implementation`).
  - Verify `reducedMotion`, `low` quality tier (no composer overhead), mobile touch viewport, and Compact 2D parity.

---

## 3. Out of Scope for Phase 01 (Preserved for Later Phases)
- Custom GLSL sky dome, animated portal shaders, volumetric light shafts (**Phase 02**).
- `MeshReflectorMaterial` planar mirror, `InstancedMesh` architecture, `aoMap`/`emissiveMap` (**Phase 03**).
- Animated dust/rain particles (**Phase 04**).
- Bespoke realm landmark architecture & island terrain (**Phase 05**).
- Character GLBs, `victor-wolf.glb` (`D-015`), cloth/banner motion (**Phase 06**).
- Asset compression, ambient audio, live Vercel deploy (**Phase 07**).

---

## 4. Acceptance Criteria for Phase 01
- `npm run typecheck`, `npm run build`, and `npm test` (13/13+) all pass with zero warnings/errors.
- Zero `three-stdlib` imports remain in `src/`.
- `CentralHub` active dynamic lights ≤ 3 on default load.
- Selective Bloom visibly elevates gold/sapphire focal accents on `medium`/`high` without blowing out midtones or stone tiles; `low` tier cleanly bypasses `EffectComposer`.
- `index-*.js` entry bundle remains lazy (post-processing stays inside the lazy `WorldCanvas` chunk).
- Before/after screenshots captured for Entry, Central Hub, AI Realm, and Workshop with `0` console errors.

---

## 5. Decisions Requested from Owner to Proceed
1. **Approve installing `@react-three/postprocessing` and `postprocessing`** (keeping React 19/R3F v9 compatibility verified before commit).
2. **Approve starting Phase 01 implementation** as a clean feature branch (preserving `main` untouched until verified and reviewed).
3. *(Optional parallel decision)* Confirm whether `AnimatedRobotAvatar.tsx` / `RiggedWebXRHand.tsx` and their unused GLBs in `public/` should be kept for reference or scheduled for cleanup in Phase 06.
