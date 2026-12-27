# MY WORLD — Shlok Pandya
## Project documentation pack

**Document set:** Product, experience, world design, AI ecosystem, architecture, delivery missions and quality  
**Version:** 1.0 — 27 December 2026  
**Status:** Foundational specification; implementation details are subject to repository and service audits.

MY WORLD is an unusually large, immersive personal portfolio: a first-person, explorable 3D world that presents Shlok Pandya, his work, projects, AI systems and creative interests. It is still a **personal portfolio**, not a public SaaS platform. Its ambition is in the depth and quality of the experience, not in turning the portfolio into a product that visitors must learn to operate.

A visitor may explore the full world, follow a guided tour, or use a compact conventional portfolio interface to reach the same essential information quickly.

## Decisions captured

- First-person visitor perspective; visitors are not asked to play as Shlok.
- Cinematic opening sequence, skippable and with a reduced-motion alternative.
- A central hub connects seven destination realms.
- Free exploration is the default; a short optional guided tour is available.
- Victor is the welcome guide and personal agent.
- Victor, Yuvi, Thalos and Orion each have a distinct environment and identity.
- Visitors can ask each agent basic questions about its own role, personality, capabilities and relevant work. The final character personalities and role definitions will be supplied by Shlok later.
- Public interaction is limited, safe and demonstrative. It is not unrestricted access to private tools, data or agent operations.
- Supporting team characters are intentionally deferred. The character system must support them later without requiring them in the first release.
- The primary product direction is a personal portfolio, not a standalone multi-tenant platform.
- A compact, non-game portfolio mode must make the content accessible without 3D navigation.
- Prebuilt assets are preferred. Do not make Blender or custom modelling a dependency.
- Adaptive quality and device-appropriate controls are required.

## How to read this pack

1. Start with `00-Project-Foundation/PROJECT-VISION.md` and the PRD.
2. Read the experience and world documents before implementing scenes.
3. Read the AI documents before connecting real agent services.
4. Follow the ten-stage roadmap and mission files in order, while allowing audited existing projects to change dependencies.
5. Treat every status marked **TBD**, **proposed**, or **to verify** as an open decision, not a completed capability.

## Truth and evidence policy

This documentation describes the intended experience. It does not claim that every feature, agent, integration, animation, asset or backend is already implemented. Before publishing claims about a project, inspect its repository, deployed application and actual service connections. Use synthetic demo data where private or client information could otherwise appear.

## Folder map

- `00-Project-Foundation/` — vision, PRD, scope, glossary.
- `01-UX-and-World-Design/` — journeys, map, hub, movement, navigation, accessibility.
- `02-Art-and-Assets/` — art direction, object catalogue, character architecture, animation, audio, sourcing.
- `03-AI-Ecosystem/` — AI Realm, four system briefs, interaction and orchestration.
- `04-Technical-Architecture/` — frontend, backend, data, security, deployment.
- `05-Development-Missions/` — ten stages, broken into missions.
- `06-Execution-and-Quality/` — tracking, acceptance, testing, risks, decisions, future expansion.

## Suggested first milestone

A visitor can load the site, skip or watch the intro, arrive at the central hub, move in first person, discover the seven gateways, meet Victor, enter the AI Realm, learn about the four systems, and switch to a compact portfolio mode at any time. Agent conversations initially use a safe, clearly labelled demo or a limited live connection only after the relevant service is audited and secured.
