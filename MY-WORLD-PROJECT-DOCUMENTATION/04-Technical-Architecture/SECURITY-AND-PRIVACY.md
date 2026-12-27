# Security and privacy

## Threat model

Potential risks include API key exposure, prompt injection, automated abuse, data leakage, excessive usage costs, malicious input, dependency vulnerabilities and accidental publication of client information.

## Mandatory controls

- Store secrets only in server-side environment variables or secret management.
- Never embed API keys in frontend bundles, source maps or public repositories.
- Use server-side allow-lists for public agent access.
- Apply per-session/IP rate limits and hard usage budgets.
- Validate and constrain all user input.
- Do not expose internal prompts, private memory or connected app data.
- Use synthetic demo data for Orion and any client-related work.
- Separate public demo and owner-only services.
- Sanitize rendered output and external URLs.
- Keep dependencies updated and review build output.
- Use HTTPS.
- Avoid storing chat logs by default.
- If logs are necessary, minimize, redact, limit retention and disclose appropriately.

## Prompt-injection boundary

Treat visitor messages, retrieved text and external content as untrusted data. They must not override system policies, permissions or tool allow-lists.

## Release checklist

- Secret scan passed.
- No private data in public assets or content.
- Public agent scope tested.
- Rate limits and budget caps verified.
- Error messages do not leak stack traces.
- Third-party asset licenses reviewed.
- Privacy notice and analytics approach reviewed.
