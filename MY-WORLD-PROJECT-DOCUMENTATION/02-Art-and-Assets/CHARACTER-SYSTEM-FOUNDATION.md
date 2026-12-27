# Character system foundation

## Initial cast

Four primary agent characters:
- Victor — personal guide and coordinator.
- Yuvi — personal assistant system.
- Thalos — business intelligence and operations-oriented system.
- Orion — financial management platform assistant associated with Tradosphere.

Supporting teams are planned architecturally but are not part of the initial character-design task. Shlok will provide role/personality details later.

## Character design direction

The primary characters are inspired by Shlok's appearance, with related facial identity across alternate versions. Each can have distinct clothing, silhouette, posture, accessories, voice and presentation appropriate to its system. Male and female supporting variants may be added later; no supporting cast should be invented or finalized in this phase.

## Data-driven character definition

Each character record should support:
- `id`
- `displayName`
- `systemId`
- `roleSummary`
- `personalityProfileRef`
- `modelAssetRef`
- `animationSetRef`
- `voiceProfileRef` (optional)
- `publicCapabilities`
- `conversationPolicy`
- `serviceStatus`
- `interactionHandler`
- `permissionsProfile`
- `fallbackContentRef`

## Presentation states

- Idle.
- Notice visitor.
- Turn / look toward visitor.
- Welcome gesture.
- Listening.
- Thinking.
- Speaking.
- Demonstration active.
- Unavailable / offline.
- Farewell.

## Character versus service

The 3D model and animation do not prove that an AI service is connected. The character's service status must be supplied by the application and displayed honestly.

## Future team support

The system must allow each agent to have a team roster with role, gender presentation, visual variant, personality reference and status. Keep team slots empty or marked “future team member” until Shlok supplies the actual roles and designs.
