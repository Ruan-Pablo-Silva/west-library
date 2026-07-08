# Copilot Instructions for west-library

- This repository contains a Spring Boot backend in Backend/ and a React frontend in frontend/.
- Keep Java sources in the backend source tree and follow the existing package structure.
- Use the Maven wrapper for build and test commands: ./mvnw clean test, ./mvnw spring-boot:run, and ./mvnw package.
- For new backend features, add classes in the same package and use Spring annotations such as @Service, @Repository, or @RestController.
- For frontend work, keep changes inside frontend/src unless a new top-level module is required.
- Prefer minimal, localized changes and avoid introducing unrelated dependencies.
- Use AI as a coding assistant, not as a substitute for architecture or product decisions.
- Keep reusable AI guidance in .ai/ and repository-wide instructions in .github/copilot-instructions.md.
- Do not commit secrets, credentials, local experiments, or private notes. Keep those in ignored local paths such as .ai/local/.
- When AI suggests changes, review them carefully, verify the build/tests, and keep the final code understandable and maintainable.
