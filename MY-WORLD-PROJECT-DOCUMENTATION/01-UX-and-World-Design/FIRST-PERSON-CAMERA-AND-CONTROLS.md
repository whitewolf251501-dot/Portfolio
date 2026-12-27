# First-person camera and controls

## Perspective

First-person only. The visitor is themselves exploring the world, not controlling a visible Shlok avatar. Optional first-person hands may appear during selected cinematic or interaction moments, but a visible full-body player model is not required.

## Desktop

| Input | Action |
|---|---|
| W / A / S / D | Move |
| Mouse | Look |
| Space | Jump |
| Shift | Run |
| E | Interact |
| Esc | Pause / settings |

## Mobile

- Virtual joystick for movement.
- Swipe or drag region for camera look.
- Separate jump and run controls.
- Contextual interact button.
- Large touch targets and safe spacing around device edges.

## Camera behaviour

- Smooth but responsive look movement.
- Configurable sensitivity.
- Clamp vertical look to prevent disorienting flips.
- Avoid camera shake except subtle optional effects.
- Cinematic camera transitions must return control cleanly.
- Prevent camera clipping through major geometry.

## Movement

- Distinguish walk and run speed.
- Jump only where the environment supports it.
- Avoid precision platforming as a requirement for portfolio access.
- Provide collision boundaries and clear walkable surfaces.
- Keep interaction distance consistent.

## Comfort

- Pause immediately.
- Reduced-motion option.
- Optional camera smoothing.
- No forced long camera spins.
- Respect mobile performance and input limitations.
