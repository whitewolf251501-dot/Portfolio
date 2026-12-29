# MY WORLD — Existing Asset & Dependency Inventory

**Audit Date:** 2026-12-29  
**Source of Truth:** Direct filesystem listing of `public/`, `dist/`, `package.json`, and local license files.

---

## 1. NPM Dependencies (`package.json`)

### Runtime Dependencies
| Package | Version | Role in Codebase | Status / Notes |
|---|---|---|---|
| `react` | `^19.1.0` | UI runtime | Actively used |
| `react-dom` | `^19.1.0` | DOM renderer | Actively used |
| `three` | `^0.176.0` | WebGL 3D engine | Actively used (lazy-loaded chunk: `695.95 kB` raw in `dist/`) |
| `@react-three/fiber` | `^9.1.2` | React renderer for Three.js | Actively used (bundled into `r3f` chunk: `548.07 kB` raw) |
| `@react-three/drei` | `^10.0.6` | `Environment`, `useGLTF`, `useTexture`, `useAnimations`, `Html` | Actively used (same `r3f` chunk) |
| `@fontsource-variable/cinzel` | `^6.0.0` | Self-hosted display serif font | Actively used (`44.35 kB` total woff2 across 3 subsets in `dist/`) |
| `lucide-react` | `^0.511.0` | UI vector icons | Actively used |

### Implicit / Transitive Dependency Risk
- **`three-stdlib`**: Imported directly in `src/experience/assets/VictorWolfAvatar.tsx:4` and `src/experience/assets/AnimatedRobotAvatar.tsx:3`, but **not declared in `package.json`**. Works today only because `@react-three/drei` depends on it. Should be standardized to `three/examples/jsm/utils/SkeletonUtils.js` (already used in `RiggedWebXRHand.tsx:5`).

### Dev Dependencies
- `typescript ^5.8.3`, `vite ^6.3.5`, `@vitejs/plugin-react ^4.4.1`, `tailwindcss ^4.1.6`, `@tailwindcss/vite ^4.1.6`, `@types/react ^19.1.2`, `@types/react-dom ^19.1.2`, `@types/three ^0.176.0`.

### Notably Absent (Must Be Evaluated Before Adding)
- `@react-three/postprocessing` / `postprocessing` (Bloom, LUT/Color Grading, Vignette, ToneMapping, optional DepthOfField)
- `@fontsource` / additional fonts (already sufficient with Cinzel + system sans)
- Physics engines (`@react-three/rapier`, `cannon-es`) — **NOT recommended** for a portfolio showcase unless real rigid-body interactions are required.
- `vite-plugin-compression` / Draco / KTX2 / Basis decoders — relevant only if heavy GLBs or 2K textures are added.

---

## 2. Local `public/` Asset Inventory (Exact Disk Sizes)

**Verified Total under `public/`:** 39 files (incl. `favicon.ico`, `favicon.svg`, `README.md`, license docs) · **11.53 MB** (`12,092,994` bytes approx., exact sum of listed files below).

### 2.1 Textures & HDRIs (`public/assets/textures/`)
| File | Bytes | Format | License (Verified Source) | Active in `src/`? | Where Used |
|---|---:|---|---|---|---|
| `kloppenheim_06_puresky_1k.hdr` | 1,173,154 | HDR 1K | CC0 1.0 (Poly Haven, noted in `ASSET-REGISTER.md`) | **Yes** | `CentralHub`, `OtherRealms` (`origin`, `business-district`, `contact`) |
| `studio_small_09_1k.hdr` | 1,615,248 | HDR 1K | CC0 1.0 (Poly Haven, noted in `ASSET-REGISTER.md`) | **Yes** | `OpeningCinematic`, `AIRealm`, `OtherRealms` (`workshop`, `creative-realm`, `archives`) |
| `stone_tiles_02_diff_1k.jpg` | 817,710 | JPG 1K | CC0 1.0 (Poly Haven) | **Yes** | `CentralHub`, `AIRealm`, `OtherRealms` floors |
| `stone_tiles_02_nor_gl_1k.jpg` | 873,564 | JPG 1K | CC0 1.0 (Poly Haven) | **Yes** | Same |
| `stone_tiles_02_rough_1k.jpg` | 476,160 | JPG 1K | CC0 1.0 (Poly Haven) | **Yes** | Same |
| `dark_wooden_planks_diff_1k.jpg` | 701,221 | JPG 1K | CC0 1.0 (Poly Haven) | **Yes** | `OtherRealms` (`creative-realm` runway only) |
| `dark_wooden_planks_nor_gl_1k.jpg` | 658,444 | JPG 1K | CC0 1.0 (Poly Haven) | **Yes** | Same |
| `dark_wooden_planks_rough_1k.jpg` | 673,968 | JPG 1K | CC0 1.0 (Poly Haven) | **Yes** | Same |

> **Optimization note:** Raw JPGs/HDRs are uncompressed for GPU VRAM (no `.ktx2` / `.webp` yet) and `SafePBRMaterial` does not set `anisotropy`. `stone_tiles_02` + `dark_wooden_planks` total **4.20 MB** across 6 JPGs; both HDRIs total **2.79 MB**.

### 2.2 GLTF Props & Environments (`public/assets/props/`, `public/assets/environments/`)
| Asset Directory | Total Bytes | Format | License (Verified Source) | Active in `src/`? | Notes |
|---|---:|---|---|---|---|
| `potted_plant_02/` (`.gltf`, `.bin`, 6 JPGs) | 2,634,698 | GLTF + BIN + 1K JPG | CC0 1.0 (Poly Haven) | **Yes** | `CentralHub`, `AIRealm` (`yuvi`), `OtherRealms` (`origin`, `business-district`). Largest single prop (`2.51 MiB` total). |
| `brass_vase_01/` (`.gltf`, `.bin`, 3 JPGs) | 842,226 | GLTF + BIN + 1K JPG | CC0 1.0 (Poly Haven) | **Yes** | `CentralHub`, `AIRealm` (`victor`), `OtherRealms` (`origin`, `business-district`). |
| `marble_bust_01/` (`.gltf`, `.bin`, 3 JPGs) | 898,282 | GLTF + BIN + 3× 1K JPG | CC0 1.0 (Poly Haven) | **Yes** | `OtherRealms` (`origin`, `creative-realm`, `archives`). |

### 2.3 Character & Hand GLBs (`public/assets/characters/`, `public/assets/hand/`)
| File | Bytes | Format | License File on Disk | Active in Default Build? | Notes |
|---|---:|---|---|---|---|
| `robot-expressive.glb` | 463,988 | GLB | `ROBOT-README.md` (CC0 1.0, Tomás Laulhé / Don McCurdy) | **No** (component orphaned) | 14 baked clips. Still deployed in `dist/`. |
| `generic-hand-right.glb` | 94,004 | GLB | `WEBXR-ASSETS-LICENSE.md` (MIT, © 2019 Amazon) | **No** (component orphaned) | 1 skin, 0 baked clips. Still deployed in `dist/`. |
| `generic-hand-left.glb` | 94,572 | GLB | `WEBXR-ASSETS-LICENSE.md` (MIT, © 2019 Amazon) | **No** | Not imported anywhere. Still deployed in `dist/`. |
| `victor-wolf.glb` | **N/A (absent)** | — | **Unverified (`D-015`)** | **No** (gated + absent) | Listed in `.gitignore`. Do NOT commit or deploy without license verification and compression (`< 2 MB`). |

### 2.4 Audio (`public/assets/audio/`)
| Files | Total Bytes | Format | License File on Disk | Active in `src/`? |
|---|---:|---|---|---|
| `ui_click_001.wav`, `ui_confirm_001.wav`, `ui_open_001.wav`, `ui_select_001.wav` | 60,472 | WAV | `KENNEY-INTERFACE-LICENSE.md` (CC0 1.0, Kenney) | **Yes** (`soundEngine.ts`) |

---

## 3. Root-Level Unpackaged Reference Files (Not in `public/`)
- `ChatGPT Image Dec 27, 2026, 05_19_39 PM.png` (`2.77 MB`)
- `ChatGPT Image Dec 27, 2026, 05_19_58 PM.png` (`2.55 MB`)
- `ChatGPT Image Dec 27, 2026, 05_20_11 PM.png` (`2.60 MB`)
- `ChatGPT Image Dec 27, 2026, 05_20_30 PM.png` (`2.68 MB`)
- `MY-WORLD-PROJECT-DOCUMENTATION-v1.0.zip` (`55.2 KB`, gitignored)
- Note: These PNGs are design reference images in the repo root (NOT served by Vite). Their license/redistribution status is owner-supplied ChatGPT imagery; no separate license file exists in repo.

---

## 4. `dist/` Bundle Footprint (Current Build Snapshot on Disk)
| Artifact | Bytes | Notes |
|---|---:|---|
| `dist/assets/index-*.js` | 104,824 | Entry + Compact 2D + HUD shell (gzip ~25–30 kB est.; not re-run) |
| `dist/assets/index-*.css` | 39,338 | Tailwind v4 + custom theme |
| `dist/assets/WorldCanvas-*.js` | 30,949 | Lazy-loaded scene code |
| `dist/assets/r3f-*.js` | 548,072 | Lazy-loaded R3F + Drei |
| `dist/assets/three-*.js` | 695,951 | Lazy-loaded Three.js |
| `dist/assets/cinzel-*.woff2` | 44,348 | Self-hosted display font (3 subsets) |
| Static assets copied from `public/` | ~11.53 MB | On-demand via `useGLTF`/`useTexture`/`fetch` (note: unused `robot-expressive.glb` and `generic-hand-*.glb` are copied but never fetched in active runtime) |
