# FEATURE VERIFICATION MATRIX (Deduplicated N = 40)

Categories: **(A)** Verified Working · **(B)** Partial / Incomplete · **(C)** Exists / Not Connected · **(D)** Planned / Never Started · **(E)** Blocked / Unverifiable · **(F)** Broken / Regressed · **(G)** Out of Scope / Deferred by Owner.

| ID | Feature / Requirement | Class | Exact File(s) / Endpoint | Verification Evidence | Gap / Action |
|---|---|---|---|---|---|
| F-01 | Entry screen (`Enter` / `Skip` / `Compact 2D`) | **(A)** | `src/components/EntryScreen.tsx` | `01-entry-desktop.png`, `16-mobile-entry.png`, `1313 ms` | None |
| F-02 | WebGL fallback & ErrorBoundary | **(B)** | `src/accessibility/webgl.ts`, `WorldCanvas.tsx` | Code inspected; build PASS | Forced WebGL-off test NOT run |
| F-03 | Opening void particles (soft circular orbs) | **(A)** | `OpeningCinematic.tsx`, `softParticleTexture.ts` | `02-cinematic-opening.png` | None |
| F-04 | Rigged WebXR hand orientation & palm visibility | **(F)** | `src/experience/assets/RiggedWebXRHand.tsx` | `02-cinematic-opening.png` shows side edge | Adjust Y-axis rotation & re-capture |
| F-05 | Skeletal 5→4→3→2→1→fist & punch/shatter choreography | **(B)** | `OpeningCinematic.tsx`, `RiggedWebXRHand.tsx` | Joint names verified from GLB; compiled | Visual frame-by-frame capture pending |
| F-06 | Skip intro / replay / reduced motion | **(A)** | `HudOverlay.tsx`, `PauseSettingsModal.tsx`, `OpeningCinematic.tsx` | QA pass `Skip Intro` -> Hub | Replay visual check optional |
| F-07 | Central Hub arrival, monument & unobstructed sightline | **(A)** | `CentralHub.tsx` | `03-central-hub.png` | None |
| F-08 | Seven visible destination gateways & sightline strips | **(A)** | `CentralHub.tsx`, `destinations.ts` | `03-central-hub.png`, all 7 loaded in QA | None |
| F-09 | Pointer-drag vs. click guard (6px threshold) | **(A)** | `pointerGuard.ts` + 3 scenes | Node assert (`5px=false, 7px=true`) | None |
| F-10 | Obstacle collision + outer arena clamp | **(A)** | `collision.ts`, `FirstPersonController.tsx` | Node assert (`>= 2.54m` push-out) | Fine-tune live walkfeel on device |
| F-11 | Desktop WASD / Jump / Run / Pointer lock (`KeyL`/dblclick) | **(B)** | `FirstPersonController.tsx` | Compiled; `KeyM`/`Esc` tested in QA | Manual drag/lock feel unverified |
| F-12 | Mobile touch joystick, Jump, Run & Swipe to look | **(A)** | `useTouchDevice.ts`, `HudOverlay.tsx` | `17-mobile-hub.png` (`390×844` `hasTouch`) | Real Android touch feel in F-34 |
| F-13 | World Map (`KeyM`) + visited state + fast travel | **(A)** | `MapOverlay.tsx` | `04-map-overlay.png`, QA `PASS` | None |
| F-14 | Guided Tour (auto-advance, Prev, Pause/Resume, Next, Exit) | **(A)** | `worldStore.tsx`, `CentralHub.tsx`, `HudOverlay.tsx` | `06-guided-tour.png`, QA `PASS` (`1/5→2/5`, Pause) | None |
| F-15 | Pause & Settings modal + Escape behavior | **(A)** | `PauseSettingsModal.tsx`, `AccessibleDialog.tsx` | `05-pause-settings.png`, QA `PASS` | None |
| F-16 | Accessible dialog semantics (`role=dialog`, `aria-modal`, focus trap) | **(B)** | `AccessibleDialog.tsx` | QA verified `role="dialog"` + `Esc` | Screen-reader NVDA/VoiceOver NOT run |
| F-17 | AI Realm 4 distinct chambers & panoramic spawn | **(A)** | `AIRealm.tsx`, `agents.ts` | `07-ai-realm.png` | Final human likenesses deferred |
| F-18 | `robot-expressive.glb` CC0 animated stand-in (`Idle`/`Wave`) | **(A)** | `AnimatedRobotAvatar.tsx` | `03-central-hub.png`, `07-ai-realm.png` | Temporary stand-in only |
| F-19 | Per-agent isolated dialogue threads (no bleed) | **(A)** | `AgentDialogueModal.tsx` | QA `PASS` (Victor→Yuvi clean) | None |
| F-20 | Honest `Demo` / `Preview` labels | **(A)** | `agents.ts`, `AgentDialogueModal.tsx`, `CompactPortfolio.tsx` | `08-agent-dialogue-victor.png` | None |
| F-21 | Local JSON API (`/api/health`, `/agents`, `POST /chat`) | **(A)** | `api/**/*.ts`, `vite-api-plugin.ts` | HTTP `200`/`404`/`405` JSON verified | Scripted demo only |
| F-22 | Live Victor AI backend connection | **(C)** | `D:\Victor` (`401` gated) | Endpoint verified `401` | Awaiting P2 decision |
| F-23 | Live Yuvi / Thalos / Orion AI backend connections | **(C)** | `yuvi` (`401`), `Thalos` (`200`), `Orion` (`530`) | External probes 2026-12-27 | Awaiting P2 decision & Orion fix |
| F-24 | Distributed rate limiting / cost budget / CORS allow-list | **(D)** | `api/public/agents/[agentId]/chat.ts` | In-memory `Map` only | Needed before live LLM |
| F-25 | Victor permission-checked cross-agent routing | **(D)** | None | Not implemented | Optional Stage 07 upgrade |
| F-26 | The Origin realm architecture & exhibits | **(B)** | `OtherRealms.tsx` | `09-origin.png` | Bio/education/philosophy pending |
| F-27 | The Workshop (all 10 projects, staggered arcs) | **(B)** | `OtherRealms.tsx` | `10-workshop.png` | Minor far-center label spacing; 0 screenshots |
| F-28 | Business District realm architecture & exhibits | **(B)** | `OtherRealms.tsx` | `11-business-district.png` | Case summaries pending |
| F-29 | Creative Realm runway, stage & props | **(B)** | `OtherRealms.tsx` | `12-creative-realm.png` | Dance/fashion/drama/music media pending |
| F-30 | Archives / Hall of Records & Contact Gateway | **(B)** | `OtherRealms.tsx` | `13-archives.png`, `14-contact.png` | CV PDF, email, LinkedIn missing |
| F-31 | Compact 2D Portfolio parity (skills, 10 projects, clean copy) | **(A)** | `CompactPortfolio.tsx`, `portfolio.ts` | `15-compact-portfolio.png`, QA `PASS` | CV/email/LinkedIn pending owner |
| F-32 | Kenney CC0 WAV audio + procedural synth fallback | **(B)** | `soundEngine.ts`, `public/assets/audio/*` | Files validated; compiled | Continuous ambience & footsteps missing |
| F-33 | Favicon asset (clean 0 console 404s) | **(F)** | `index.html`, `public/` | `LOCAL /favicon.ico: 404` | Add inline SVG favicon |
| F-34 | Physical Android GPU FPS & real touch QA | **(E)** | N/A | Only headless SwiftShader tested | Test on physical device |
| F-35 | Firefox & Safari/iOS WebKit compatibility | **(E)** | N/A | Only Chromium tested | Cross-browser QA needed |
| F-36 | Owner CV PDF, bio, education, email & LinkedIn | **(E)** | `portfolio.ts`, `P2-OWNER-CONTENT-REQUIREMENTS.md` | `null`/missing | Owner must supply |
| F-37 | Tradosphere (`Orion`, `TWM-App`) & JFS permissions (`D-016`) | **(E)** | `P2-DECISION-REGISTER.md` | Pending | Owner must confirm |
| F-38 | Victor `retargeted_animations.glb` license check (`D-015`) | **(E)** | `D:\Victor` (`13.26 MB`) | No LICENSE file adjacent | Owner must verify & compress |
| F-39 | Git repo, CI/CD, Vercel project & custom domain (`D-017`) | **(D)** | No `.git` on disk | `Test-Path .git = False` | Owner decision `D-017` |
| F-40 | Supporting 5–7 team cast & multiplayer/SaaS platform | **(G)** | `agents.ts` (empty slots) | Explicitly deferred by owner | Out of scope for MVP |

*(Totals: A=16, B=10, C=2, D=3, E=5, F=2, G=2 → **N=40**.)*
