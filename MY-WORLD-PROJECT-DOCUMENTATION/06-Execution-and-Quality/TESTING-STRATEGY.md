# Testing strategy

## Test layers

- Unit: content schemas, navigation state, interaction dispatch, API validation.
- Integration: scene loading, agent adapters, dialogue states, mode switching.
- End-to-end: intro → hub → realm → interaction → return → compact mode → CV/contact.
- Device: desktop mouse/keyboard, Android touch, tablet and low-power device.
- Accessibility: keyboard, focus, contrast, reduced motion, captions and readable panels.
- Security: secret scanning, prompt injection, rate limits, abuse, data leakage and API validation.
- Content: evidence, permissions, status labels, link checks and spelling.

## Essential scenarios

1. Visitor skips intro and enters hub.
2. Visitor completes guided tour.
3. Visitor pauses and resumes.
4. Visitor opens each of seven gateways.
5. Visitor returns to hub from every realm.
6. Visitor opens compact mode from intro, hub and pause menu.
7. Visitor asks each agent a basic role question.
8. Agent service is offline and fallback appears.
9. Visitor exceeds rate limit and receives a safe explanation.
10. WebGL is unavailable and compact mode remains usable.
11. Mobile user can move, look, interact and close panels.
12. CV and external contact links open correctly.

## Performance

Set measurable budgets after profiling representative devices. Track initial payload, time to first usable interaction, frame rate, memory, scene transition time and AI response latency. Avoid inventing universal performance targets before device testing.
