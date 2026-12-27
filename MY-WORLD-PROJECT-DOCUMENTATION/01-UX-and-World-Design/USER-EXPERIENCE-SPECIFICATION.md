# User experience specification

## Experience promise

The visitor arrives in a mysterious, cinematic space and discovers a coherent world that reveals a real person's professional work. The experience should feel inviting, not confusing or demanding.

## Entry choices

At the first usable screen, provide:
- Enter MY WORLD.
- Skip intro / enter directly.
- View compact portfolio.

Do not hide the compact option behind several menus.

## First-time flow

1. Loading and optional intro.
2. Arrival at the central hub.
3. Victor offers a concise welcome.
4. Visitor chooses guided tour or free exploration.
5. Visitor explores any gateway.
6. Visitor inspects objects, project displays and agent characters.
7. Visitor returns to hub or switches to compact mode.
8. Visitor opens CV, LinkedIn, GitHub or contact.

## Guided tour

Target duration: 60–90 seconds. Suggested order:
- Hub orientation.
- Origin overview.
- AI Realm introduction.
- Workshop/project highlight.
- Contact gateway.
The tour must be pausable, skippable and replayable. Do not force dialogue or wait for an animation to finish before allowing exit.

## Conversation UX

When a visitor approaches an agent:
1. Agent notices the visitor with a subtle animation.
2. Contextual prompt appears: “Talk to [agent] — E”.
3. Interaction opens a dialogue panel.
4. Show a brief self-introduction and suggested questions.
5. Visitor can type a basic question or select a prompt.
6. Show response with clear loading, error and offline states.
7. Provide “What can I explore next?” and close options.

Conversation topics:
- Identity and role.
- Personality and working style, once approved.
- Responsibilities and supported tasks.
- Relationship to other agents.
- Relevant projects and examples.
- What the visitor can safely try.
- Known limitations.

Do not imply that the agent can execute private operations merely because the character describes a role.

## Compact mode

A persistent, visible “Quick portfolio” or “2D view” entry must be available from the intro, hub and pause/settings menu. Compact mode should contain the complete essential portfolio content, not just a teaser.

## Interaction rules

- Proximity prompts appear only within a sensible interaction radius.
- One primary interaction prompt at a time.
- Use the same key/tap convention consistently.
- Important interactions must not rely on colour alone.
- Provide a visible close/back action.
- Do not use tiny floating text as the only way to read important information.

## Error and fallback states

- WebGL unavailable: open compact mode.
- Asset failed: use a fallback image or simplified geometry.
- Agent offline: explain that the demo is currently unavailable and offer a static capability summary.
- Network slow: show loading state and allow cancellation.
- Audio unavailable: captions and visual cues remain.
- Lost navigation: open map and return-to-hub action.
