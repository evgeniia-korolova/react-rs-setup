# Decision log — Character Catalog (Task 2)

## 2026-12-15 — API fixtures and invalid JSON coverage

- **Did:** Added a character-specific API fixture and invalid JSON response tests for both character API requests.
- **Options considered:** Keep sharing the list fixture or move the detail response fixture to the character API; leave malformed JSON untested or cover it for both API functions. Considered fixture ownership and API error-path coverage based on the review.
- **Decision & justification:** Followed the review recommendations; a separate explanation in the student's own words was not provided.
- **Concepts explained:** API tests should use fixtures owned by the API/entity they represent; malformed JSON is a distinct failure path from structurally invalid parsed data.
- **TODO:** None. I keep fixtures with their own entity to avoid cross-entity coupling, and test malformed JSON separately from valid JSON with an invalid structure because they are different error cases.

## 2026-12-15 — Initial router choice (superseded)

- **Did:** Initially selected TanStack Router with file-based routing for Task 2. This choice was superseded by the React Router decision on 2026-12-16.
- **Options considered:** TanStack Router or React Router; for TanStack Router, file-based routing or code-based routing. Compared route and search parameter typing, `validateSearch`, generated route relationships, manual route-tree typing, project setup, and compatibility with the existing formatter and linter. Read `docs/router.md` → Getting Started / API Reference and the official TanStack Router File-Based Routing and Type Safety documentation.
- **Decision & justification:** I choose TanStack Router because end-to-end type safety helps catch route and parameter errors, and `validateSearch` lets me define rules and use validated, typed search values. I also want practical experience with its file-based routing. I will keep the existing linter and formatter configuration unchanged and verify compatibility; if issues arise, I will evaluate generator settings before reconsidering. I understand that route matching and navigation belong to the router, while application components, business logic, and validation rules remain our responsibility.
- **Concepts explained:** File-based routing generates route relationships from route files; code-based routing defines and connects the route tree in code. Both approaches can provide typed parameters and search validation, with different setup and maintenance responsibilities.
- **Skills used:** /explain
- **TODO:** Superseded by the React Router decision on 2026-12-16; no TanStack route tree will be used.

## 2026-12-15 — Playwright config environment import

- **Did:** Replaced global `process.env` references in `playwright.config.ts` with a local `env` import from `node:process`.
- **Options considered:** Keep the global `process` reference and connect the file to a configured Node project, or use a local import. Considered preserving browser and Node type separation without restructuring TypeScript configs. Investigated the local import as a way to avoid relying on a global Node type.
- **Decision & justification:** I choose a local import of `env` from `node:process` because it removes the global `process` error without adding Node types to the browser project or complicating the configuration with Project References.
- **Concepts explained:** A local import scopes the environment API to the Playwright config; it does not add global Node types to the browser project.
- **Skills used:** /debug-coach
- **TODO:** Confirm the `process` diagnostic is cleared in VS Code; the file remains outside the configured projects.

## 2026-12-15 — TanStack generated route tree formatting (superseded)

- **Did:** Added `tsr.config.json` with `semicolons: true`; `pnpm build` regenerated `src/routeTree.gen.ts` in Oxfmt-compatible style, and `pnpm format` passed.
- **Options considered:** Set the generator's `semicolons` option through `tsr.config.json`, or exclude the generated file with `.prettierignore`. Compared consistent formatting of generated output with excluding generated code from formatter checks. Read the TanStack File-Based Routing API Reference and Oxfmt Ignore Files documentation.
- **Decision & justification:** I choose option 1 because it preserves one style across the project and future route changes won't recreate the formatting problem.
- **Concepts explained:** The installed generator supports `semicolons` in `tsr.config.json`; the current generated file differs from Oxfmt output only by missing semicolons.
- **Skills used:** /debug-coach
- **TODO:** Superseded by the React Router decision on 2026-12-16; this formatter workaround is not part of the current router setup.

## 2026-12-15 — Character list data loading

- **Did:** Implemented `loadCharacterList` as a React Router route loader. It reads `page` and `search` from the URL, redirects missing or invalid page values to page 1, and calls the existing `getCharacters` API. The root layout displays the shared loader while route navigation is loading.
- **Options considered:** Kept data fetching in the route loader rather than moving it into the page component.
- **Decision & justification:** Use a route loader to keep data fetching separate from presentation and make route data available to the page before rendering.
- **Concepts explained:** A route loader can read URL parameters and provide data to the matched route.
- **TODO:** Decide and implement the character detail loading strategy as part of Feature 4.

## 2026-12-16 — Switch from TanStack Router to React Router

- **Did:** Replaced TanStack Router with React Router. The application now uses React Router routes and no longer depends on the generated `src/routeTree.gen.ts`.
- **Options considered:** Continue with TanStack Router, which requires handling the generated `src/routeTree.gen.ts` formatting issue, or use React Router. Considered the assignment's restriction on changing project configuration, the existing Oxfmt check, the required routing capabilities, and preserving the existing APIs, models, validators, mappers, and UI components. Read `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** I choose React Router because the generated `routeTree.gen.ts` fails `oxfmt --check`, and formatting it separately did not fix the problem. The assignment does not allow configuration changes, so I will not change the formatter configuration or disable checks. React Router avoids generating that file, supports the required routing, and lets me keep the existing APIs, models, validators, mappers, and UI components without rewriting them.
- **Concepts explained:** The router can change while application APIs, models, validation, mapping, and presentation components remain reusable when their responsibilities are independent of the routing library.
- **TODO:** None for the router migration. Features 4, 6, and 9 remain open.

## 2026-12-16 — Character API and models

- **Did:** Implemented typed character and character-list models, runtime response validators, DTO-to-model mappers, and API functions for fetching the list and an individual character. Added API and model tests with fixtures, including malformed JSON coverage.
- **Options considered:** Unresolved — the alternatives considered for the API and model structure were not recorded.
- **Decision & justification:** Unresolved (not student's call) — implementation is present, but a student-authored decision and justification for the model/API structure were not available in the journal.
- **Concepts explained:** External JSON is untrusted at runtime; static TypeScript types do not validate fetched data, so validators check its shape before mappers produce application models.
- **TODO:** None for the list and character API/model foundations. Character detail UI and its route behavior remain part of Feature 4.

## 2026-12-16 — URL pagination and search

- **Did:** Connected list pagination and search to URL query parameters. Pagination updates `page` while preserving other query parameters; search updates `search`, resets `page` to 1, and removes the search parameter when cleared. The list loader uses these URL values for requests.
- **Options considered:** Unresolved — the alternatives considered for the pagination and search URL schema were not recorded.
- **Decision & justification:** Unresolved (not student's call) — the implementation uses `page` and `search` query parameters, but a student-authored justification for this URL schema was not available in the journal.
- **Concepts explained:** Query parameters represent shareable list state; changing search resets pagination so results start at the first page.
- **TODO:** Feature 4's selected-character URL behavior remains open.

## 2026-12-16 — Keep search input synchronized with URL history

- **Did:** Synced the search field's local value from the URL search parameter when it changes. Added a test that edits the search, navigates Back, and verifies that both the input and URL return to the previous search value without restoring a stale value.
- **Options considered:** Keep the input value only in local state, or synchronize it when URL navigation changes the `search` parameter. Considered whether the field and displayed results continue to represent the current URL after Back/Forward navigation.
- **Decision & justification:** I chose to synchronize the input from the URL so Back/Forward navigation restores the search value shown in the address bar.
- **Concepts explained:** The input can remain locally editable while the URL remains the committed search state; listening for URL changes keeps the two aligned after history navigation.
- **Skills used:** /review
- **TODO:** None for search field synchronization. Feature 4, Feature 6, and Feature 9 remain open.

## 2026-12-17 — Separate the index state from character details

- **Did:** Decided that the index route will show `Select a character to view details`, while `characters/:characterId` will render `CharacterDetails` using data from its own loader. The list remains in the parent `HomePage`.
- **Options considered:** Use separate index and detail route components; keep one component and read a specific route's loader data with `useRouteLoaderData`; or pass parent data through `Outlet context`. Considered route-specific responsibilities, whether details need parent list data, and the complexity of handling a missing character on the index route. Read `docs/router.md` → Navigation and Outlet / Hooks, and the React Router references for `useLoaderData`, `useRouteLoaderData`, and `Outlet` context.
- **Decision & justification:** I decided to separate the routes: the index route represents the no-selection state, and the character route uses its own loader for the selected character. Each route then owns its state; the list stays in the parent `HomePage`, and there is no need for `Outlet context` or `useRouteLoaderData` here.
- **Concepts explained:** `useLoaderData` reads data for the route with the loader; `Outlet` renders the matched child route inside its parent, preserving the parent's list layout.
- **TODO:** Implement the route split and the index placeholder. Feature 4 remains in progress until its required detail behavior is implemented and tested.

## 2026-12-17 — Route character details through a dedicated loader

- **Did:** Added a `characters/:characterId` child route with its own loader, kept the list in the parent `HomePage`, and made the index route render the no-selection placeholder. Character links preserve the current query string; loading indicators cover list navigation and detail navigation.
- **Options considered:** Separate index and detail route components; use a shared component reading another route's loader data; or pass data through `Outlet` context. Considered route ownership, URL-selected detail state, and keeping the existing list mounted. Read `docs/router.md` → Navigation and Outlet / Hooks and React Router loader references.
- **Decision & justification:** I chose the separate index and detail routes so the index represents no selection and each route owns its loader data; the parent keeps the list visible while a selected character loads.
- **Concepts explained:** Route loaders can validate URL params and supply data to their matched route; nested routes render through the parent's `Outlet`, preserving the shared list layout.
- **TODO:** Completed in the 2026-12-17 entry below; additional loading-state assertions remain useful coverage.

## 2026-12-17 — Complete master-detail behavior

- **Did:** Added character information to the detail card and an accessible close button that navigates to the index route while preserving the page and search query. Added component tests for character fields, status indicators, and closing the detail route; kept the placeholder test with its component.
- **Options considered:** For closing details, navigate to the index route while preserving list query parameters, or use browser history. Considered returning to the correct list state when a detail link is opened directly; the route and URL approach was already chosen in the previous entry.
- **Decision & justification:** I added a close control that returns to the index route and keeps `page` and `search`, so the list context remains represented in the URL.
- **Concepts explained:** Closing a nested detail view is route navigation; query parameters can be carried through navigation to retain list state.
- **TODO:** Feature 4's listed behavior is implemented. Failed detail request presentation remains an optional follow-up outside this feature's listed behavior.

## 2026-12-17 — Verify detail loading state

- **Did:** Refined the detail-loading predicate to check the pending pathname and added `HomePage` tests that hold a detail loader open, verify the indicator appears and clears, and confirm it stays hidden for a non-character route.
- **Options considered:** Match any loading navigation, or show the details indicator only when the pending destination is a character route. Considered whether unrelated route transitions should display the detail loader.
- **Decision & justification:** I limited the indicator to pending character paths so it represents detail loading and does not appear for other destinations.
- **Concepts explained:** `useNavigation` exposes the pending destination; checking its pathname lets the page distinguish detail navigation from unrelated route transitions.
- **TODO:** Feature 4 is complete; proceed to Feature 6.

## 2026-12-17 — Add the About page

- **Did:** Added author information, an avatar with alternative text, and a link to the RS School React course. Connected the page to the About route and navigation, and added tests for its content and link. Changed the page wrapper from `main` to `section` so it does not nest the main landmark already provided by `RootLayout`.
- **Options considered:** Use a `main` element for the page wrapper, or a content section within the shared layout's existing `main`. Considered the document landmark structure and the About page content.
- **Decision & justification:** I used a section because `RootLayout` already provides the page's main landmark; nesting another `main` would create invalid landmark structure.
- **Concepts explained:** A shared layout can own the document's `main` landmark, while individual routes render their content inside it.
- **TODO:** Feature 6 is complete.

## 2026-12-17 — Use a shared Playwright fixture for API mocks

- **Did:** Recorded the E2E network strategy: a shared Playwright fixture will intercept Rick and Morty API requests and provide deterministic responses to the browser tests.
- **Options considered:** Keep calling the live API and run tests sequentially; define request mocks independently in each spec; or share route interception and response fixtures through a common Playwright fixture. Considered the observed `429 Too Many Requests` responses, test stability, and avoiding repeated mock setup. Read the Playwright Network and Mock APIs documentation.
- **Decision & justification:** I chose a shared Playwright fixture because the live API regularly returns 429 and makes E2E results unreliable; one shared interceptor can give each test stable responses without repeating route setup.
- **Concepts explained:** Playwright can intercept browser fetch requests and fulfill them with test responses before they reach the external API; the application still runs as the built app.
- **TODO:** Completed in the 2026-12-17 entry below.

## 2026-12-17 — Complete the E2E user journeys

- **Did:** Added a shared Playwright fixture that intercepts list, search, and character-detail API requests with typed DTO responses. Covered pagination with visible page-specific characters, search with matching and excluded results, opening and closing details, 404 navigation, and app startup. Narrowed the API route pattern so avatar URLs pass through.
- **Options considered:** Keep hitting the live API, configure mocks independently in each spec, or share API interception and response data through a Playwright fixture. Read `docs/README.md` → E2E scope & structure and the Playwright Network / Mock APIs documentation.
- **Decision & justification:** I chose the shared fixture because the live API regularly returns 429 and the shared setup provides stable responses without repeating mock configuration.
- **Concepts explained:** The E2E tests run against the built app while Playwright intercepts its browser API requests; typed DTO fixtures keep mocked responses aligned with the API validation layer.
- **Skills used:** /review
- **TODO:** Feature 9 is complete. `pnpm.cmd e2e` passed: 5 tests.

## 2026-12-18 — Handle route and API errors by status

- **Did:** Added a route error boundary with distinct 404 and 429 messages, a generic fallback for other errors, retry controls, and a Home link for rate-limit errors. Updated character list and detail API functions to preserve HTTP response statuses for the router. The deployed SPA fallback is already committed and working.
- **Options considered:** Handle failures separately in pages/components or centrally in a route error boundary; show status-specific messages or one generic message. Considered the user action appropriate for each status and the uncertainty of recovery time for a third-party API.
- **Decision & justification:** I chose a route error boundary to centralize errors from data loading and route work without duplicating handling in pages and components. A 404 offers a way home, a 429 explains rate limiting and offers retry or Home, and other failures use a generic message to avoid exposing technical details. I left retry available immediately because my observed recovery time is not a guarantee from the API.
- **Concepts explained:** Route error boundaries can handle errors thrown by route loaders; throwing a `Response` preserves its HTTP status so the boundary can select the matching UI.
- **TODO:** None. The student reports lint, formatting, tests, and 100% coverage pass.

## 2026-12-18 — Final Task 2 review

- **Did:** Completed the final review against the Routing Task 2 requirements. The main features, unit/component tests, and E2E journeys are implemented; the student confirmed lint, formatting, tests, 100% coverage, build-time base path, and the GitHub Pages `404.html` fallback are verified. The project is ready to proceed with creating a Pull Request.
- **Options considered:** Reviewed the functional requirements, technical constraints, test coverage, E2E flows, and deployment behavior against `docs/TASK.md`.
- **Decision & justification:** The student confirmed the deployment path and fallback are handled by the school's build setup and verified on the deployed app. Based on the completed review and those checks, the main assignment features are complete and work can proceed to PR creation.
- **Concepts explained:** GitHub Pages project deployments need asset and router paths to match the deployed base path; direct nested-route requests need the host's SPA fallback to serve the app entry page.
- **Skills used:** /review
- **TODO:** Create the Pull Request targeting `routing` and include the live deployment link in its description.
