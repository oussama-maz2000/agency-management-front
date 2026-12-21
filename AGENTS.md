# Repository Guidelines

## Project Structure & Module Organization

This is an Angular 22 application written in TypeScript. Application code lives under `src/app/`, organized by responsibility:

- `core/`: API endpoints, models, services, state, guards, interceptors, and shared utilities.
- `pages/`: routed feature and dashboard components.
- `shared/`: reusable components, layouts, directives, pipes, and services.
- `public/`: static assets. Global styles are in `src/styles.css`; environment settings are in `src/environments/`.

Keep new feature code close to its page or domain. Put cross-cutting code in `core` or `shared` only when it is reused.

## Build, Test, and Development Commands

Run these commands from the repository root:

```bash
npm install                 # Install locked dependencies
npm start                   # Serve locally at http://localhost:4200
npm run build               # Create a production build
npm run watch               # Rebuild continuously in development mode
npm test                    # Run Jasmine/Karma tests
```

Use the Angular CLI through the local project (`npx ng ...`) for additional tasks.

## Coding Style & Naming Conventions

For new UI work, follow `DESIGN_SYSTEM.md` and use the shared `travel-*` colors defined in `src/styles.css`. The sign-in page is the visual reference.

Use 2-space indentation and follow the existing Angular/TypeScript style. Use `PascalCase` for components, classes, and interfaces; `camelCase` for variables, methods, and services; and kebab-case filenames such as `user-management.service.ts`. Prefer standalone Angular components and the existing shared imports/utilities. Keep templates accessible and use Tailwind utilities consistently with nearby code. Do not add dependencies without a clear need.

## Testing Guidelines

Tests use Jasmine with Karma and are colocated with the code they cover using `.spec.ts` filenames (for example, `infinite-scroll.directive.spec.ts`). Add focused tests for non-trivial behavior and run `npm test` before submitting changes. No repository-specific coverage threshold is configured.

## Commit & Pull Request Guidelines

This checkout has no usable Git history, so commit-message conventions cannot be confirmed. Use concise imperative messages, such as `fix: preserve selected user`. Pull requests should explain the change, identify affected routes or components, link the relevant issue, and include screenshots or test evidence for UI changes.

## Security & Configuration

Keep credentials and environment-specific secrets out of source control. Review API URLs, authentication interceptors, route guards, and storage changes carefully; never weaken authorization or expose tokens in logs. Use the existing environment and proxy configuration for local API development.
