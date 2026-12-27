# Animation and visual effects

## Core animation groups

### Character
Idle breathing, gaze, head turn, welcome gesture, listening, thinking, speaking, transition and farewell.

### Environment
Slow environmental movement, distant structure drift where appropriate, water, fabric/banner motion, light cycles and ambient machinery.

### Portal
Idle glow or restrained movement, proximity response, activation sequence, transition and arrival.

### UI
Fade/slide panels, focus indicators, map transitions and clear interaction feedback.

### Cinematic
Particle gathering, hand formation, finger countdown, punch, glass shatter, particle conversion, energy travel and world arrival.

## Signature opening sequence

1. Dark void; tiny white particles appear and float.
2. Particles gather and form a realistic human hand.
3. Hand approaches the camera and waves.
4. Finger countdown: open palm 5, then 4, 3, 2, 1, then closed fist.
5. Fist punches through a glass-like surface.
6. Glass fragments fly toward the camera.
7. Shards transform into glowing particles/energy.
8. Visitor's presence or “soul” is drawn into the world.
9. Cinematic travel through portals, particles, light tunnels and geometric structures.
10. Arrival at the central hub; reveal “WELCOME TO MY WORLD”.

Use one rigged hand model with finger bones/animations for consistency. A controlled, pre-choreographed shatter is acceptable; expensive real-time glass physics is not required.

## Performance rules

- Prefer baked animation and particle instancing.
- Limit transparent overlapping effects.
- Provide reduced particle density.
- Avoid expensive real-time physics where a prebuilt animation works.
- Cinematic effects must be skippable.
