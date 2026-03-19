# Backend (Spring Boot)

## Current state
- Minimal Spring Boot service with a single entrypoint: `Backend/src/main/java/com/ruanpablo/west_library/Application.java`.
- No entities/controllers exist yet.

## Key locations
- **Application entrypoint:** `Backend/src/main/java/com/ruanpablo/west_library/Application.java`
- **Configuration:** `Backend/src/main/resources/application.properties` (currently empty)
- **Maven build:** `Backend/pom.xml`

## Developer workflow
- Build + test: `./mvnw clean test`
- Run locally: `./mvnw spring-boot:run`
- Package jar: `./mvnw package`

## Conventions
- Keep all code under package `com.ruanpablo.west_library`.
- Use Lombok (e.g., `@Data`, `@Builder`, `@RequiredArgsConstructor`) to reduce boilerplate.
- Add Spring components (`@Service`, `@Repository`, `@RestController`) under the same package so component scanning works out of the box.

## UI / Design Notes (mobile-first)
The frontend is designed mobile-first and uses a warm, natural palette with accessible typography. The following are the default design tokens used in the reference HTML example:

- **Primary color:** `#ec9213`
- **Background (light):** `#f8f7f6`
- **Background (dark):** `#221a10`
- **Text (light theme):** `#0f172a` (approx. `text-slate-900`)
- **Text (dark theme):** `#f1f5f9` (approx. `text-slate-100`)
- **Font family:** `Be Vietnam Pro`, fallback `sans-serif`
- **Icon font:** Material Symbols Outlined
- **Border radius:** `1rem` default, `2rem` large, `3rem` xl, `9999px` full

> The frontend uses Tailwind CSS with a mobile-first responsive layout. Layout/spacing tends toward generous padding, rounded corners, and soft shadows to support a tactile, “woodland” aesthetic.

## Future notes (when adding features)
- When adding JPA entities/repositories, expect runtime to use Postgres.
- Tests can use Spring Boot test slices and in-memory databases.
