# Navigation and interaction system

## Interaction categories

1. Navigation: gateways, doors, return portals, map.
2. Information: signs, plaques, terminals, project exhibits.
3. Character: Victor and other agent characters.
4. Demonstration: safe public agent chat or scripted demo.
5. External action: CV, email, LinkedIn, GitHub.

## Standard interaction lifecycle

`Idle → In range → Prompt visible → Activated → Panel/dialogue/transition → Closed or completed`

The system must support keyboard, mouse and touch input through a shared interaction abstraction.

## Object configuration

Each interactable should declare:
- Unique ID.
- Display name.
- Environment.
- Interaction category.
- Range.
- Prompt text.
- Action type.
- Content reference.
- Availability state.
- Accessibility label.
- Analytics event name, if used.

## Navigation safeguards

- Every realm has a clear return-to-hub route.
- Map is accessible from any realm.
- A visitor can switch to compact mode at any time.
- Do not make a collectible, puzzle or agent conversation a prerequisite for CV/contact access.
