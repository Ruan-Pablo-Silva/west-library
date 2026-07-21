# West Library Documentation

This directory is the project’s documentation home. Keep it organized by audience and responsibility so the repo stays easy to navigate for both humans and AI agents.

## Documentation layout

- `docs/README.md` - project-wide documentation index and entry point.
- `docs/documentation-guidelines.md` - writing style and maintenance rules for repository documentation.
- `docs/backend/backend-overview.md` - backend architecture, runtime, and development notes.
- `docs/frontend/frontend-overview.md` - frontend structure, tooling, and UI conventions.

## Recommended usage

- Use the top-level docs index for architecture, onboarding, and cross-cutting project context.
- Keep backend-specific docs focused on the Spring Boot service and its contracts.
- Keep frontend-specific docs focused on React, Tailwind, and user-facing UI patterns.

## Keep this directory tidy

When adding documentation, prefer one clear file per concern instead of stacking multiple generic `README.md` files. The naming should announce the topic immediately so the docs remain easy to scan.
