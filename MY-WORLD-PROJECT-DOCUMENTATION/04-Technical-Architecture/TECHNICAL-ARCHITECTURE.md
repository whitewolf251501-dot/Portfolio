# Technical architecture

## Architectural principle

Keep the portfolio experience and agent intelligence separate. The 3D world is primarily a frontend application; it does not need a backend simply to render environments, movement or scripted interactions. Secure backend services are needed for real AI conversations, protected data and owner-only operations.

## Proposed stack (subject to validation)

### Experience
- React + TypeScript.
- Three.js with React Three Fiber and Drei.
- GSAP for controlled cinematic transitions.
- Rapier only if meaningful physics is required.
- glTF/GLB assets and optimized textures.

### Backend
- Node.js + TypeScript API or serverless functions.
- Public API gateway for safe demo requests.
- Agent adapters for Victor, Yuvi, Thalos and Orion.
- Authentication only for any future owner-only control surface.
- Rate limits, budgets, logging and policy checks.

### Data
- PostgreSQL/Supabase if persistent content or sessions are needed.
- Static JSON/MD content for portfolio data where possible.
- Object storage/CDN for media.
- Existing agent data/services reused only after audit.

### Hosting
- Frontend hosting such as Vercel or equivalent.
- Backend hosting selected according to runtime, streaming and security needs.
- CDN for static assets.
- Domain, HTTPS and environment separation.

## High-level flow

`Browser → 3D/compact UI → public API → policy/rate-limit layer → agent adapter → approved agent service → response`

Portfolio content can be delivered statically. Do not add a database merely because one is available.

## Existing project reuse

Audit existing repositories and deployments before selecting final architecture. Record:
- What runs today.
- What is deployed.
- What is incomplete.
- What services are connected.
- What can be reused safely.
- What has permission to be shown publicly.
- What needs refactoring.

Do not rebuild a working agent solely to fit the portfolio.
