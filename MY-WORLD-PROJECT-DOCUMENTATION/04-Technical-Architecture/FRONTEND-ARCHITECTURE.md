# Frontend architecture

## Application layers

1. **Application shell:** routing, loading, mode switch, settings and error boundaries.
2. **Experience mode:** immersive 3D or compact portfolio.
3. **World runtime:** scene loading, player controls, camera, collisions and environment streaming.
4. **Interaction system:** proximity, prompts, panels, transitions and character dialogue.
5. **Content layer:** structured portfolio content and project status.
6. **Agent UI:** character interaction, suggested prompts, streaming/loading and error states.
7. **Accessibility layer:** keyboard support, reduced motion, captions and fallback.

## Scene organization

Use modular scene/environment components. Load the hub first and stream destination assets on demand. Shared assets should be cached. Keep each realm's content configuration separate from rendering code.

## Suggested directory shape

```text
src/
  app/
  experience/
    world/
    scenes/
    environments/
    player/
    camera/
    interaction/
    navigation/
    effects/
  compact/
    pages/
    components/
  agents/
    dialogue/
    characters/
    profiles/
  content/
    projects/
    profile/
    destinations/
  services/
  accessibility/
  assets/
```

## State ownership

- Navigation and visited destinations: application/world state.
- Current interaction: interaction system.
- User preferences: settings state.
- Portfolio information: content layer.
- Agent conversation: ephemeral session state unless persistence is explicitly approved.

## Quality safeguards

- Lazy-load realms.
- Use fallback geometry or images.
- Keep UI outside the 3D canvas where possible.
- Ensure compact mode works independently of WebGL.
