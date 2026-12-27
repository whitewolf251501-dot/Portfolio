# Backend and API architecture

## Need for a backend

No backend is required for static portfolio pages, local scene navigation or pre-scripted interactions. A backend is required when the public experience calls real AI services, accesses protected data or needs server-enforced rate limits.

## Proposed components

- Public API gateway.
- Session and request validation.
- Rate-limit and usage-budget service.
- Policy and topic filter.
- Agent registry and status provider.
- Agent adapters.
- Logging/monitoring with privacy controls.
- Separate owner-only API surface if required in the future.

## Example endpoints (illustrative, not commitments)

- `GET /api/public/agents` — public agent profiles and status.
- `POST /api/public/agents/:agentId/chat` — limited public Q&A.
- `GET /api/public/projects` — public project content if not statically delivered.
- `GET /api/health` — health check.

## API rules

- Validate all input.
- Enforce request limits and timeouts.
- Keep provider keys server-side.
- Never trust a client-supplied role or permission.
- Do not expose internal stack traces.
- Do not forward private owner context to public agent calls.
- Use explicit allow-lists for agent IDs and tools.
- Return consistent error codes and safe user messages.

## Streaming

Streaming responses may improve conversational feel, but implement only after cancellation, timeout, moderation and budget handling are designed.
