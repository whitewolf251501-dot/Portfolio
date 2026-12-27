# Deployment and infrastructure

## Environments

- Local development.
- Preview/staging.
- Production.

Use separate environment variables, agent endpoints and data stores where applicable.

## Deployment approach

1. Build and test frontend.
2. Run static and dependency checks.
3. Deploy preview.
4. Test desktop and mobile.
5. Verify agent API security and budget controls.
6. Confirm content, CV and external links.
7. Deploy production.
8. Monitor errors, performance and usage.

## Static asset delivery

Use CDN delivery for large models, textures, audio and video. Version assets so cached content can be invalidated safely.

## Operations

Maintain:
- Deployment notes.
- Environment variable inventory (names only, never values).
- Rollback steps.
- Incident contact/process.
- Agent service health status.
- Usage and cost thresholds.

## Domain

Domain selection is TBD. Ensure HTTPS, canonical URL, metadata, social preview and search indexing are configured.
