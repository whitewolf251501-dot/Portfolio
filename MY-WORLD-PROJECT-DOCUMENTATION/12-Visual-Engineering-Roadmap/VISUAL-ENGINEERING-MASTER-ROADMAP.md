# MY WORLD — Visual Engineering Master Roadmap

**Goal:** Transform MY WORLD from a clean twilight primitive-and-PBR prototype into a cohesive, cinematic, high-FPS interactive 3D portfolio—without breaking existing functionality, content honesty, accessibility, Compact 2D parity, or mobile performance.

---

## 1. Engineering Strategy: Right Tool for Each Effect

| Capability | Recommended Approach | Avoid | Why |
|---|---|---|---|
| Sky & Horizon Atmosphere | **Custom GLSL shader dome** (Rayleigh/horizon glow + subtle animated twinkling stars + drifting cloud bands) | Heavy multi-pass scattering | Runs in 1 draw call at 60 FPS on mobile while eliminating the flat 4×512px gradient look. |
| Volumetric Light Shafts & Spire Beams | **Custom GLSL Fresnel + vertical fade + scrolling noise cones** (fake god rays) | Ray-marched screen-space volumetrics | Delivers 90% of the cinematic look at <5% of the GPU cost. |
| Portal Energy Curtains & Waves | **Custom GLSL animated shader** (layered swirl/ripple + edge glow + radial transparency) | Static `meshBasicMaterial` planes | Turns every `ArchPortal` into a living focal point. |
| Emissive Glow & Color Grading | **`@react-three/postprocessing`** (`Bloom` mipmapBlur + `ToneMapping` + subtle `Vignette` / `HueSaturation`), **gated off on `low` tier** | Unbounded HDR bloom, filmic noise overload | Single composer pipeline gives optical gold/sapphire halo glow and cohesive cinema grading. |
| PBR Architecture & Floors | **Anisotropy + `emissiveMap` + `aoMap` + `MeshStandardMaterial` tuning + real-time shadows (key directional only or baked contact shadow)** | High-res 4K maps | Crisp grazing-angle stone tiles and rich gilded trim without bloating downloads. |
| Planar Reflections | **`MeshReflectorMaterial` (Drei)** inside a subtle **central astrolabe mirror pool / wet plaza inlay**, **desktop `high` only** (`low`/`medium` fallback to HDRI sheen) | Full-world mirror floor | Small focal reflective surface adds enormous prestige without tanking mobile FPS. |
| Environmental Particles & Rain | **GPU vertex-animated `<points>` shader** (drifting gold dust, twilight motes, optional subtle mist/rain in moody realms like `creative-realm` or `contact`) | CPU array loops updating every particle per frame | 1 draw call, zero GC pressure, smooth `reducedMotion` pause. |
| Floating Islands & Distant Terrain | **Baked low-poly/stylized GLB islands (Blender) OR deterministic multi-octave FBM noise mesh** generated once at mount | Live runtime erosion solver | Gives authentic cliffs/spires silhouettes while keeping zero per-frame terrain cost. |
| Character Models & Garment Motion | **Owner-approved Blender/rigged GLBs (Draco `< 2 MB`) + baked animations + optional subtle GLSL vertex wind sway on cloaks/banners** | Live CPU/GPU cloth physics | Keeps characters dignified, anatomically reliable, and fast on mobile. |
| Motion Blur | **Defer / Omit by default** | Always-on camera blur in first-person | First-person motion blur often degrades text legibility and causes nausea; subtle FOV warp or smooth camera easing is superior. |

---

## 2. Dependency-Aware Phased Roadmap

```mermaid
flowchart LR
    P1["Phase 01: Foundation, Hygiene & Color Pipeline"] --> P2["Phase 02: Custom GLSL Atmosphere, Portals & Light Shafts"]
    P2 --> P3["Phase 03: PBR Enrichment, Instancing & Selective Reflections"]
    P3 --> P4["Phase 04: GPU Environmental Particles & Weather Moods"]
    P4 --> P5["Phase 05: Landmark Differentiation & Baked Terrain/Islands"]
    P5 --> P6["Phase 06: Approved Character GLBs & Baked Cloth Motion"]
    P6 --> P7["Phase 07: Mobile Optimization, E2E Verification & Production Gate"]
```

### Phase 01 — Rendering Foundation, Hygiene & Baseline Metrics (RECOMMENDED FIRST)
- **Scope:**
  - Fix `three-stdlib` transitive import drift (`VictorWolfAvatar.tsx`, `AnimatedRobotAvatar.tsx` → `three/examples/jsm/utils/SkeletonUtils.js`).
  - Add WebGL `webglcontextlost`/`webglcontextrestored` handling and explicit `.dispose()` cleanup in `TwilightBackdrop.tsx`.
  - Harden `AdaptiveFpsGovernor.tsx` with a realm-transition warmup grace window (1.5s) so shader compile stutters don't falsely downgrade GPUs.
  - Enable `tex.anisotropy` in `SafePBRMaterial` and configure explicit `ACESFilmicToneMapping` + `toneMappingExposure` on `<Canvas>`.
  - Reduce redundant dynamic `pointLight`s in `CentralHub` (9 → ≤ 4) & `AIRealm` (6 → ≤ 3) by using emissive core halos for secondary portals.
  - Add quality-gated **single-pass post-processing** (`@react-three/postprocessing`): subtle mipmap `Bloom` (`luminanceThreshold: 1.0`, `intensity: 0.35–0.5`), subtle `Vignette`, and gentle cinematic color balance (`high`/`medium` only; `low` gracefully skips composer).
  - Baseline benchmark capture (draw calls, triangles, FPS) on desktop + mobile viewport and isolate the historical `removeChild` error on realm switching.
- **Dependencies:** None (requires owner approval to install `@react-three/postprocessing` + `postprocessing`).
- **Visual Impact:** High (immediate optical glow on gold/sapphire accents, crisp floor tiles, cohesive cinema contrast).
- **Risk:** Low–Medium (must verify React 19 peer dependency compatibility with `@react-three/postprocessing` before lock-in).

### Phase 02 — Custom GLSL Atmosphere, Animated Portals & Volumetric Light Shafts
- **Scope:**
  - Replace the 4×512px `TwilightBackdrop` gradient texture with a custom GLSL twilight sky shader (Rayleigh-inspired horizon glow, subtle upper-hemisphere star twinkle, drifting soft cloud band noise).
  - Upgrade `ArchPortal.tsx` flat curtains with an animated GLSL swirling energy shader (realm-colored edges, flowing vertical wisps, Fresnel rim).
  - Upgrade `CentralHub` and `AIRealm` hollow beam cylinders into soft Fresnel-faded, noise-scrolling volumetric god-ray cones (zero ray-marching).
  - Respect `reducedMotion` by freezing shader `uTime` or damping animation speed.
- **Dependencies:** Phase 01 (tone mapping + Bloom makes GLSL emissives sing cleanly).
- **Visual Impact:** Very High (biggest "wow" delta per kilobyte of code).
- **Risk:** Low (tiny shader payloads, ~0 bytes network asset bloat).

### Phase 03 — PBR Enrichment, Architectural Trim & Selective Planar Reflections
- **Scope:**
  - Add procedural or CC0 `emissiveMap` (subtle golden astrolabe/circuit inlays) and `aoMap` support to `SafePBRMaterial` and `SanctumArchitecture`.
  - Introduce `InstancedMesh` architectural accents (floating lanterns, railing balusters, ambient crystals) to enrich Hub & realms while lowering draw calls.
  - Add a **bounded planar reflector** (`MeshReflectorMaterial`) inside the central Hub sanctuary basin / inner astrolabe ring on `quality === 'high'` (clean PBR marble/gold fallback on `medium`/`low`).
  - Evaluate soft directional key shadows (`shadows="percentage"` or baked contact shadow rings beneath monuments/characters).
- **Dependencies:** Phase 01 & 02.
- **Visual Impact:** High.
- **Risk:** Medium (strictly gate reflector resolution and shadows by quality tier).

### Phase 04 — GPU-Animated Environmental Particles & Realm Weather
- **Scope:**
  - Convert static `<points>` dust into a custom GLSL vertex-animated particle system (smooth sinusoidal drift, twinkle, depth-based size attenuation, zero CPU loop).
  - Extend subtle realm-specific atmospheric particles to `AIRealm` and all 6 `OtherRealms` (gold embers in `origin`, cyan data motes in `workshop`, drifting petals/sparks in `creative-realm`, fine twilight mist/rain streaks option in `contact` or `business-district`).
  - Optional subtle water/rain ripple shader on Hub reflector ring when weather accent is active.
- **Dependencies:** Phase 02 & 03.
- **Visual Impact:** Medium–High.
- **Risk:** Low (1 draw call per particle layer, scaled by `quality`).

### Phase 05 — Distinct Realm Landmarks & Procedural / Baked Terrain Islands
- **Scope:**
  - Break the shared `SanctumArchitecture` sameness noted in `10-Claude-Implementation`: give each realm a bespoke silhouette landmark (`origin` golden memory tree/arch, `workshop` holographic blueprint rig, `business-district` skyline observatory, `creative-realm` proscenium stage, `archives` vaulted rotunda, `contact` horizon beacon tower).
  - Upgrade distant `TwilightBackdrop` floating islands using deterministic FBM heightfield/erosion-inspired displacement (or lightweight Blender-baked low-poly island GLBs).
- **Dependencies:** Phase 02.
- **Visual Impact:** High (major leap in architectural identity).
- **Risk:** Medium (keep triangle budgets modest per realm).

### Phase 06 — Approved Rigged Characters & Baked Cloth / Banner Motion
- **Scope:**
  - **Owner-gated (`D-015` + likeness refs):** Swap `HumanVariantStandIn` for approved human Shlok variant GLBs (Draco `< 2 MB` each) and resolve `victor-wolf.glb` license + compression.
  - Add subtle GLSL vertex-shader wind sway to hanging sanctum banners/pennants (no heavy cloth physics solver).
  - Cleanly archive or remove orphaned `AnimatedRobotAvatar.tsx` / `RiggedWebXRHand.tsx` (and unused `public/` GLBs) once owner confirms they are superseded.
- **Dependencies:** Owner input on character models, license verification (`D-015`).
- **Visual Impact:** Very High (character presence).
- **Risk:** Blocked on owner assets & licensing.

### Phase 07 — Device Optimization, Audio Ambience & Production Release Gate
- **Scope:**
  - Convert high-weight JPGs to WebP/KTX2 where supported; verify total per-realm payload.
  - Add optional subtle CC0 ambient loop beds per realm in `soundEngine.ts` (strictly muted-friendly).
  - Run full browser E2E matrix: desktop Chrome/Edge/Firefox/Safari, mobile Safari/Android touch, keyboard-only navigation, reduced-motion, WebGL fallback, API security, and live Vercel deployment verification.
- **Dependencies:** Phases 01–06.
- **Visual Impact:** Polish & reliability.
- **Risk:** Low.

---

## 3. Priority Summary Matrix

| Priority | Phase | Visual ROI | Perf Cost | Owner Blocker? |
|---|---|---|---|---|
| **P0 (Next)** | Phase 01: Foundation, Hygiene & Color Pipeline | High | Low | Approve `@react-three/postprocessing` dep |
| **P1** | Phase 02: GLSL Sky, Portals & Volumetric Light Shafts | Very High | Very Low | None |
| **P2** | Phase 03: PBR Enrichment, Instancing & Selective Reflector | High | Low–Med (gated) | None |
| **P3** | Phase 04: GPU Environmental Particles & Weather | Med–High | Low | None |
| **P4** | Phase 05: Distinct Realm Landmarks & Terrain Islands | High | Med | None |
| **P5** | Phase 06: Approved Characters & Banner Wind | Very High | Med | **Yes (`D-015` + human GLBs)** |
| **P6** | Phase 07: Compression, Ambience & Release Gate | Medium | Improves FPS | Deploy approval |
