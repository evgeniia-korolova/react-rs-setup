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

## 2026-12-23 — Catalog loading approach revised

- **Did:** Revised the earlier catalog-state plan. The student prefers loading catalog data in the route loader and using Zustand for the cart; no implementation yet.
- **Options considered:** `useEffect` in CatalogPage, a Zustand action, or a route loader. Considered when loading starts, ownership of loading/error state, retry and revalidation behavior, access across components, and route error handling. Reading: `docs/router.md` and `docs/state-management.md`.
- **Decision & justification:** Prefer the route loader because reloading and revalidation are integrated with routing, data loads before the route displays, and errors can be sent to `errorElement`. The catalog has no additional actions, so a separate catalog store does not seem necessary.
- **Concepts explained:** The task requires the product list to render and the cart to live in the global store; the route loader can supply catalog data while Zustand owns cart state.
- **TODO:** Review route-loader behavior and decide how route data will be selected/consumed before implementation. The earlier catalog `status`/`error` store shape is superseded by this choice.

## 2026-12-23 — Consume catalog data from the route loader

- **Did:** Chose `useLoaderData()` for reading catalog data in the route component in React Router Data Mode. No implementation yet.
- **Options considered:** Read loader data with the route's `useLoaderData()` hook; other request/state approaches were considered in the previous catalog-loading entry. Reading: `docs/router.md`.
- **Decision & justification:** Use `useLoaderData()` because it is the Data Mode mechanism for passing loader results to the route component.
- **Concepts explained:** In Data Mode, a route loader supplies data to its route component, which reads it with `useLoaderData()`.
- **TODO:** Decide the cart item shape and derived values before implementing the Zustand store.

## 2026-12-24 — Cart item shape

- **Did:** Chose to store only `productId` and `quantity` for each cart item. No implementation recorded in this entry.
- **Options considered:** Store product ID and quantity, or keep a copy of product data with quantity. Considered data freshness, product updates, and how product details are restored. Reading: `docs/state-management.md` — Zustand path.
- **Decision & justification:** Store `productId` and `quantity`; product IDs are unlikely to change, while prices, images, and other product details may change. On cart restoration, retrieve the remaining product data from the API.
- **Concepts explained:** Cart identity and quantity can be stored separately from product presentation data; restoring a cart then depends on loading current product data.
- **TODO:** Decide whether cart totals and item count are stored or derived before implementing those selectors.

## 2026-12-25 — Derived cart summary

- **Did:** Chose to compute cart item count and total with Zustand selectors (`selectCartItemCount` and `selectCartTotal`) instead of storing the total in the store. The decision is provisional and may be revisited during implementation.
- **Options considered:** Store summary values alongside cart items, or derive them from the current cart using selectors. Considered duplicated state and the updates needed to keep items and totals consistent. Reading: `docs/state-management.md` — Zustand path.
- **Decision & justification:** Use computed selector values because the total is determined by cart contents; storing it separately would require keeping `items` and `total` synchronized across add, remove, quantity change, and clear operations.
- **Concepts explained:** Selectors can expose derived values without storing duplicate state.
- **TODO:** Clarify whether item count means total units (sum of quantities) or distinct cart lines before implementing the count selector. Revisit this decision if implementation reveals a need.

## 2026-12-25 — Cart item count meaning

- **Did:** Clarified that `selectCartItemCount` counts all product units in the cart by summing each item's quantity. Each item's quantity is stored separately and will be persisted in localStorage.
- **Options considered:** Count total units across cart lines, or count distinct cart lines. Considered what the cart badge should communicate. No additional reading was needed.
- **Decision & justification:** Count all units in the cart; quantity for each individual product remains its own cart item value and is persisted in localStorage.
- **Concepts explained:** The aggregate cart count and an individual product quantity are different values.
- **TODO:** Decide the cart persistence approach and implement the selectors after the remaining store decisions.

## 2026-12-25 — Theme context structure

- **Did:** Chose an app-wide `ThemeProvider`; `ThemeContext` exposes `theme` and `toggleTheme`; `useTheme` gives components access; `ThemeToggle` sits in the Header; existing global CSS variables provide the visual theme styles. No implementation recorded in this entry.
- **Options considered:** Use React Context for theme state or keep theme elsewhere. Considered the responsibilities of the provider, context value, consuming hook, toggle control, and existing CSS variables. Reading: `docs/context-api.md` — Understanding Context API.
- **Decision & justification:** Use the described Context structure for Feature 5. The detailed context-versus-store rationale for Feature 6 is deferred until after Feature 5 is implemented.
- **Concepts explained:** The provider owns and shares theme state; the hook gives consuming components a consistent access point; CSS variables define the visual styles.
- **TODO:** Implement Feature 5 in small steps. Revisit and record the Feature 6 rationale after implementation.

## 2026-12-25 — Feature 5 review and theme persistence

- **Did:** Reviewed the theme provider, context, hook, toggle, app integration, CSS variables, and related tests. No review findings. The student stores the selected theme in localStorage.
- **Options considered:** Keep theme only in React state for the current session, or persist it in localStorage. Considered whether the preference should survive reloads. Reading: `docs/context-api.md` — Understanding Context API.
- **Decision & justification:** Persist the theme in localStorage for better UX.
- **Concepts explained:** The provider wraps the router; the theme attribute is applied in an effect; CSS variables respond to the attribute; localStorage initializes and persists the selected theme.
- **TODO:** Feature 6 rationale is deferred until after Feature 5. Reported lint, format, and 100% coverage were not rerun during this review.

## 2026-12-25 - Feature 6 — Why Context for theme and Zustand for cart

- **Theme — React Context API:** The theme is a small, global UI preference with a simple state model: `light` or `dark`. It needs to be accessible throughout the application, but it does not require complex updates, derived state. Context provides a straightforward way to share this state. When the Provider value changes, components consuming this Context receive the updated value and re-render.
- **Cart — Zustand:** The cart is shared application data with several operations, including adding and removing products and updating quantities. Different components need different parts of the cart state. Zustand selectors allow components to subscribe only to the data they use, avoiding re-renders when unrelated state changes do not affect their selected values. Zustand also provides middleware such as persist, which simplifies storing cart data in localStorage.
- **Why not use one solution for both?** Both Context and Zustand can manage shared state. However, using Context for the theme keeps a simple UI concern lightweight, while Zustand provides convenient tools for the cart's more involved state management and subscriptions.
- **Conclusion:** The choice is based on the complexity and access patterns of each type of state, rather than treating one solution as universally better.

## 2026-12-25 — Note

- `CHANGELOG.md` was edited directly by the student to add the Feature 6 rationale.

## 2026-12-27 — Temporary route for checking the error boundary

- **Did:** The student removed the temporary `/test-error` route after using it to view `RouteErrorPage`.
- **Options considered:** Keep a permanent route that deliberately throws a 500 response, or remove it after visual verification. Considered whether a demonstration route is useful to future readers and whether it belongs in the app's normal route list. Routing is a supporting review topic for this task.
- **Decision & justification:** Remove the route; anyone who needs to inspect the error page can work out how to trigger an error.
- **Concepts explained:** A child route loader error is handled by the nearest configured route error boundary.
- **TODO:** None.

## 2026-12-27 — Product details data loading

- **Did:** Added a single-product API request and details route loader; ProductDetailsPage uses loader data and the existing cart action.
- **Options considered:** Fetch the full product list and find the route ID, or request one product by ID. Considered request scope and the API's available endpoints. Read the existing product API and model files.
- **Decision & justification:** Add a request for one product because FakeStore API supports an endpoint for an individual product.
- **Concepts explained:** A route loader receives matched route params and can use them to load data before rendering the route component.
- **Skills used:** /review
- **TODO:** None.

## 2026-12-27 — Catalog navigation and page heading

- **Did:** Removed the Catalog navigation item; render the logo as text on the home page and as a home link on other pages. Removed obsolete anchor-wide styles and aligned the Header and App tests with the new markup.
- **Options considered:** Keep both the visible Catalog page heading and navigation link, visually hide the page heading, or remove the navigation link. Considered the logo link, the details page's Back to catalog link, and whether the page title should remain visible.
- **Decision & justification:** Remove the Catalog navigation item because the details page already has a Back to catalog link. Render the logo as text on the home page so it does not suggest a same-page navigation action, while keeping it as a link home from other pages.
- **Concepts explained:** A page heading and a navigation link serve different semantic roles even when their text matches.
- **Skills used:** /review
- **TODO:** None.

## 2026-12-27 — Type catalog loader data

- **Did:** Typed catalog loader data with `useLoaderData<typeof loadProducts>()`.
- **Options considered:** Keep `useLoaderData() as Product[]`, or use `useLoaderData<typeof loadProducts>()`. Considered whether the component type stays connected to the loader's return type if that return type changes. Reading: `docs/router.md` and the existing typed loader usage in `ProductDetailsPage`.
- **Decision & justification:** Use `useLoaderData<typeof loadProducts>()` because it is more reliable and consistent with the product details page. A `Product[]` assertion tells TypeScript to assume the type without checking its connection to the loader, so it could hide a mismatch later.
- **Concepts explained:** A type assertion does not validate the asserted type against the actual loader return type; deriving the hook type from the loader keeps that relationship explicit.
- **TODO:** None.

## 2026-12-27 - Add Zustand DevTools

- **Did:** Added the Zustand `devtools` middleware around the persisted cart store, named cart actions, extracted the typed state creator into a constant, installed `@redux-devtools/extension`, and used `undefined` for the `addItem` replace argument.
- **Options considered:** Define the state creator inline inside nested middleware calls, or extract a typed `StateCreator` constant and compose it in `create`. Considered wrapper readability and the types needed to pass action names to `set`. Reading: `docs/state-management.md` -> Zustand TypeScript Guide; official Zustand DevTools and Advanced TypeScript guides.
- **Decision & justification:** Extract the state creator because nesting middleware wrappers was awkward and the parentheses kept shifting; wrap it in `create` afterward. Pass `undefined` for `replace` because Zustand can apply its default behavior, which merges these partial object updates.
- **Concepts explained:** `devtools` adds an action-name argument to `set`; `StateCreator` middleware mutator types describe the wrapped creator.
- **Skills used:** /review
- **TODO:** None.

## 2026-12-27 - Resolve the DevTools type import lint conflict

- **Did:** Moved the Redux DevTools type reference into `src/redux-devtools.d.ts` using a triple-slash type reference and removed the empty type import from `cart.store.ts`.
- **Options considered:** Keep the official empty type-only import and add a narrow lint exception, move the type reference into a declaration file, or use a non-empty type import if a genuinely used type fits. Considered lint cleanliness, preserving the global declarations, and avoiding runtime code. Reading: the official Zustand DevTools and Advanced TypeScript guides.
- **Decision & justification:** Move the reference into a separate declaration file; this keeps the TypeScript global types available while lint and formatting stay clean.
- **Concepts explained:** A triple-slash type reference loads declarations without adding a runtime import.
- **TODO:** None.

## 2026-12-27 - E2E product data source

- **Did:** Extracted deterministic FakeStore fixtures and a shared list-request stub used by all five E2E tests; the navigation scenario also stubs the individual product request. The Playwright report shows 5 expected, 0 unexpected, 0 flaky, and 0 skipped tests.
- **Options considered:** Let E2E tests call the real FakeStore API, or intercept the request and return a test response with Playwright `page.route`. Considered dependency on the external service and repeatability. Reading: `docs/TASK.md` Feature 9 and `docs/README.md` -> Playwright Mock APIs.
- **Decision & justification:** Prefer test data because it avoids depending on the stability of a third-party service.
- **Concepts explained:** A network stub controls API responses so an E2E journey can run against predictable data while still exercising the app in the browser.
- **Skills used:** /e2e-review
- **TODO:** None. The student report shows 5/5 passing tests. After the placeholder change, the assistant full run and one-worker smoke run still stalled before producing a fresh report, so they did not independently confirm the pass.

## 2026-12-27 - Resolve the DevTools type import lint conflict

- **Did:** Moved the Redux DevTools type reference into `src/redux-devtools.d.ts` using a triple-slash type reference and removed the empty type import from `cart.store.ts`.
- **Options considered:** Keep the official empty type-only import and add a narrow lint exception, move the type reference into a declaration file, or use a non-empty type import if a genuinely used type fits. Considered lint cleanliness, preserving the global declarations, and avoiding runtime code. Reading: the official Zustand DevTools and Advanced TypeScript guides.
- **Decision & justification:** Move the reference into a separate declaration file; this keeps the TypeScript global types available while lint and formatting stay clean.
- **Concepts explained:** A triple-slash type reference loads declarations without adding a runtime import.
- **TODO:** None.

## 2026-12-27 - Netlify SPA routing fallback

- **Did:** Removed the GitHub Pages path workaround and router basename, added `public/_redirects`, and confirmed Vite copied it to `dist/_redirects`.
- **Options considered:** Rely on a host-provided 404 page or configure an SPA rewrite. Considered the school's Task 2-only `404.html` support and browser refresh behavior for client-side routes. Reading: Netlify redirects/rewrites docs and Vite public directory docs.
- **Decision & justification:** Use Netlify because the school-provided `404.html` setup was for the previous task; Netlify's SPA rewrite can serve the app entry point on direct route requests.
- **Concepts explained:** Netlify's `_redirects` file is placed in the publish directory; Vite copies files from `public` into `dist` during build.
- **TODO:** Deploy to Netlify and verify a direct product-route reload.

## 2026-12-28 — Закрывать корзину при смене маршрута

- **Did:** Добавлено закрытие открытой панели корзины при смене `pathname`.
- **Options considered:** Оставлять панель открытой при навигации или закрывать её. Учитывали, перекрывает ли панель содержимое новой страницы и должен ли пользователь закрывать её вручную. Reading: `docs/TASK.md` — Feature 4; `docs/router.md`.
- **Decision & justification:** Закрывать корзину при переходе на другую страницу, потому что пользователь переключил внимание на другую информацию, а открытая панель перекрывает контент и вынуждает закрывать её вручную.
- **Concepts explained:** `useLocation()` предоставляет текущий маршрут; эффект с зависимостью от `pathname` реагирует на смену пути.
- **TODO:** Убедиться, что тесты `CartWidget` выполняются в контексте роутера.

## 2026-12-28 — Сбрасывать локальное состояние корзины при навигации

- **Did:** Убрана установка state из эффекта: содержимое `CartWidget` перемонтируется при смене `pathname`. Добавлен тест, проверяющий закрытие панели при навигации и сохранение товаров в Zustand.
- **Options considered:** Закрывать панель эффектом при смене маршрута или сбрасывать локальное состояние через перемонтирование дочернего компонента с ключом маршрута. Учитывали синхронность поведения с навигацией и разделение локального UI-состояния и состояния корзины. Reading: `docs/TASK.md` — Feature 4; `docs/router.md`.
- **Decision & justification:** Использовать ключ маршрута, чтобы закрыть панель при переходе без вызова `setState` внутри `useEffect`.
- **Concepts explained:** Изменение `key` приводит к перемонтированию компонента и сбросу его локального state; Zustand-store при этом не перемонтируется.
- **TODO:** None. Файловый `beforeEach` сбрасывает Zustand-store перед тестами обоих блоков.
