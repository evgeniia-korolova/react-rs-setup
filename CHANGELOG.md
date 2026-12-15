# Decision log — Character Catalog (Task 2)

## 2026-12-15 — API fixtures and invalid JSON coverage

- **Did:** Added a character-specific API fixture and invalid JSON response tests for both character API requests.
- **Options considered:** Keep sharing the list fixture or move the detail response fixture to the character API; leave malformed JSON untested or cover it for both API functions. Considered fixture ownership and API error-path coverage based on the review.
- **Decision & justification:** Followed the review recommendations; a separate explanation in the student's own words was not provided.
- **Concepts explained:** API tests should use fixtures owned by the API/entity they represent; malformed JSON is a distinct failure path from structurally invalid parsed data.
- **TODO:** None. I keep fixtures with their own entity to avoid cross-entity coupling, and test malformed JSON separately from valid JSON with an invalid structure because they are different error cases.

## 2026-12-15 — Router choice

- **Did:** Selected TanStack Router with file-based routing for Task 2.
- **Options considered:** TanStack Router or React Router; for TanStack Router, file-based routing or code-based routing. Compared route and search parameter typing, `validateSearch`, generated route relationships, manual route-tree typing, project setup, and compatibility with the existing formatter and linter. Read `docs/router.md` → Getting Started / API Reference and the official TanStack Router File-Based Routing and Type Safety documentation.
- **Decision & justification:** I choose TanStack Router because end-to-end type safety helps catch route and parameter errors, and `validateSearch` lets me define rules and use validated, typed search values. I also want practical experience with its file-based routing. I will keep the existing linter and formatter configuration unchanged and verify compatibility; if issues arise, I will evaluate generator settings before reconsidering. I understand that route matching and navigation belong to the router, while application components, business logic, and validation rules remain our responsibility.
- **Concepts explained:** File-based routing generates route relationships from route files; code-based routing defines and connects the route tree in code. Both approaches can provide typed parameters and search validation, with different setup and maintenance responsibilities.
- **Skills used:** /explain
- **TODO:** Verify the generated route tree with the existing formatter and linter configuration during setup.

## 2026-12-15 — Playwright config environment import

- **Did:** Replaced global `process.env` references in `playwright.config.ts` with a local `env` import from `node:process`.
- **Options considered:** Keep the global `process` reference and connect the file to a configured Node project, or use a local import. Considered preserving browser and Node type separation without restructuring TypeScript configs. Investigated the local import as a way to avoid relying on a global Node type.
- **Decision & justification:** I choose a local import of `env` from `node:process` because it removes the global `process` error without adding Node types to the browser project or complicating the configuration with Project References.
- **Concepts explained:** A local import scopes the environment API to the Playwright config; it does not add global Node types to the browser project.
- **Skills used:** /debug-coach
- **TODO:** Confirm the `process` diagnostic is cleared in VS Code; the file remains outside the configured projects.

## 2026-12-15 — TanStack generated route tree formatting

- **Did:** Added `tsr.config.json` with `semicolons: true`; `pnpm build` regenerated `src/routeTree.gen.ts` in Oxfmt-compatible style, and `pnpm format` passed.
- **Options considered:** Set the generator's `semicolons` option through `tsr.config.json`, or exclude the generated file with `.prettierignore`. Compared consistent formatting of generated output with excluding generated code from formatter checks. Read the TanStack File-Based Routing API Reference and Oxfmt Ignore Files documentation.
- **Decision & justification:** I choose option 1 because it preserves one style across the project and future route changes won't recreate the formatting problem.
- **Concepts explained:** The installed generator supports `semicolons` in `tsr.config.json`; the current generated file differs from Oxfmt output only by missing semicolons.
- **Skills used:** /debug-coach
- **TODO:** None.
