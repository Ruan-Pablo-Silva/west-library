# Documentation Guidelines (for humans + AI)

This project aims to keep documentation useful, actionable, and easy to follow — especially for AI agents that may be asked to implement changes.

## ✅ What good documentation looks like

- **Explain "what" and "why" (not just "what changed").**
  - ✅ Good: "The `/books` endpoint returns a paginated list of books. We intentionally use `Pageable` to support large datasets and to keep the UI responsive."
  - ❌ Bad: "I changed `BooksController` to use pagination."

- **Give concrete examples** whenever possible.
  - Show request/response shapes, config file paths, or the key class/method where behavior lives.

- **Be explicit about boundaries.**
  - E.g., "This service talks to Postgres via Spring Data JPA; it does not call any external HTTP APIs."

- **Keep docs in sync with code.**
  - If you add a new module/endpoint/component, add/update the appropriate doc file in `docs/backend/` or `docs/frontend/`.

## 📌 Style pointers for AI-generated docs

- Avoid vague verbs like "updated", "fixed", "added" unless you’re describing a historical change log. Instead, describe current behavior and intent.
- Use section headings to separate: purpose, where the code lives, how it works, and how to change it.
- When referring to files, use exact paths (e.g., `Backend/src/main/java/com/west_library/Application.java`).

## 🗂 Where to put documentation

- **High-level architecture / how-to** → `docs/README.md`
- **Backend-specific design / API contracts** → `docs/backend/backend-overview.md`
- **Frontend-specific design / UX & UI patterns** → `docs/frontend/frontend-overview.md`
- **Project docs rules** → `docs/documentation-guidelines.md`

If you are documenting a new feature, choose the most relevant folder and keep the docs short and focused.
