# AI workspace structure

This repository uses AI as a support tool, not as a replacement for engineering judgment.

## Purpose
- Keep reusable AI instructions close to the project.
- Separate safe, shared guidance from local-only experimentation.
- Avoid committing private prompts, credentials, or generated artifacts.

## Structure
- .github/copilot-instructions.md: repository-wide instructions for GitHub Copilot.
- .ai/prompts/: reusable prompt templates for common tasks.
- .ai/agents/: agent-specific instructions or task definitions.
- .ai/local/: ignored local-only scratch work, experiments, and temporary notes.

## Conventions
- Prefer small, focused prompts.
- Keep business logic and architecture decisions in code and docs, not in prompts.
- Review all AI-generated changes before committing.
- Do not commit secrets, tokens, API keys, or personal workspace notes.
