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
