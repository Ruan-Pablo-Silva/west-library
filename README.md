# West Library

West Library is a small full-stack project with:

- a Spring Boot backend in `Backend/`
- a React frontend in `frontend/`
- project documentation in `docs/`

## Repository structure

- `Backend/` — backend source, Maven configuration, and Spring Boot runtime.
- `frontend/` — React application source and frontend tooling.
- `docs/` — project documentation and contributor guidance.
- `.github/` — repository-level instructions and automation metadata.

## Quick start

### Backend

From the repository root:

```sh
cd Backend
./mvnw clean test
./mvnw spring-boot:run
```

### Frontend

From the repository root:

```sh
cd frontend
npm install
npm start
```

## Documentation

Use the docs folder as the main project reference:

- `docs/README.md` — documentation index
- `docs/documentation-guidelines.md` — documentation style and maintenance rules
- `docs/backend/backend-overview.md` — backend notes
- `docs/frontend/frontend-overview.md` — frontend notes
