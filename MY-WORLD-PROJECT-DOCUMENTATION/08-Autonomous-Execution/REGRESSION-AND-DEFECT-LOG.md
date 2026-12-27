# REGRESSION & DEFECT LOG

| ID | Status | Summary | Verification |
|---|---|---|---|
| `BUG-01` | **Mitigated / Re-verify on GPU** | WebXR hand bounding box confirmed `[0.077, 0.212, 0.146]`, rotation set to `[0, Math.PI * 0.5, 0]`, `dt` clamp `0.15` | Headless SwiftShader screenshot advances slowly; confirm palm close-up on hardware GPU |
| `BUG-02` | **FIXED & VERIFIED** | Added `public/favicon.svg` + `<link rel="icon">` in `index.html` | `CONSOLE_ERRORS: 0 []` in Playwright |
| `BUG-03` | **FIXED / IMPROVED** | Widened Workshop inner/outer semicircular arcs (`r=6.2` / `11.8`) | `evidence/fixed-10-workshop.png` |
| P0-01..09 | **NO REGRESSIONS** | Tour, dialogue isolation, drag guard, collisions, 10 projects, Compact skills, touch hook, local API JSON, accessible dialogs | Unit + build + HTTP verified |
