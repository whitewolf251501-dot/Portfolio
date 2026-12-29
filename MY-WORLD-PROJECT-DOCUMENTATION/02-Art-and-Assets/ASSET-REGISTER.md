# Asset Register & License Checklist (P1-A Updated)

**Last Updated:** 2026-12-27  
**Policy:** No asset is labelled approved or downloaded without individual license verification and binary validation. No Blender custom modelling dependency. Do not redistribute raw Mixamo files.

---

## 1. Downloaded & Validated Local Assets (`public/assets/`)

**Total on disk:** 38 files (incl. license/readme docs) · **11.52 MB** · All binary headers (`glTF`, `#?RADIANCE`, `JPEG`, `RIFF/WAV`, `JSON`, `BIN`) validated on 2026-12-27.  
**Integration status:** **Downloaded & Validated — NOT yet wired into R3F scenes** (scene integration belongs to P1-B/P1-C).

| Asset ID | Local Path | Creator | Source URL | Format | Size | Verified License (File Checked) | Attribution | Redistribution | Intended Environment | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| `AST-HAND-01R` | `public/assets/hand/generic-hand-right.glb` | Amazon / WebXR Contributors | `https://github.com/immersive-web/webxr-input-profiles` | `.glb` | `91.8 KB` | **MIT** (`packages/assets/LICENSE.md` saved locally) | Keep MIT notice | Yes | Opening Cinematic (right hand) | **Downloaded & Validated** |
| `AST-HAND-01L` | `public/assets/hand/generic-hand-left.glb` | Amazon / WebXR Contributors | `https://github.com/immersive-web/webxr-input-profiles` | `.glb` | `92.4 KB` | **MIT** (`packages/assets/LICENSE.md` saved locally) | Keep MIT notice | Yes | Opening Cinematic (alt/left hand) | **Downloaded & Validated** |
| `AST-CHAR-04` | `public/assets/characters/robot-expressive.glb` | Tomás Laulhé (Quaternius), mod. Don McCurdy | `https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf/RobotExpressive` | `.glb` | `453.1 KB` | **CC0 1.0** (`ROBOT-README.md` saved locally) | Optional (credit appreciated) | Yes | AI Realm test rig (idle/wave/talk/dance clips) — **NOT final likeness** | **Downloaded & Validated** |
| `AST-HDRI-01` | `public/assets/textures/kloppenheim_06_puresky_1k.hdr` | Greg Zaal, Jarod Guest | `https://polyhaven.com/a/kloppenheim_06_puresky` | `.hdr` (1K) | `1,145.7 KB` | **CC0 1.0** (Poly Haven) | Optional | Yes | Central Hub & Outdoor Realms IBL/sky | **Downloaded & Validated** |
| `AST-HDRI-02` | `public/assets/textures/studio_small_09_1k.hdr` | Sergej Majboroda | `https://polyhaven.com/a/studio_small_09` | `.hdr` (1K) | `1,577.4 KB` | **CC0 1.0** (Poly Haven) | Optional | Yes | Opening Cinematic glass & AI Realm reflections | **Downloaded & Validated** |
| `AST-TEX-01` | `public/assets/textures/stone_tiles_02_{diff,nor_gl,rough}_1k.jpg` | Charlotte Baglioni | `https://polyhaven.com/a/stone_tiles_02` | `.jpg` (1K PBR) | `2,116.6 KB` total | **CC0 1.0** (Poly Haven) | Optional | Yes | Central Hub, Archives, Origin stone flooring | **Downloaded & Validated** |
| `AST-TEX-02` | `public/assets/textures/dark_wooden_planks_{diff,nor_gl,rough}_1k.jpg` | Amal Kumar | `https://polyhaven.com/a/dark_wooden_planks` | `.jpg` (1K PBR) | `1,986.0 KB` total | **CC0 1.0** (Poly Haven) | Optional | Yes | Creative Realm runway, Origin, Archives | **Downloaded & Validated** |
| `AST-PROP-01` | `public/assets/props/marble_bust_01/` (`.gltf`, `.bin`, 3 textures) | Rico Cilliers | `https://polyhaven.com/a/marble_bust_01` | `.gltf` (1K) | `877.2 KB` total | **CC0 1.0** (Poly Haven) | Optional | Yes | Archives / Origin / Creative Realm exhibit prop | **Downloaded & Validated** |
| `AST-PROP-02` | `public/assets/props/brass_vase_01/` (`.gltf`, `.bin`, 3 textures) | Rico Cilliers | `https://polyhaven.com/a/brass_vase_01` | `.gltf` (1K) | `822.5 KB` total | **CC0 1.0** (Poly Haven) | Optional | Yes | Origin / Business District / Hub accent prop | **Downloaded & Validated** |
| `AST-ENV-04` | `public/assets/environments/potted_plant_02/` (`.gltf`, `.bin`, 6 textures) | Rico Cilliers | `https://polyhaven.com/a/potted_plant_02` | `.gltf` (1K) | `2,572.9 KB` total | **CC0 1.0** (Poly Haven) | Optional | Yes | Hub, Business District, Origin nature accent | **Downloaded & Validated** |
| `AST-AUD-01` | `public/assets/audio/ui_{click,confirm,open,select}_001.wav` | Kenney (`www.kenney.nl`) | `https://github.com/Calinou/kenney-interface-sounds` (mirror of Kenney Interface Sounds 1.0) | `.wav` | `59.1 KB` total | **CC0 1.0** (`KENNEY-INTERFACE-LICENSE.md` saved locally) | Optional | Yes | UI clicks, portal select, modal open/confirm | **Downloaded & Validated** |

---

## 2. Held / Missing / Shortlisted Assets (Not Downloaded)

| Asset ID | Category | Item / Source | Status | Reason / Blocker |
|---|---|---|---|---|
| `AST-CHAR-01` | Character (Wolf) | Victor `public/assets/characters/victor-wolf.glb` (from `D:\Victor\apps\web\public\retargeted_animations.glb`, SHA-256 `9FC3355C...8E4A`) | **Approved by Owner (`D-015`, 2026-12-29)** | Owner confirmed redistribution rights (`D-015`) on 2026-12-29; web-optimized via `@gltf-transform/cli` (`meshopt` + `webp`). |
| `AST-CHAR-02` | Human Characters | Mixamo rigged humanoids & idle/wave/talk/listen clips (`https://www.mixamo.com`) | **Missing / Blocked** | Requires Shlok's Adobe login & final character likeness/clothing direction; raw `.fbx` redistribution prohibited. |
| `AST-ENV-05` | Architecture / Portals | Modular architectural arches, pillars, tech consoles, furniture kits (e.g., Kenney City/Space/Furniture CC0 packs) | **Missing** | Needs selective download & `.glb` conversion/sourcing in a follow-up asset pass or procedural assembly paired with downloaded PBR textures. |
| `AST-AUD-02` | Audio Ambience & Foley | Continuous ambient realm drones, footsteps, glass-shatter WAV/OGG | **Missing** | Procedural Web Audio synth covers MVP UI/cinematic ticks & shatter; licensed ambient audio loops still to be sourced. |
| `AST-MEDIA-01` | Portfolio Media | Project screenshots, Tradosphere/JFS approved visuals, Creative Realm photos/video (dance/fashion/drama/music) | **Missing / Blocked** | Pending Shlok's uploads and client permissions (`D-016`). |

---

## 3. Notes & Next Steps (Not Started in P1-A)
- **Scene integration (P1-B/P1-C):** Wire `kloppenheim_06_puresky_1k.hdr` / `studio_small_09_1k.hdr` into `<Environment>`, swap procedural hand for `generic-hand-right.glb`, apply `stone_tiles_02` & `dark_wooden_planks` PBR maps to floors/runways, place `marble_bust_01` / `brass_vase_01` / `potted_plant_02`, and wire `ui_*.wav` into `soundEngine.ts`.
- **Keep lazy-loaded:** Never load all 11.52 MB at initial page load; load HDRIs/textures/models only after entering 3D mode (and per realm).
