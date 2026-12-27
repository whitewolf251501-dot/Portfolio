# BUGS, REGRESSIONS & RISKS (Independent E2E Audit)

**Date:** 2026-12-27  
**P0 Regression Check:** All **9 / 9** previously repaired P0 defects remain **verified fixed** (no regressions detected).

## 1. Active Reproducible Defects

| ID | Severity | Defect | Affected File(s) | Observed Evidence | Impact |
|---|---|---|---|---|---|
| BUG-01 | **Medium (Visual)** | Cinematic WebXR hand faces sideways (thin edge) instead of flat palm facing visitor | `src/experience/assets/RiggedWebXRHand.tsx` | `evidence/02-cinematic-opening.png` | Weakens hero impact of opening sequence |
| BUG-02 | **Low (Console)** | Missing `/favicon.ico` produces `404` console error logs | `index.html`, `public/` | `LOCAL /favicon.ico: 404` (confirmed 2026-12-27) | Accounts for the 2 minor 404 logs in P1-D |
| BUG-03 | **Low (Layout)** | Minor horizontal proximity on Workshop center-angle labels before walking closer | `src/experience/environments/OtherRealms.tsx` | `evidence/10-workshop.png` | Readable up close; tight from exact entrance |

## 2. Active Risks

| ID | Severity | Risk | Status / Mitigation |
|---|---|---|---|
| RSK-01 | **High (Release Blocker)** | Missing CV PDF, public email, LinkedIn, final bio, education & experience | Tracked in `P2-OWNER-CONTENT-REQUIREMENTS.md` |
| RSK-02 | **High (Release Blocker)** | No Git repo, Vercel project, or domain configured | Owner decision `D-017` |
| RSK-03 | **High (Legal / Privacy)** | Tradosphere (`Orion`, `TWM-App`) & JFS permissions unconfirmed | Owner decision `D-016`; synthetic-only copy active |
| RSK-04 | **Medium (External)** | Orion live backend returns HTTP `530` | Keep honest `Preview` badge |
| RSK-05 | **Medium (Security)** | In-memory rate limiter resets on serverless cold starts | Must upgrade to distributed KV before enabling any live LLM |
| RSK-06 | **Medium (QA Gap)** | Physical Android GPU FPS, Firefox, Safari/iOS & screen-reader unverified | Run before Stage 10 approval |
| RSK-07 | **Low (Asset)** | `D:\Victor` `retargeted_animations.glb` (`13.26 MB`) lacks adjacent license file | Held per `D-015` |
