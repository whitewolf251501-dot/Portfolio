# Agent interaction and orchestration

## Public conversation model

The visitor speaks to the visible agent through a shared dialogue interface. The UI sends the request to the MY WORLD backend, which applies policy and routes only to an approved public agent adapter.

## Suggested conversation flow

1. Visitor opens character interaction.
2. UI shows role summary and suggested questions.
3. Visitor submits a question.
4. Backend identifies the selected agent and session.
5. Policy layer checks length, rate, allowed topic and data boundary.
6. Agent adapter generates a response from approved public information.
7. Response is returned with loading/error handling.
8. UI offers related exhibits or a next question.

## Grounding

Each agent should have a curated public profile containing:
- Approved role description.
- Public capabilities.
- Public limitations.
- Related projects and links.
- Status and last-verified date.
- Approved examples.
- Personality configuration, once supplied.

Use retrieval from approved content where appropriate. Avoid answering from private memory or arbitrary connected databases.

## Routing through Victor

If enabled:
- Victor interprets the visitor's public question.
- Backend checks an explicit routing allow-list.
- The selected public agent adapter receives only the necessary context.
- The response is returned to Victor or shown with clear attribution.
- No cross-agent memory or tool access is implied.

## Limits and abuse controls

- Per-IP/session rate limits.
- Request and response size limits.
- Daily budget caps.
- Abuse detection and blocked-topic handling.
- Timeout and cancellation.
- No tool execution for public visitors in initial release.
- No conversation content stored by default unless a privacy-reviewed reason exists.

## Status labels

- **Live:** connected to a real service and tested.
- **Demo:** scripted or sandboxed example.
- **Preview:** visual/conceptual representation only.
- **Planned:** not yet implemented.
- **Offline:** temporarily unavailable.

Never use “Live” merely because a character animation plays.
