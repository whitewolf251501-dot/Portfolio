# P2 — Owner Identity & Portfolio Content Requirements

**Date:** 2026-12-27  
**Status:** Preparation Template — **Do NOT publish any `[MISSING]` or `[CONFIRM]` field until approved by Shlok.**  
**Rule:** Zero fabricated facts, dates, institutions, metrics, client names, or achievements.

---

## 1. Identity & Profile (`The Origin` / Compact `#about`)

| Field | Current Value on File | Verification Status | Owner Action Needed |
|---|---|---|---|
| Display Name | `Shlok Pandya` *(note: prompt typo "Shhlok" — confirm exact public spelling)* | Confirmed in docs | Confirm spelling |
| Public Headline / Title | `Technologist · AI Systems Builder · Creative` *(draft)* | Draft | Approve or replace |
| Public City / Location | `Ahmedabad, Gujarat` *(inferred from Yugantar Growth docs)* | **Needs confirmation** | Confirm whether to display city/country publicly |
| Short Bio (2–3 sentences) | `[MISSING]` | Missing | Provide final visitor-facing bio |
| Long Story / Philosophy | `[MISSING]` | Missing | Provide narrative for The Origin |
| Profile Photo / Portrait | `[MISSING]` | Missing | Supply approved image (optional) |

---

## 2. Education (`Archives` / Compact `#cv`)

> Items mentioned in prompt ("B.Com", "Performing Arts") are **NOT** treated as verified dates/institutions/completed degrees until Shlok confirms exact wording.

| Program / Field | Institution | Years | Status (Completed / Ongoing) | Verification |
|---|---|---|---|---|
| B.Com *(user-mentioned)* | `[MISSING]` | `[MISSING]` | `[CONFIRM]` | **Unverified — confirm details** |
| Performing Arts *(user-mentioned)* | `[MISSING]` | `[MISSING]` | `[CONFIRM]` | **Unverified — confirm details** |
| Any other degrees / B.Pharm *(note: `D:\Pharmacy` exists on disk — do not assume)* | `[MISSING]` | `[MISSING]` | `[CONFIRM]` | **Unverified — do not publish** |
| Certifications | `[MISSING]` | `[MISSING]` | `[CONFIRM]` | Provide only verified certificates |

---

## 3. Work Experience, Business Experience & Achievements

| Field | Current Status | Owner Action Needed |
|---|---|---|
| Employment / Roles & Dates | `[MISSING]` | Provide titles, organizations, dates, and public-safe descriptions |
| Yugantar Growth role & public framing | Referenced across `Thalos` / `Yuvi` repos | Confirm public title, founding date, and what metrics (if any) are verified |
| Business Experience (Ops, Sales, Client Relations, Recruitment, SEO, Marketing, Lead Gen) | Generic capability descriptions in `portfolio.ts` | Provide verified case examples without private client data |
| Verified Achievements / Milestones | `[MISSING]` | Provide factual milestones only |
| Downloadable CV (PDF) | `[MISSING]` (**Release Blocker**) | Supply final maintained PDF file |

---

## 4. Public Links & Contact (`Contact Gateway`)

| Channel | Current Value | Verification Status | Owner Action Needed |
|---|---|---|---|
| Public Email | `[MISSING]` (**Release Blocker**) | Missing | Provide public contact email |
| LinkedIn URL | `[MISSING]` | Missing | Provide verified LinkedIn URL |
| GitHub (Personal) | `https://github.com/whitewolf251501-dot` | Verified remote | Confirm public display |
| GitHub (Org / Agency) | `https://github.com/yugantargrowth-cmyk` | Verified remote | Confirm public display |
| Custom Portfolio Domain | `[MISSING]` | Missing | See `D-017` |

---

## 5. Creative Portfolio (`Creative Realm`)

| Discipline | Required Owner Material | Status |
|---|---|---|
| Dance | Short description + approved photos/clips/links | `[MISSING]` |
| Fashion | Short description + approved photos/clips/links | `[MISSING]` |
| Drama | Short description + approved photos/clips/links | `[MISSING]` |
| Music | Short description + approved audio/video/links | `[MISSING]` |

---

## 6. Project Exhibition Media & Permissions (`The Workshop` / Compact `#projects`)

All 10 projects currently displayed in both Workshop and Compact Mode are repo-verified (no screenshots yet):
- **Owner projects (confirm final copy & screenshots):** `Victor`, `Thalos`, `Yuvi`, `Yugantar Lead Generator`, `Yuvii Browser Extension`, `AI Valhalla`, `SaathScene` *(confirm public inclusion)*.
- **Client projects (explicit permission required — see `D-016`):** `Orion (Tradosphere)`, `TWM-App (Tradosphere)`, `JFS-OS & JFS-web (Jangid Furniture Studio)`.

---

## 7. P1-D Carry-Forward Technical Issues (Logged Honestly)
1. **Cinematic WebXR hand yaw orientation (`02-cinematic-opening.png`):** Hand currently shows side-edge instead of flat palm facing visitor; rotate ~`Math.PI * 0.5` on Y axis and re-verify.
2. **2 minor `404` console logs:** Add `/favicon.ico` (or inline SVG favicon in `index.html`).
3. **Physical Android GPU performance/FPS:** Not yet verified (only headless SwiftShader tested).
4. **Cross-browser verification:** Firefox and Safari/iOS WebKit not yet tested.
5. **Screen-reader walkthrough:** VoiceOver / NVDA walkthrough not yet run.
