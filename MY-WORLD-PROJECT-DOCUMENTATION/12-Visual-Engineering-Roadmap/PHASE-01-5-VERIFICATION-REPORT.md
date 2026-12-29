# MY WORLD — Phase 01.5 Verification Report

## 1. Executive Result
- **Status:** **PASS** (software-rendered verification complete; physical GPU/mobile checks remain `NOT VERIFIED`)
- **Branch:** `fix/phase-01-5-html-labels`
- **Base commit (Phase 01 checkpoint, preserved):** `3fa22aa` (`feat/visual-rendering-foundation`)
- **Main baseline (protected):** `e7820bb`
- **Working tree:** Clean after local commit
- **Scope completed:** Replaced all 6 `@react-three/drei` `<Html>` portals with a single shared projected DOM overlay (`WorldLabels.tsx`) mounted inside the main React 19 root.

## 2. Root Cause & Rejected Alternative
- **Exact root cause:** `@react-three/drei@10.7.9` `web/Html.js:154-157` removes `el` from `target` synchronously inside `useLayoutEffect` cleanup **before** calling `currentRoot.unmount()` on its separate React 19 `ReactDOM.createRoot(el)` root. On `Central Hub → AI Realm`, React 19 threw `NotFoundError: Failed to execute 'removeChild' on 'Node'` on `"✦ Victor · Velmora Commander"`.
- **Rejected alternative:** Moving `<Html>` outside `victorRef` (tested earlier) failed to eliminate the error (`mismatchCount: 1`). GPU-rendered `<Text>` sprites were deferred to avoid SDF font asset downloads and preserve identical CSS pill/Unicode styling.
- **Selected solution (Option A):** Single shared projected DOM overlay (`WorldLabelProvider` + `WorldLabel` + `WorldLabelProjector` + `WorldLabelOverlay`) inside `WorldCanvas.tsx`. Zero per-label `createRoot()`, zero per-frame React re-renders, direct `translate3d()` updates at `z-10` (cleanly below HUD `z-20` and dialogs `z-40`).

## 3. Changed Files
- **Added:** `src/experience/world/WorldLabels.tsx`
- **Modified:**
  - `src/experience/world/WorldCanvas.tsx` (wrapped with `WorldLabelProvider`, mounted `WorldLabelProjector` + `WorldLabelOverlay`)
  - `src/experience/assets/ArchPortal.tsx` (`<Html>` → `<WorldLabel>`)
  - `src/experience/environments/CentralHub.tsx` (`<Html>` → `<WorldLabel>`)
  - `src/experience/environments/AIRealm.tsx` (`<Html>` → `<WorldLabel>`)
  - `src/experience/environments/OtherRealms.tsx` (`<Html>` → `<WorldLabel>`)
- **Documentation:** `MASTER-EXECUTION-TRACKER.md`, `REMAINING-PHASES-MASTER-PROMPTS.md`, this report, and `screenshots/phase015-*`

## 4. Verification Results
| Check | Result | Notes |
|---|---|---|
| Remaining `<Html>` usages in `src/` | **0** (only doc comment in `WorldLabels.tsx`) | Verified via grep |
| `npm run typecheck` | **PASS** | 0 errors |
| `npm run build` | **PASS** (`16.08s`) | `r3f-*.js` **shrank `7.79 kB`** (`546.53` → `538.74 kB`); `index-*.js` `107.46 kB` / `30.05 kB` gzip; `WorldCanvas-*.js` `156.93 kB` / `49.96 kB` gzip |
| `npm test` | **13/13 PASS** | All unit, invariant, API security, and license checks pass |
| `diag-rc.mjs` (`Node.prototype.removeChild` probe) | **PASS** | `mismatchCount: 0`, `log: []`, `errs: []` |
| Multi-realm browser capture (`capture.mjs`) | **PASS** | `consoleErrors: []`, `pageErrors: []`, `failedRequests: []` across Entry → Hub → AI Realm → Workshop → Mobile Compact |
| Physical desktop GPU & mobile | **`NOT VERIFIED`** | Pending owner LAN test |

## 5. Visual Evidence (`screenshots/`)
- `phase015-02-central-hub.png` — Portal labels + `✦ Victor · Velmora Commander` cleanly rendered directly above Victor's avatar (even better visibility than before)
- `phase015-03-ai-realm.png` — `THE AI REALM · 4 Distinct Systems`, `Victor`, `Yuvi` badges crisp and aligned
- `phase015-04-workshop.png` — All 10 exhibit labels + header + return prompt properly projected

## 6. Performance Note (SwiftShader Software Rendering — NOT Real GPU)
- Hub: `1.21` FPS (`usedHeapMB: 40`), AI Realm: `0.79` FPS (`51`), Workshop: `1.13` FPS (`68`).
- Notable observation: `gl.info.memory.geometries` rose across sequential realm switches in this single run (`154` → `301` → `390`) — worth auditing geometry disposal in Phase 03/07 (pre-existing Three/R3F behavior, unrelated to DOM label projection).

## 7. Rollback
```powershell
git checkout feat/visual-rendering-foundation
git branch -D fix/phase-01-5-html-labels
npm run build
```
*(Phase 01 checkpoint `3fa22aa` and `main` `e7820bb` remain completely untouched.)*

## 8. Gate Status & Next Step
- **Push / Merge / Deploy:** None performed.
- **Phase 02:** Not started.
- **Owner decisions required:**
  1. Confirm physical-device LAN validation results for Phase 01 / Phase 01.5.
  2. Approve merging `fix/phase-01-5-html-labels` (and Phase 01 `3fa22aa`) when ready, or authorise proceeding to **Phase 02 — Custom GLSL Atmosphere, Animated Portals & Volumetric Light Shafts**.
