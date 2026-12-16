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

## 2026-12-15 — Character list data loading

- **Did:** Chose TanStack Router `loader` for character list data; implementation is not part of this decision entry.
- **Options considered:** Load list data in the route `loader` or fetch it inside the list component. Compared how each approach connects data to URL search state, loading/caching/reloading, and component responsibilities. Read TanStack Router Data Loading, Search Params, and navigation documentation.
- **Decision & justification:** I choose `loader` because the list depends on validated URL `page` and `search` values; `loaderDeps` makes those dependencies explicit so the router can manage loading, caching, and reloading. URL state supports shareable links and Back/Forward, and changing search resets the page through navigation.
- **Concepts explained:** `validateSearch` validates and normalizes URL values; `loaderDeps` selects validated search values for the loader's `deps`; list presentation can remain separate from route-level fetching.
- **TODO:** Implement `validateSearch`, `loaderDeps`, and the list loader using the existing `getCharacters` API. Decide the character detail loading strategy separately.

## 2026-12-16 — Switch from TanStack Router to React Router

- **Did:** Recorded the decision to replace TanStack Router with React Router. Migration is not part of this entry.
- **Options considered:** Continue with TanStack Router, which requires handling the generated `src/routeTree.gen.ts` formatting issue, or use React Router. Considered the assignment's restriction on changing project configuration, the existing Oxfmt check, the required routing capabilities, and preserving the existing APIs, models, validators, mappers, and UI components. Read `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** I choose React Router because the generated `routeTree.gen.ts` fails `oxfmt --check`, and formatting it separately did not fix the problem. The assignment does not allow configuration changes, so I will not change the formatter configuration or disable checks. React Router avoids generating that file, supports the required routing, and lets me keep the existing APIs, models, validators, mappers, and UI components without rewriting them.
- **Concepts explained:** The router can change while application APIs, models, validation, mapping, and presentation components remain reusable when their responsibilities are independent of the routing library.
- **TODO:** Migrate to React Router in a separately planned implementation step.
