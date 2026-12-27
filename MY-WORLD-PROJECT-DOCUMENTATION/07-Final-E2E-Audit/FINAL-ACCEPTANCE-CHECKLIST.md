# FINAL ACCEPTANCE CHECKLIST (Release Gate)

Stage 10 production deployment may proceed **ONLY** when every unchecked item below is verified:

- [x] TypeScript compilation passes (`npm run typecheck`, `0` errors)
- [x] Production Vite build passes with lazy-loaded 3D chunks
- [x] Zero secrets/API keys in client bundle, `src/`, or `api/`
- [x] All 9 P0 functional fixes verified without regression
- [x] Local `/api/*` endpoints return real JSON with proper HTTP codes (`200`/`404`/`405`)
- [x] Automated desktop & mobile viewport Playwright checks pass (`21/21`)
- [x] All downloaded assets have verified individual license files on disk
- [ ] `BUG-01` fixed: cinematic hand palm clearly faces camera in screenshot
- [ ] `BUG-02` fixed: `0` console `404` errors (`/favicon.ico` resolved)
- [ ] Verified **CV PDF**, **public email**, **LinkedIn URL**, **final bio**, **education**, and **experience** populated
- [ ] Creative Realm & Workshop approved media/screenshots populated
- [ ] Decisions `D-014`, `D-015`, `D-016`, `D-017` explicitly confirmed by Shlok
- [ ] Final agent personalities supplied (or provisional labels explicitly accepted for MVP)
- [ ] Git repository initialized, pushed, and linked to Vercel preview environment
- [ ] Preview deployment verified on physical Android, desktop Firefox, and Safari/iOS WebKit
- [ ] Screen-reader & keyboard-only focus walkthrough verified
- [ ] Explicit Shlok approval to promote preview → production
