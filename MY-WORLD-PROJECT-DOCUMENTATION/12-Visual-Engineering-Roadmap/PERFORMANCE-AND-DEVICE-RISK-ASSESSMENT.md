# MY WORLD — Performance & Device Risk Assessment

**Audit Date:** 2026-12-29  
**Basis:** Static architecture analysis of `src/`, `dist/`, and asset payloads. Real-device GPU/CPU frame timings were **not measured** during this audit-only mission and must be captured before locking high-cost rendering features.

---

## 1. Current Baseline Risks (Already Present)

| Risk ID | Severity | Location / Cause | Impact | Mitigation Recommendation |
|---|---|---|---|---|
| `PERF-01` | **High** | **No texture disposal / GPU cache auditing**; `SafePBRMaterial` uses `useTexture` and clones/creates CanvasTextures inside `TwilightBackdrop` (`skyTex`) without explicit `useEffect` `.dispose()` cleanup. | Repeated realm switching may accumulate orphaned textures/buffers on constrained mobile GPUs (iOS Safari crashes or context loss). | Add `.dispose()` cleanup in `TwilightBackdrop.tsx` (`skyTex`, `rocks` geometries) and audit `SanctumArchitecture.tsx` (which *does* already dispose correctly). |
| `PERF-02` | **High** | **Multiple un-instanced `<Html>` DOM overlays** inside R3F scenes (`OtherRealms` Workshop spawns 10 exhibit labels + 1 title + 1 return portal = 12 `<Html>` nodes; Hub spawns 7 portals + Victor). | Drei `<Html>` triggers DOM layout/CSS matrix transforms every frame; especially costly on mobile Safari and low-end Android. | Keep labels clean & minimal, optionally toggle distance-based culling or switch far-field labels to instanced SDF/canvas billboards (`@react-three/drei` `<Text>` or `Sprite`). |
| `PERF-03` | **Medium** | **Excessive un-batched point lights** in `CentralHub` (7 `ArchPortal`s each add a `<pointLight>`, plus 2 center lights = **9 point lights** active simultaneously) and `AIRealm` (4 chamber lights + center + return = **6 point lights**). | Every `meshStandardMaterial` fragment shader evaluates all active lights per pixel—expensive on fill-rate-limited mobile GPUs. | Reduce per-portal `<pointLight>` count on `low`/`medium` tiers (or replace distant portal lights with baked emissive halos/sprites + additive shader glow). |
| `PERF-04` | **Medium** | **Missing WebGL context loss handler** in `WorldCanvas.tsx`. | If a mobile browser evicts the WebGL context during backgrounding or VRAM pressure, the canvas may freeze blank instead of gracefully offering Compact 2D mode. | Register `webglcontextlost` / `webglcontextrestored` listeners in `Canvas` `onCreated`. |
| `PERF-05` | **Medium** | **Uncompressed 1K textures & `potted_plant_02` (2.51 MiB)** | First entry into 3D mode downloads ~2–4 MB per realm (HDRI + stone PBR + props). | Keep lazy loading per realm; consider WebP/KTX2 transcoding and Draco/Meshopt compression in a later optimization phase. |
| `PERF-06` | **Medium** | **No anisotropic filtering on floor PBR maps** (`SafePBRMaterial`). | At low first-person eye height (`y = 1.75`), `stone_tiles_02` blurs noticeably toward the horizon. | Apply `tex.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), quality === 'low' ? 2 : 8)`. |
| `PERF-07` | **Low** | **One-way `AdaptiveFpsGovernor`** (`high` → `medium` → `low`). | Temporary shader compilation stutter on realm entry can trigger two `< 24 FPS` windows and permanently downgrade a capable GPU to `low` until manual change. | Ignore the first ~1.5s after a `currentRealm` change so initial shader compile doesn't trip the downgrade. |
| `PERF-08` | **Low** | **Unchecked `removeChild` error** logged historically in `10-Claude-Implementation`. | Potential React 19 / Drei `<Html>` unmount race when switching realms rapidly. | Reproduce and isolate in browser before Phase 02+. |

---

## 2. Device Risk Matrix for Proposed Rendering Upgrades

| Feature | Desktop GPU (High) | Integrated Laptop GPU (Medium) | Mobile / Tablet GPU (Low) | Primary Cost Driver | Recommended Quality-Tier Gating |
|---|---|---|---|---|---|
| **Custom GLSL Sky Dome (Atmospheric Scattering)** | Very Low | Low | Low–Med | Fragment math on sky sphere (once per background pixel) | All tiers (simplified gradient stops on `low`) |
| **Animated GLSL Portal Shaders / Energy Beams** | Very Low | Very Low | Low | Simple fragment noise/Fresnel on small screen area | All tiers |
| **Soft Animated Dust / Rain Particles (GPU vertex shader)** | Very Low | Low | Low–Med | Overdraw + vertex transform (1 draw call) | `high`: full count; `medium`: 60%; `low`: 30% or dust only |
| **Selective HDR Bloom (`@react-three/postprocessing`)** | Low | Low–Med | **Med–High** | Full-screen mipmap blur passes + multisample RT | `high` & `medium`: enabled (half-res mip); `low`: **OFF** (use additive glow sprites) |
| **Color Grading / Vignette / ACES Tone Mapping** | Very Low | Low | Low (if combined in single `EffectComposer` pass) | 1 extra full-screen blit when composer exists | Combine into the **same** composer pass as Bloom; `low`: CSS/renderer tone mapping only |
| **Emissive Maps + `anisotropy` + `aoMap` PBR upgrades** | Very Low | Very Low | Low | VRAM bandwidth (~0.5–1 MB per 1K map) | All tiers (use 512px or 1K cap on `low`) |
| **Planar Reflections (`MeshReflectorMaterial`)** | Low–Med | **Med–High** | **High / Unsafe** | **Doubles scene render pass** per frame + blur target | `high`: 512px/1024px planar RT; `medium`: 256px or OFF; `low`: **OFF** (use HDRI + roughness map) |
| **Ray-marched Volumetric Fog / Light Shafts** | Med–High | **High** | **Very High / Unsafe** | Multi-tap ray marching per pixel | Use **fake Fresnel mesh god-ray cones** on all tiers instead of ray-marching |
| **Procedural Terrain + Erosion Noise (Static Baked)** | Very Low | Very Low | Low | One-time generation cost (CPU) or pre-baked GLB | Bake terrain/islands cleanly with fixed low-poly budget |
| **Skeletal Rigged Characters (GLB)** | Low | Low–Med | Med (VRAM + bone matrix upload) | File download size + draw calls + skinning | Strict `< 2 MB` Draco-compressed GLB budget per character |
| **Real-time Cloth Simulation (Verlet/Physics)** | Med | **High** | **Very High** | Per-vertex CPU/GPU constraint solver + collision | Avoid live solvers; use **baked Blender cloth animation** or **subtle GLSL vertex wind** |
| **Motion Blur (Per-Object / Camera)** | Med | High | **Very High / UX Risk** | Velocity buffer + multi-sample screen blur; **can induce motion sickness in first-person** | **Default OFF**; optional cinematic-only or omit entirely |

---

## 3. Target Performance Budgets (Proposed for Future Phases)

| Metric | Desktop (`high`) | Laptop (`medium`) | Mobile (`low`) |
|---|---:|---:|---:|
| Target Frame Rate | 60 FPS | 45–60 FPS | 30+ FPS |
| Draw Calls per Scene | ≤ 150 | ≤ 110 | ≤ 70 |
| Active Dynamic Point/Spot Lights | ≤ 6 | ≤ 4 | ≤ 2 |
| Initial Entry JS (before 3D click) | ≤ 120 kB raw | ≤ 120 kB raw | ≤ 120 kB raw |
| Per-Realm Incremental Download | ≤ 5 MB | ≤ 4 MB | ≤ 2.5 MB |
| Single Character GLB (compressed) | ≤ 2 MB | ≤ 2 MB | ≤ 1.5 MB |
