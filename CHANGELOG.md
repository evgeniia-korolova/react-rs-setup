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

## 2026-12-23 — State library choice

- **Did:** Chose Zustand for the catalog and cart state; no store implementation yet.
- **Options considered:** Redux Toolkit and Zustand. Weighed structure vs boilerplate, selective subscriptions, immutability, tooling and persistence, test setup, and the Task 4 query-library pairing. Reading: `docs/state-management.md` — Theory and Questions to weigh.
- **Decision & justification:** Zustand — the student wants hands-on experience with it and to expand her technology stack; she noted that practical trade-offs become clearer when applying a library to a concrete task.
- **Concepts explained:** Selectors determine which state a component subscribes to; `useShallow` compares selected results shallowly. Store shape, catalog loading flow, persistence, and the cart summary/flyout remain separate decisions.
- **TODO:** Discuss and log the store shape and catalog loading approach before implementation. Revisit the query-library choice and the two cart summary/flyout options later.

## 2026-12-23 — Catalog state shape

- **Did:** Decided the catalog state will include products, a `status` field with `idle`, `loading`, `success`, and `error`, and an `error` field for the message. No implementation yet.
- **Options considered:** A single request status plus error message, or independent `isLoading` and `error` fields. Considered how clearly each represents request stages and whether it allows contradictory combinations. Reading: `docs/state-management.md` — Zustand path, especially Updating State and TypeScript.
- **Decision & justification:** Use `status` plus `error` — this explicitly represents loading stages and reduces the chance of contradictory state combinations compared with independent `isLoading` and `error` values.
- **Concepts explained:** A finite status field models mutually exclusive request stages; the error message is meaningful when the status is `error`.
- **TODO:** Decide where the catalog request is initiated before implementing the store.
