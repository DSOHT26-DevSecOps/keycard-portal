# Keycard Portal - Development Conventions

## Naming Conventions

- JavaScript files: camelCase
- React components: PascalCase
- Variables: camelCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- Database tables: snake_case
- API endpoints: lowercase

## Git Branch Naming

feature/<ticket-id>-<description>

Example:
feature/S1-02-project-structure

## Commit Messages

Include the ticket ID and a short description.

Example:
S1-02 Create project structure

## Project Organization

- backend/src/routes: API routes
- backend/src/controllers: Business logic
- backend/src/middleware: Authentication and authorization
- backend/src/database: SQLite configuration
- backend/src/config: Application configuration
- backend/tests: Backend tests

- frontend/src/components: Reusable components
- frontend/src/pages: Application pages
- frontend/src/services: API communication
- frontend/src/styles: CSS files
- frontend/public: Static assets
