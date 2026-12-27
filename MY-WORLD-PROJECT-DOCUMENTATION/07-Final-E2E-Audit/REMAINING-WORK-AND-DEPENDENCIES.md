# REMAINING WORK & DEPENDENCIES (Prioritized)

## P0 — Quick Pre-Release Polish (No Owner Input Needed)
1. **Fix `BUG-01`:** Rotate `RiggedWebXRHand.tsx` Y-axis so the palm faces the visitor camera and re-capture `02-cinematic-opening.png`.
2. **Fix `BUG-02`:** Add inline SVG favicon in `index.html` (clears the 2 minor `/favicon.ico` `404` logs).
3. **Optional `BUG-03`:** Slightly widen Workshop inner/outer spacing for entrance-angle readability.

## P1 — Owner Content & Decisions Required (Blocks Public Launch)
1. **Shlok's verified content (`P2-OWNER-CONTENT-REQUIREMENTS.md`):** CV PDF, public email, LinkedIn, bio, story/philosophy, exact `B.Com` & `Performing Arts` details, work experience, business case summaries, creative media, project screenshots.
2. **Agent personalities (`P2-AGENT-PERSONALITY-TEMPLATES.md`):** Final tone/roles/boundaries for Victor, Yuvi, Thalos, Orion.
3. **Open Decisions (`P2-DECISION-REGISTER.md`):**
   - `D-014` Yuvi public positioning
   - `D-015` Victor `retargeted_animations.glb` provenance/compression
   - `D-016` Tradosphere (`Orion`, `TWM-App`) & JFS permissions
   - `D-017` Git repo, Vercel project & custom domain

## P2 — Cross-Device QA & Optional Live AI
1. Run physical Android Chrome, Firefox, Safari/iOS WebKit, forced WebGL-off fallback, and NVDA/VoiceOver screen-reader QA.
2. If opting into **Limited Live Public AI** (instead of `$0` Grounded Demo MVP): add server-side API key, distributed KV rate limiter, CORS allow-list, hard monthly spend cap, and prompt-injection tests.

## Stage 10 — Production Deployment (Last)
Blocked until P0 polish, P1 content/decisions, P2 preview QA, and explicit owner approval are complete.
