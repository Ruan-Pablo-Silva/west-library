# Copilot Instructions for west-library

## 🧩 Big Picture (What this repo is)
- This is a **Spring Boot** backend service (Java 17) using **Spring Data JPA** and targeting **PostgreSQL** at runtime.
- The entire application is in `Backend/src/main/java/com/ruanpablo/west_library`, with the Spring Boot entrypoint in `Application.java`.
- Currently this is a minimal scaffold: there are no entities/controllers yet, but any additions should live under the same package (no cross-package split is present).
- Database configuration is set up in `Backend/.env` for local development (PostgreSQL on localhost:5432).

## ⚙️ Build & Run (Developer workflows)
- Build and test (recommended):
  - `./mvnw clean test`
- Run locally (Spring Boot):
  - `./mvnw spring-boot:run`
- Create an executable jar:
  - `./mvnw package`

> Note: Maven wrapper (`mvnw`) is the supported way to run builds; do not assume system `mvn` is installed.

## 🧪 Tests
- There is a single sanity test in `Backend/src/test/java/com/ruanpablo/west_library/ApplicationTests.java` that verifies the Spring context loads.
- Add tests under `src/test/java/com/ruanpablo/west_library/` following the same package structure.

## 🔗 Dependencies & Integrations
- Runtime dependencies:
  - `spring-boot-starter-data-jpa` (JPA/Hibernate)
  - `org.postgresql:postgresql` (Postgres JDBC driver)
  - `spring-boot-starter-flyway` / `org.flywaydb:flyway-core:12.5.0` (database migrations; required for PostgreSQL 18 compatibility)
- Development conveniences:
  - `spring-boot-devtools` (auto-restart)
  - `lombok` (annotation-driven boilerplate reduction)
  - `io.github.cdimascio:dotenv-java` (for loading .env files)

> When adding new JPA entities/repositories, expect the real database to be PostgreSQL; tests may use in-memory setups via Spring Boot test slice configurations.

## 🧭 Project-specific conventions
- Package root: `com.ruanpablo.west_library` (keep all sources under this namespace).
- Use Lombok annotations (e.g., `@Data`, `@Builder`, `@RequiredArgsConstructor`) to avoid boilerplate. Ensure IDE annotation processing is enabled.
- Configuration is sourced from `Backend/src/main/resources/application.properties` for non-sensitive settings, and `Backend/.env` for sensitive environment-specific values (e.g., database credentials). **Never commit `.env` to version control** - it should be added to `.gitignore`.

## 🛠️ What to do when adding new features
- Add new domain classes (entities, DTOs, etc.) under `com.ruanpablo.west_library`.
- Add Spring components (`@Service`, `@Repository`, `@RestController`) in the same package to allow component scanning without extra config.
- If you add config properties, place non-sensitive ones in `application.properties` and reference via `@Value` or `@ConfigurationProperties`. For sensitive values (e.g., passwords, API keys), add them to `.env` and ensure the application loads them (as done for database config).

## 📌 Notes for AI agents
- Don’t assume any existing REST endpoints or entities; the repo is a starting point.
- Keep modifications localized to the `Backend/` module unless adding new modules or services.
- The only “entrypoint” is `Application.main` in `Backend/src/main/java/com/ruanpablo/west_library/Application.java`.

---

### ✅ Feedback request
If any section feels unclear or if there are hidden conventions I missed (e.g., specific database setup, deployment patterns, or branch workflows), please point them out so I can improve this guide.