# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — Geocoding API and Location DTO validation

- **Did:** After Codex suggested two changes in a code review, I removed the special case that treated HTTP 404 as an empty result and added geographic range checks for latitude (`-90` to `90`) and longitude (`-180` to `180`). I implemented both changes myself. Tests passed after implementation.
- **Options considered:** Keep treating 404 as no results or handle all unsuccessful HTTP responses as errors; validate coordinate types only or also enforce geographic ranges.
- **Decision & justification:** I accepted both suggestions because an empty successful `results` array represents no matches, HTTP failures should remain errors, and coordinates outside geographic ranges are invalid.
- **Concepts explained:** No-match responses are distinct from HTTP failures; latitude and longitude have valid geographic ranges.
- **TODO:** None.
- **Skills used:** /review

## 2026-12-10 — Geocoding location model and empty results

- **Did:** After reviewing Codex's suggestions, I added `latitude` and `longitude` to `GeocodingLocation` and the mapper, updated mapper tests for both fields, and added API coverage for a successful response with empty `results`. I implemented the accepted changes myself. The targeted geocoding API and mapper tests passed.
- **Options considered:** Keep coordinates out of the application model or preserve them for weather requests; treat an empty query and a successful no-match response alike or verify that the former skips the request while the latter returns an empty array after a request.
- **Decision & justification:** I accepted the suggestions because subsequent weather requests need the location coordinates, and the two empty-result cases represent different request behavior.
- **Concepts explained:** A blank query avoids a network request; a successful response with no matching locations is still an API response and maps to an empty array.
- **TODO:** None.
- **Skills used:** /review

## 2026-12-12 — Weather search and current conditions

- **Did:** Connected `App` to `WeatherPage`; added location search with `AbortSignal` support, location and weather models, API response validation and transformation, current-weather fetching, formatting, and UI for search, results, weather cards, loading, and errors. `useWeatherSearch` owns search state, request orchestration, cancellation, cleanup, and error handling; `WeatherPage` coordinates and renders its state and handlers. Weather loading is extracted to `loadLocationsWeather`. Added tests for API functions, models, components, the search hook, and page states; external API responses are mocked, with error and cancellation scenarios covered alongside loading and success states.
- **Options considered:** No explicit alternatives were documented for this implementation.
- **Decision & justification:** Confirmed architecture: `useWeatherSearch` owns search behavior, while `WeatherPage` coordinates the UI. Saved locations are deferred; the choice between `useState` and `useReducer` remains unresolved. Error Boundary work is intentionally deferred to the next development stage.
- **Concepts explained:** Not specified.
- **Validation:** `pnpm test`, `pnpm lint`, `pnpm format`, and `pnpm build` completed successfully. The production build used Vite 8.3.0, transformed 45 modules, and completed in 1.11 seconds.
- **TODO:** Implement saved locations after deciding between `useState` and `useReducer`; revisit Error Boundary in the next development stage.

## 2026-12-13 — Error Boundary review and recovery tests

- **Did:** Kept the shared `ErrorBoundary` around `WeatherPage` in `App.tsx`, the existing `ErrorMessage` fallback, the `Try again` button and `console.error` logging of the error and `ErrorInfo`. Reworked the boundary tests to use a test-only stateful wrapper that can trigger an error, resolve it before retry, and trigger it again after recovery. Removed the obsolete Odesa startup request, which was a debugging stub.
- **Options considered:** Keep one boundary at the app/page level or split it around independent interface sections; retain the current fallback and retry flow or change it; add an error trigger to production UI or keep triggers in test components. Considered recovery behavior, which parts of the UI should remain usable after a failure, and the purpose of the error log. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** I chose one shared boundary in `App.tsx` for now and will split it when search and saved cities become independent interface areas. I kept `ErrorMessage`, `Try again`, `handleReset`, and logging of the error and `ErrorInfo` in `componentDidCatch`. Error triggers stay in test-only components so production UI does not need a test control.
- **Concepts explained:** A boundary reset retries rendering its children; the failing condition must first be resolved for that retry to recover. Keeping test controls outside the boundary lets the test change that condition while the fallback is visible.
- **Validation:** `pnpm test` — 25 files and 145 tests passed; `pnpm coverage` — 100% statements, branches, functions, and lines; `pnpm lint`, `pnpm format`, and `pnpm build` passed.
- **TODO:** Split the shared boundary into independent boundaries when the search and saved-cities areas become separate interface sections. Continue with the saved-locations state decision recorded as pending above.

## 2026-12-13 — Units context and unfinished details flow

- **Did:** Kept the region label suffix, the unfinished `selectedLocation` / “See details” flow and its temporary debug log, and the current `WeatherCard` dependency on `pages/WeatherPage`. No tests were added.
- **Options considered:** No alternatives were recorded for this entry.
- **Decision & justification:** The API region value omits “область”, so appending “region” is intentional in the UI. I chose `useContext` for units to avoid prop drilling.
- **Concepts explained:** Not recorded.
- **TODO:** Finish the selected-location details flow. Discuss and decide where `UnitsContext` should live, then address that dependency in a separate commit. First update from the original template and review its testing instructions; decide whether additional tests are needed in a separate commit.

## 2026-12-14 — Full branch review

- **Did:** Reviewed the committed branch diff from `functional-components` to `HEAD` and the current working tree, including untracked files. Rechecked task requirements, test behavior, asynchronous flows, typing, architecture, and repository conventions. No implementation files were changed.
- **Options considered:** No implementation alternatives were considered or accepted during this review. Findings are recorded for the student to evaluate against `docs/TASK.md`, `docs/hooks.md`, and the Error Boundary and testing links in `docs/README.md`.
- **Decision & justification:** Unresolved (not student's call) — this review records findings only; no implementation choice was requested or attributed.
- **Concepts explained:** No new implementation concepts were discussed.
- **Validation:** `pnpm.cmd test` — 35 files and 243 tests passed; `pnpm.cmd coverage` — 99.6% statements, 99.55% branches, 98.76% functions, and 99.58% lines; `pnpm.cmd lint`, `pnpm.cmd format`, `pnpm.cmd build`, and `pnpm.cmd verify:harness` passed. Plain `pnpm test` was blocked by the PowerShell execution policy, so the equivalent `pnpm.cmd` command was used.
- **TODO:** Review the task's saved-location persistence requirement and the Error Boundary test trigger. Saved locations and further Error Boundary work remain for the separately planned block.
- **Skills used:** /review

## 2026-12-14 — Effect-driven search and stale forecast cancellation

- **Did:** Moved the search request lifecycle into `useEffect` keyed by a request object; its cleanup aborts the active controller, which is also passed through location-weather loading. Added an aborted-signal guard before storing forecast results and a test that resolves the old forecast successfully after selecting another location.
- **Options considered:** Start requests directly from the search handler or update request state and let an effect own the request lifecycle. For the forecast, allow a completed response to update state or ignore it after cancellation. Considered Feature 6's effect requirement, cleanup on replacement/unmount, and stale-response safety; reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** I chose the effect-driven request lifecycle because Feature 6 requires `useEffect`; I added the post-await abort check so a late successful forecast cannot overwrite the newer selection.
- **Concepts explained:** An effect cleanup runs before the effect is re-established for a changed request and when the component unmounts; checking the signal after an awaited request prevents a late completion from committing stale data.
- **Validation:** The student reported `pnpm.cmd test`, `pnpm.cmd coverage`, `pnpm.cmd lint`, `pnpm.cmd format`, `pnpm.cmd build`, and `pnpm.cmd verify:harness` all passed. No checks were rerun for this review.
- **TODO:** Add explicit coverage for repeating a search with the exact same query; the current request object makes the effect run again, but the tests do not assert that scenario. Saved locations and further Error Boundary work remain for the separately planned block.
- **Skills used:** /review

## 2026-12-14 — Repeated-query regression test

- **Did:** Added a hook test that submits `Odesa` twice and verifies two location-search calls; removed the obsolete commented `abortControllerRef` parameter from `use-weather-search.ts`.
- **Options considered:** Rely on the request object's identity to trigger the effect again, or add a regression test that observes a second API call for the same query. Considered repeat-search behavior and the testing guidance in `docs/README.md` → Vitest / React Testing Library.
- **Decision & justification:** I added the regression test so submitting the same query is explicitly verified to start a new search.
- **Concepts explained:** A new request object changes the effect dependency even when its query string is unchanged.
- **Validation:** The new repeated-query test passed after being added. The student had previously reported that the full check suite passed before this test was added; the full suite was not rerun afterward.
- **TODO:** None for this review item. Saved locations and further Error Boundary work remain for the separately planned block.
- **Skills used:** /review

## 2026-12-14 — Comparing `useState` and `useReducer`

- **Did:** Explained the purpose and update models of `useState` and `useReducer`, with a small counter example outside the Weather Dashboard.
- **Options considered:** Compared direct state updates/updater functions with dispatching actions to a reducer; discussed complexity, transition organization, and common mistakes. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Unresolved (not student's call) — the student requested a conceptual explanation and explicitly did not ask for a task-specific choice.
- **Concepts explained:** State setters schedule a replacement value (or calculate it from pending state); a reducer receives the current state and an action and returns the next state. Reducers should be pure; state must not be mutated in place.
- **TODO:** Student to explain the difference in their own words.
- **Skills used:** /explain

## 2026-12-14 — Saved-locations state tool

- **Did:** Chose `useReducer` for the saved-locations collection; no implementation changes were made in this step.
- **Options considered:** `useState` or `useReducer`. Weighed how add, remove, refetch, and per-location loading/success/error transitions remain consistent as the collection changes, and how update logic can be tested in isolation. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** I chose `useReducer` because saved locations have several change scenarios that all affect one related state structure, and I want the rules for those changes in one place.
- **Concepts explained:** `useState` sets a value or computes it from pending state; `useReducer` dispatches named actions to a reducer that returns the next state.
- **TODO:** Sketch the saved-locations state transitions and action payloads before implementation.

## 2026-12-14 — Saved-locations reducer plan

- **Did:** Drafted the reducer state as `SavedLocation[]` and listed `add`, `remove`, `updateUnits`, `refresh`, `refreshSuccess`, and `refreshError` actions. Defined immutable updates by `id`, duplicate prevention by coordinates, and kept API and `localStorage` work outside the reducer.
- **Options considered:** The student outlined named actions and per-location transitions. Criteria stated: update the related collection immutably, leave state unchanged when the target id is absent, and keep the reducer free of side effects. Reading: `docs/TASK.md` → Feature 4 and `docs/hooks.md` → Advanced Hooks (`useReducer`).
- **Decision & justification:** The student plans the listed actions and a pure reducer; their stated rule is that the reducer only calculates the next state, while requests and persistence remain outside it.
- **Concepts explained:** The reducer handles state transitions; effects and storage operations belong outside the pure reducer function.
- **TODO:** Decide whether a refresh retains or clears cached weather while loading and after an error, and whether `updateUnits` only changes display units or also triggers a fetch. Use the fixed `SavedLocation` shape from `docs/TASK.md` when defining the state type.

## 2026-12-14 — Refresh saved weather on unit changes and validate stored data

- **Did:** Updated `updateUnits` to save the new units, clear cached weather and the prior error, and set the location to `loading`, so the per-location effect requests fresh data. Updated the App behavior test. Expanded localStorage validation to check weather field types and the optional error value, with valid and invalid nested-data cases.
- **Options considered:** Keep cached values after a unit change or clear them and refetch; accept saved weather based on the outer location fields or validate its nested fields too. Considered whether displayed values match their labels and whether parsed storage satisfies the `SavedLocation` type. Reading: `docs/TASK.md` → Features 4–6 and `docs/hooks.md` → Basic Hooks (`useEffect`) / Advanced Hooks (`useReducer`).
- **Decision & justification:** I clear the old weather and set `loading` when units change so the new request uses those units; I validate nested weather and error fields so malformed stored data is rejected.
- **Concepts explained:** A state transition can invalidate cached data and trigger a request through the card's effect; a runtime type guard must check nested values before claiming the full object type.
- **Validation:** The student reported formatter, lint, and full test coverage at 100% passed. No checks were rerun.
- **TODO:** Strengthen the reducer unit test for `updateUnits`: assert that cached weather and the previous error are cleared when units change. The App test already checks the loading status.

## 2026-12-14 — Error Boundary test trigger

- **Did:** Added `ErrorBoundaryTestButton` inside `App`, which throws during render after a click. Added an App test that clicks it and checks the fallback heading and `console.error` call.
- **Options considered:** Keep the trigger in a test-only component or place it in the rendered App. Considered demonstrating the boundary through a user action and whether a test control should appear in the application. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Unresolved — the current implementation places the trigger in `App`, while the earlier recorded decision kept error triggers in test-only components. This review did not receive a justification for changing that decision.
- **Concepts explained:** An Error Boundary catches render errors from descendants; updating the test button's state causes its child component to render and throw beneath the boundary.
- **Validation:** `pnpm.cmd test -- src/App.test.tsx` completed successfully; Vitest reported 41 files and 329 tests passed. The test code asserts the fallback heading and log call. Existing ErrorBoundary tests assert the GIF and `Try again` control. Coverage percentages were not rerun.
- **TODO:** Ensure the `console.error` spy is restored even if an assertion fails. Clarify the changed placement decision against the earlier test-only choice.
- **Skills used:** /review

## 2026-12-14 — Keep the Error Boundary test button in App

- **Did:** Resolved the open placement question for `ErrorBoundaryTestButton`; it remains available in `App` so a reviewer can trigger the fallback from the running application.
- **Options considered:** Keep the trigger in test-only code or expose it in the application. Considered Feature 7's demonstration requirement and the need for a reviewer to trigger and see the fallback. Reading: `docs/TASK.md` → Feature 7 and `docs/README.md` → Error Boundary.
- **Decision & justification:** I chose to keep `ErrorBoundaryTestButton` in `App`. Feature 7 requires a test button, and a reviewer must be able to trigger the error in the running application and see the fallback; a test-only trigger would not demonstrate that flow.
- **Concepts explained:** None.
- **TODO:** Ensure the `console.error` spy is restored even if an assertion fails.
