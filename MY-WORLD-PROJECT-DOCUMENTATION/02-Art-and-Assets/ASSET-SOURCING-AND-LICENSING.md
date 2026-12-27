# Asset sourcing and licensing

## Sourcing policy

Prefer prebuilt assets from reputable libraries. Search for:
- Rigged realistic hand with finger animation support.
- Human characters with compatible rigging.
- Modular architecture and environment kits.
- Portals, props, furniture, vegetation and particles.
- Animation packs.
- Ambient audio and sound effects.

Potential discovery sources include open asset repositories and commercial marketplaces that offer clearly licensed free assets. The exact source is not pre-approved by this document.

## Mandatory asset review

For every asset, record:
- Exact source URL and creator.
- License name and version.
- Commercial-use permission.
- Modification permission.
- Redistribution/embedding restrictions.
- Attribution requirement.
- Whether the asset is allowed in a public website build.
- Download date and original filename.

## Technical review

- Prefer glTF/GLB for web delivery where available.
- Use compressed textures and geometry where supported.
- Check polygon count, material count, texture resolution and rig complexity.
- Test animation compatibility.
- Create LODs or simplified fallbacks where useful.
- Avoid loading the entire world at once.

## Do not

- Remove creator attribution when required.
- Repackage restricted assets as downloadable source assets.
- Use “free” as a substitute for license verification.
- Use assets with unclear rights in the public release.
- Make Blender-based custom modelling a dependency.

## Asset register

Maintain a CSV or Markdown register with asset ID, environment, source, license, attribution, format, size, optimization, approval and integration status.
