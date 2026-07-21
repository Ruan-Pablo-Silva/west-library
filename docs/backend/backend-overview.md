# Backend Overview

## Current state
- The backend is a minimal Spring Boot application with a single entrypoint in `Backend/src/main/java/com/west_library/Application.java`.
- At the moment, there are no business controllers, entities, or persistence mappings defined yet.
- The project is still in an early bootstrap phase rather than a full API-ready service.

## Key locations
- **Application entrypoint:** `Backend/src/main/java/com/west_library/Application.java`
- **Runtime configuration:** `Backend/src/main/resources/application.properties`
- **Build definition:** `Backend/pom.xml`
- **Bootstrap test:** `Backend/src/test/java/com/west_library/ApplicationTests.java`

## Developer workflow
- Build and test: `./mvnw clean test`
- Run locally: `./mvnw spring-boot:run`
- Package a runnable jar: `./mvnw package`

## Backend conventions
- Keep backend code under the `com.west_library` package structure.
- Add Spring-managed components with annotations such as `@Service`, `@Repository`, or `@RestController`.
- Prefer narrow, focused classes and keep business logic explicit rather than mixing UI concerns into the backend.

## What to expect next
- When backend features are added, the service will likely grow into a REST API layer backed by Spring Data and a relational database.
- For now, the most important thing is to keep the backend structure predictable as new modules are introduced.
