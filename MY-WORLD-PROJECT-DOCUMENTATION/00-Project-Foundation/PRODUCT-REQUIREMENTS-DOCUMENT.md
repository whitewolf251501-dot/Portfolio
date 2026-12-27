# Product requirements document (PRD)

## 1. Product summary

MY WORLD is an immersive personal portfolio website with a first-person 3D experience and an equivalent compact portfolio interface. It presents Shlok Pandya's story, skills, work, projects, AI systems and creative interests through seven explorable destinations.

## 2. Goals

- Make the portfolio memorable without obscuring its professional purpose.
- Present technology and business work as the primary professional focus.
- Show creative disciplines—dance, fashion, drama and music—as an additional dimension.
- Let visitors inspect projects and understand their actual status.
- Let visitors meet and ask limited questions of the four primary AI agents.
- Make CV, contact and key information available in a few clicks.
- Work across desktop and mobile with adaptive rendering.

## 3. Non-goals for initial release

- A multiplayer world.
- User-generated worlds or public character creation.
- A public agent marketplace.
- Unrestricted access to the owner's personal agent or business tools.
- Public access to private client records or production data.
- A full game progression system, combat, inventory economy or complex quests.
- Designing all supporting team characters before the four primary agents are established.
- Building replacement versions of existing agents before their repositories and services are audited.

## 4. Primary users and needs

| User | Need | Fastest route |
|---|---|---|
| Recruiter | Understand profile, skills, experience and CV | Compact mode / Archives |
| Potential client | Understand services, proof of work and contact | Business District / Workshop |
| Founder or collaborator | Understand interests, projects and collaboration fit | Origin / Workshop / Contact |
| Technology enthusiast | Explore AI systems and demos | AI Realm |
| Casual visitor | Enjoy a short memorable experience | Intro + guided tour |
| Time-constrained visitor | Avoid game controls | Compact mode |

## 5. Functional requirements

### FR-01 Entry and loading
- Show a branded loading state with progress where feasible.
- Load essential content first; stream optional 3D assets.
- Provide a skip-intro control and a compact-mode entry.
- Recover gracefully if WebGL or a required 3D feature is unavailable.

### FR-02 Opening cinematic
- Deliver the signature particle-hand countdown and glass-break sequence.
- Support skip, replay from settings and reduced-motion alternative.
- Never block access to content due to cinematic asset or audio failure.

### FR-03 First-person navigation
- Desktop: WASD movement, mouse look, Space jump, Shift run, E interact, Esc pause.
- Mobile: virtual joystick, swipe camera, jump/run controls and contextual interact button.
- Provide sensitivity and invert-look options where practical.
- Prevent accidental scrolling while the player is actively controlling the scene.

### FR-04 Central hub
- Present seven clearly identifiable destinations.
- Include Victor's welcome interaction, guided tour and free exploration.
- Include a map, current-location indicator and return-to-hub route.
- Show destination title and concise description on approach.

### FR-05 Environments
- Each of the seven destinations has a distinct visual identity and a defined information purpose.
- All destinations provide a clear exit/return path.
- Essential information is available without solving puzzles.

### FR-06 Interactable objects
- Objects show an interaction affordance when in range.
- E/tap opens a panel, dialogue or transition appropriate to the object.
- Interactions must be keyboard and touch accessible.
- No object should imply a capability that does not exist.

### FR-07 Agent conversations
- Visitors can ask basic questions about an agent's own role, personality, responsibilities, capabilities and relevant work.
- Questions may include “What do you do?”, “How are you different from Victor?”, “What kind of work do you help with?” and “What can I try here?”
- Responses are grounded in approved public descriptions and configured capabilities.
- If live AI is unavailable, show a clearly labelled scripted demonstration or offline state.
- Public visitor conversations do not gain access to private memory, owner tools or client records.

### FR-08 Project information
- Project pages show purpose, role/contribution, status, selected technology and verified evidence.
- Clearly distinguish live, prototype, experiment, archived and planned.
- Use screenshots or demos only when approved and available.

### FR-09 Compact portfolio
- Provide About, Skills, Projects, AI Systems, Experience, Education/Creative Background, CV and Contact.
- Use the same underlying content as immersive mode.
- Offer a persistent switch between modes.
- Must be responsive and usable without WebGL.

### FR-10 Accessibility and preferences
- Reduced motion.
- Mute and volume controls.
- Readable UI scale and contrast.
- Keyboard navigation for all essential UI.
- Pause and exit.
- Avoid flashing effects and motion that cannot be stopped.

### FR-11 Contact and external links
- Contact actions open verified external destinations.
- CV download must use a maintained file.
- External links are clearly labelled.

### FR-12 Analytics
- Collect only privacy-respecting aggregate events needed to understand navigation and performance.
- Avoid logging conversation contents by default.
- Provide consent/notice appropriate to the chosen analytics implementation and applicable law.

## 6. Non-functional requirements

- Responsive layout and device-aware quality.
- Progressive loading and compressed assets.
- Stable frame rate on target devices, with quality degradation rather than failure.
- No secrets in client bundles.
- Secure server-side AI calls.
- Clear error, offline and loading states.
- Search-engine-readable compact content.
- Maintainable content and character configuration.
- Asset licenses recorded before publication.

## 7. Success measures

Initial targets to validate during testing:
- A first-time visitor can find the CV and contact route within 10 seconds in compact mode.
- A first-time visitor can identify the seven destinations without explanation.
- Intro can be skipped immediately.
- Guided tour can be completed or exited without confusion.
- All important content remains available if 3D fails.
- No public path exposes private data or credentials.
- Agent claims match the actual public capability configuration.
- Performance meets the device tiers defined in the testing strategy.

## 8. Open decisions

- Final agent personalities, role descriptions and conversation style: supplied by Shlok later.
- Final live/demo status of each agent: verify through repository and service audit.
- Domain, hosting and analytics provider: choose during foundation/deployment.
- Exact asset library and licenses: select during Stage 02.
- Final content, CV and project evidence: verify before release.
