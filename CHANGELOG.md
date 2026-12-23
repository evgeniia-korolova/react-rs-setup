# Decision log — Mini-shop (Task 3)

## 2026-12-23 � Review of product models and validators

- **Did:** Reviewed the product model, FakeStore DTO, mapper, validators, and their unit tests. No review findings.
- **Options considered:** No architectural decision was needed for this review; store, persistence, routing, and testing strategy decisions remain open.
- **Decision & justification:** Unresolved (not student's call) � architectural decision points have not been reached yet.
- **Concepts explained:** The DTO mirrors the API payload; the mapper translates API naming into the app model; validators check runtime data received from outside the TypeScript type system.
- **TODO:** Make and log the architecture decisions before implementing the related features.

## 2026-12-23 � Review of product fetching

- **Did:** Reviewed getProducts and its tests; the redundant vi.stubGlobal calls were removed after review. The fetch status, runtime payload validation, DTO mapping, and error cases are covered.
- **Options considered:** No architecture decision was needed for this review; state library choice remains open. For the state library, consider Redux Toolkit vs Zustand using structure vs boilerplate, selective subscriptions, immutability, tooling/persistence, testing/reset, and Task 4 query-library pairing. Reading: docs/state-management.md � Theory and Questions to weigh.
- **Decision & justification:** Unresolved (not student's call) � the state-library choice has not been made yet.
- **Concepts explained:** API responses need runtime validation because TypeScript types do not validate network data; fetch and JSON errors propagate as rejected promises.
- **TODO:** Student to choose Redux Toolkit or Zustand and justify the choice before store implementation.
