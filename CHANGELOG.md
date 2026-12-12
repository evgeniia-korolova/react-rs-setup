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
