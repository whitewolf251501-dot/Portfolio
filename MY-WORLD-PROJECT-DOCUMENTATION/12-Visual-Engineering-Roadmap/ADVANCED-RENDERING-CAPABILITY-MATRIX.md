# MY WORLD — Advanced Rendering Capability Matrix

**Classification Legend (Strict Evidence Rules):**
- **`VERIFIED IMPLEMENTED`** — Actively executes in the default production build and visually contributes as intended.
- **`PARTIALLY IMPLEMENTED`** — Genuine code implementation exists, but is limited in scope, incomplete, or dormant in default runtime.
- **`ASSET ONLY`** — Raw asset or license exists in `public/`, but no scene code wires it up.
- **`PLANNED`** — Documented or referenced in design/roadmap docs only.
- **`MISSING`** — Neither implemented in code nor present as a usable asset.

> [!NOTE]
> No capability is classified as implemented merely because a dependency (e.g., `three` or `@react-three/drei`) exposes primitives for it. Every classification cites exact verified files and line evidence.

---

## Master Matrix (13 Requested Capabilities)

| # | Capability | Classification | Active in Default Build? | Primary File Evidence | Key Gap Summary |
|---|---|---|---|---|---|
| 1 | **Cloth simulation** | **`MISSING`** | No | None in `src/` or `package.json` | No Verlet/spring-mass solver, baked cloth morphs, wind vertex shader, or physics engine. |
| 2 | **Procedural geometry** | **`PARTIALLY IMPLEMENTED`** | Yes | `SanctumArchitecture.tsx`, `TwilightBackdrop.tsx`, `ArchPortal.tsx` | Merged colonnades & seeded rock cones exist; no `LatheGeometry`/`ExtrudeGeometry`, `InstancedMesh`, LODs, or custom UVs. |
| 3 | **Rigged characters & skeletal animation** | **`PARTIALLY IMPLEMENTED`** | **No** (code dormant / gated) | `RiggedWebXRHand.tsx`, `AnimatedRobotAvatar.tsx`, `VictorWolfAvatar.tsx` | Active scenes render rigid primitive stand-ins (`HumanVariantStandIn`, `VictorCommanderStandIn`). Real skeletal GLBs are either unused or gated/absent (`victor-wolf.glb`). |
| 4 | **PBR materials** | **`PARTIALLY IMPLEMENTED`** | Yes | `AssetEnvironment.tsx`, `CentralHub.tsx`, `AIRealm.tsx`, `OtherRealms.tsx` | 1K Poly Haven diffuse/normal/roughness maps + HDRI IBL active on floors & 3 GLTF props. No `aoMap`, `metalnessMap`, `MeshPhysicalMaterial`, texture anisotropy on floors, or active shadow maps. |
| 5 | **Emissive maps & emissive lighting** | **`PARTIALLY IMPLEMENTED`** | Yes (scalar only) | `CentralHub.tsx`, `AIRealm.tsx`, `OtherRealms.tsx`, `ArchPortal.tsx`, `HumanVariantStandIn.tsx` | Flat scalar `emissive`/`emissiveIntensity` + local `pointLight`s exist. **Zero `emissiveMap` textures** and **no selective HDR Bloom** post-processing. |
| 6 | **Volumetric fog & light shafts** | **`MISSING`** | No | `CentralHub.tsx:155,213-220`, `AIRealm.tsx:177,222-225` | Only standard linear `<fog>` and hollow `meshBasicMaterial` cylinders exist. No ray-marched fog, volumetric noise, Fresnel god rays, or depth-softened light shafts. |
| 7 | **Rain particles & environmental particles** | **`PARTIALLY IMPLEMENTED`** | Yes (static dust only) | `CentralHub.tsx:58-67,312-325`, `OpeningCinematic.tsx:27-36,90-103`, `softParticleTexture.ts` | Static radial-sprite dust points in Hub & Intro only; no `useFrame` motion, absent in AI/Other realms, **zero rain particles**, splashes, or ripples. |
| 8 | **Planar reflections** | **`MISSING`** | No | None in `src/` | No `MeshReflectorMaterial`, `Reflector`, or planar render-target mirror pass anywhere. |
| 9 | **Erosion noise & procedural terrain** | **`MISSING`** | No | `TwilightBackdrop.tsx:6-26` (non-terrain jitter only) | No terrain heightfield mesh, hydraulic/thermal erosion, FBM/Perlin/Simplex/Worley noise. Only a 1D `sin()` hash jitters floating-island cones. |
| 10 | **Animated wave shaders** | **`MISSING`** | No | None in `src/` | Zero `ShaderMaterial`, `RawShaderMaterial`, or `onBeforeCompile` shaders anywhere in the codebase. Portal curtains are static translucent planes. |
| 11 | **Atmospheric scattering** | **`MISSING`** | No | `TwilightBackdrop.tsx:46-66` | Sky dome is a static 4×512px 2D linear-gradient `CanvasTexture` + manual vertex color lerp on distant islands. No Rayleigh/Mie shader or Drei `<Sky>`. |
| 12 | **Motion blur** | **`MISSING`** | No | None in `src/` or `package.json` | No velocity buffer, camera motion blur pass, or temporal accumulation buffer. |
| 13 | **Colour grading** | **`MISSING`** | No | `WorldCanvas.tsx:60-64` | No `EffectComposer`, LUT grading, exposure controls, vignette, chromatic aberration, or film grain. Only R3F's unmodified default tone mapping. |

---

## Detailed Capability-by-Capability Evidence

### 1. Cloth simulation — `MISSING`
- **Inspected:** `package.json`, all files under `src/experience/`.
- **Findings:** No physics or cloth simulation library is installed. No custom Verlet particle grid, constraint solver, or garment vertex shader exists. Character coats (`HumanVariantStandIn.tsx:52-61`, `VictorWolfAvatar.tsx:57-61`) are static `cylinderGeometry` meshes.

### 2. Procedural geometry — `PARTIALLY IMPLEMENTED`
- **Evidence:**
  - `src/experience/assets/SanctumArchitecture.tsx:58-82`: `makeColonnade()` procedurally builds columns, capitals, torus arches, and gems, merging them per material via `BufferGeometryUtils.mergeGeometries` (good draw-call optimization).
  - `src/experience/assets/SanctumArchitecture.tsx:6-55`: `makeCompassTexture()` generates a 1024×1024 procedural `CanvasTexture` with `anisotropy = 8`.
  - `src/experience/assets/TwilightBackdrop.tsx:12-26`: `makeRock()` deterministically perturbs vertices of a `ConeGeometry(1, 1.5, 11, 4)` using `seeded()` and recomputes normals; islands assemble randomized tower clusters.
  - `src/experience/assets/ArchPortal.tsx`: Composite arched gateway from cylinders, torus segments, boxes, and planes.
- **Gaps:** No parametric `LatheGeometry` / `ExtrudeGeometry` trims, no `InstancedMesh` scattering (lanterns, flora, pillars, rubble), no procedural displacement/bevels, and no LOD system.

### 3. Rigged characters & skeletal animation — `PARTIALLY IMPLEMENTED`
- **Evidence (dormant/gated):**
  - `src/experience/assets/RiggedWebXRHand.tsx:23-96`: Loads `generic-hand-right.glb` (1 skin, 0 baked clips), clones via `SkeletonUtils.clone` (`three/examples/jsm/utils/SkeletonUtils.js`), drives bone quaternions procedurally in `useFrame`. **Unused in active scenes.**
  - `src/experience/assets/AnimatedRobotAvatar.tsx:27-70`: Loads `robot-expressive.glb` (14 baked clips), clones via `SkeletonUtils.clone` (`three-stdlib`), crossfades `Wave`/`Idle` with `useAnimations`. **Unused in active scenes.**
  - `src/experience/assets/VictorWolfAvatar.tsx:122-139`: Loads `/assets/characters/victor-wolf.glb` only when `VITE_ENABLE_VICTOR_GLB === 'true'`. File is `.gitignore`d and **missing on disk** (`D-015`).
- **Evidence (active runtime):**
  - `OpeningCinematic.tsx:107`, `CentralHub.tsx:257`, `AIRealm.tsx:266-269` all render rigid primitive stand-ins with simple `useFrame` bobbing and single-arm `rotation.z` lerping.
- **Verdict:** Pipeline code exists, but **0 skeletal meshes run in the default build**.

### 4. PBR materials — `PARTIALLY IMPLEMENTED`
- **Evidence:**
  - `src/experience/assets/AssetEnvironment.tsx:86-123`: `SafePBRMaterial` binds `map` (`SRGBColorSpace`), `normalMap`, and `roughnessMap` with repeat wrapping.
  - Active floors: `stone_tiles_02` (1K) in `CentralHub.tsx:169-177`, `AIRealm.tsx:188-196`, `OtherRealms.tsx:396-404`.
  - Active runway: `dark_wooden_planks` (1K) in `OtherRealms.tsx:234-242` (`creative-realm`).
  - IBL: `SafeHDRI` mounts Drei `<Environment files={...} />` using `kloppenheim_06_puresky_1k.hdr` and `studio_small_09_1k.hdr`.
  - GLTF props (`marble_bust_01`, `brass_vase_01`, `potted_plant_02`) carry baked 1K PBR textures (note: `brass_vase_01` includes `arm_1k.jpg`).
- **Gaps:**
  - `SafePBRMaterial` omits `anisotropy` (causes grazing-angle blur on plaza floors), omits `aoMap`/`metalnessMap`/`normalScale`, and hardcodes `roughness={0.85}` (multiplying the roughness map).
  - Structural walls, columns, portals, and pedestals use untextured solid-color `meshStandardMaterial`.
  - Zero `MeshPhysicalMaterial` (clearcoat, transmission/refraction, sheen, iridescence).
  - Shadows are disabled on `<Canvas>` despite `receiveShadow` on `CentralHub.tsx:167`.

### 5. Emissive maps & emissive lighting — `PARTIALLY IMPLEMENTED`
- **Evidence:** Uniform `emissive` + `emissiveIntensity` appear across monument octahedrons, arch trim/keystones, exhibit frames, Victor/human stand-in collars, and island rocks. Local `pointLight`s simulate spill light (`CentralHub.tsx:162-163`, `ArchPortal.tsx:100`, `AIRealm.tsx:45,62,79,98`).
- **Gaps:** Zero `emissiveMap` textures (no rune circuits, glowing architectural windows, or display screens with mapped artwork). No HDR Bloom post-process pass.

### 6. Volumetric fog & light shafts — `MISSING`
- **Evidence:** Distance-based `<fog attach="fog" args={[color, near, far]} />` in each scene. The spire beams (`CentralHub.tsx:213-220`, `AIRealm.tsx:222-225`) are static hollow cylinders with `meshBasicMaterial` (`opacity: 0.14` / `0.26`).
- **Gaps:** No custom Fresnel/gradient fade shader, no animated noise scroll, no soft depth intersection, no height fog, no screen-space radial god rays.

### 7. Rain particles & environmental particles — `PARTIALLY IMPLEMENTED`
- **Evidence:**
  - `CentralHub.tsx:58-67,312-325`: `dustPositions` (`Float32Array`, 120 low / 280 med+high) rendered via static `<points>` + `pointsMaterial` using `getSoftParticleTexture()`.
  - `OpeningCinematic.tsx:27-36,90-103`: 220 static ambient particles.
  - `TwilightBackdrop.tsx:68-78,125-131`: 320 static stars + cloud `<sprite>`s beneath floating islands.
- **Gaps:** No `useFrame` drift/turbulence, no particle shader (`size` pulse, twinkle, alpha fade), no floating particles inside `AIRealm` or any `OtherRealms`, and zero rain/mist/spark/splash systems.

### 8. Planar reflections — `MISSING`
- No planar mirror/water/floor reflection pass exists. Floors rely exclusively on HDRI IBL specular tinting.

### 9. Erosion noise & procedural terrain — `MISSING`
- No heightfield geometry or multi-octave erosion/FBM/Simplex/Perlin noise exists. `TwilightBackdrop.tsx` only applies deterministic per-vertex jitter to 11-segment cones for distant silhouette rocks.

### 10. Animated wave shaders — `MISSING`
- Zero custom GLSL (`ShaderMaterial` / `RawShaderMaterial` / `onBeforeCompile`) exists in `src/`. Portal energy curtains (`ArchPortal.tsx:85-97`), crystal beams, and exhibit screens are all static basic/standard materials.

### 11. Atmospheric scattering — `MISSING`
- `TwilightBackdrop.tsx:46-66` paints a 4×512px 2D linear gradient onto a `CanvasTexture` mapped to an 88m sphere (`depthWrite={false}`, `fog={false}`). Distant floating islands manually lerp hex colors toward `horizon`. No physically based sky scattering or dynamic sun/moon disc exists.

### 12. Motion blur — `MISSING`
- No velocity buffer, camera/object blur pass, or temporal accumulation shader exists.

### 13. Colour grading — `MISSING`
- No post-processing composer, LUT (`LUTPass`), custom tone-mapping curve, exposure tuning, vignette, or cinematic color-grading pipeline exists.
