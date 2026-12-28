# Decision log — Mini-shop (Task 3)

## 2026-12-22 — D1: layer structure of `src/`

- **Did:** Documented the import rules for the `src/` layers in `docs/DECISIONS.md` (no code written yet).
- **Options considered:** Layer-based structure (`assets` → `constants` → `types` → `utils` → `api` / `components/ui`) vs a feature-first structure. Criteria: how easily import cycles can appear, and how easily a layer can be checked for its allowed imports.
- **Decision & justification:** Layer-based structure. Each layer imports only from the layers below it, to prevent circular dependencies.
- **Concepts explained:** Import direction as a dependency graph; why cycles make modules hard to reason about.
- **TODO:** The layer map does not yet cover the store, Context, features or App (see D4). Enforcing the rule with a linter is open (see Phase 1 in `docs/PLAN.md`).

## 2026-12-22 — D2: barrel `index.ts` imports

- **Did:** Chose to import through `index.ts` barrels (no code written yet).
- **Options considered:** `index.ts` barrel per folder vs direct file imports. Criteria: amount of code, what a file rename touches. Reading: none cited, decision based on practice.
- **Decision & justification:** `index.ts` barrels. Cleaner code and less of it. Renaming a file changes only the file name and its line in the barrel; the other imports stay untouched.
- **Concepts explained:** Barrel files re-export a folder's modules through one entry point.
- **TODO:** A file must not import the barrel of its own layer, because that creates a cycle. Check this in Phase 1.

## 2026-12-22 — D3: path aliases

- **Did:** Chose one alias per folder (no config written yet).
- **Options considered:** One `@/` alias for `src/`; one alias per folder; relative imports only. Reading: official Vite `resolve.alias` and TypeScript `compilerOptions.paths` (not in `docs/`).
- **Decision & justification:** Declined by student — chose one alias per folder. Justification still owed.
- **Concepts explained:** Vite and TypeScript each need the alias defined, and both must point to the same folders.
- **TODO:** Justification owed. Keep `vite.config.ts` and `tsconfig.json` in sync.

## 2026-12-22 — Phase 3 order: theme before components

- **Did:** Set the order: theme (context, CSS tokens) before the UI kit and components (plan only, no code).
- **Options considered:** Components first with temporary styles vs theme tokens first. Reading: none cited, decision based on practice.
- **Decision & justification:** Theme first. All components use the style tokens, so the theme must exist before them.
- **Concepts explained:** CSS custom properties as design tokens.
- **TODO:** None.

## 2026-12-22 — Phase 3 theme toggle: plain button

- **Did:** Decided the theme toggle is a plain `<button>` (no code written yet).
- **Options considered:** Plain `<button>` vs the UI-kit `Button`. The UI kit arrives in Phase 4. Reading: none cited.
- **Decision & justification:** Plain button. The components don't exist yet, and the theme comes first, so the toggle stays simple.
- **Concepts explained:** None.
- **TODO:** Revisit in Phase 4 if the UI-kit `Button` should replace it.

## 2026-12-22 — D4: home for store, Context, features and App

- **Did:** No code.
- **Options considered:** Presented earlier (placement of store and Context in the layer map; `App` and providers at the top).
- **Decision & justification:** Deferred by student — store placement postponed. Revisit before creating the store and theme Context folders.
- **Concepts explained:** None.
- **TODO:** The theme Context folder is needed in Phase 3, so decide D4 (at least for Context) before Phase 3.

## 2026-12-22 — Phase 0: baseline

- **Did:** Ran `pnpm install` (already up to date, pnpm 12.4.1), `pnpm lint` (0 warnings, 0 errors), `pnpm run tsc` (clean), `pnpm format` (clean), `pnpm test` (1 passed), `pnpm verify:harness` (intact), `pnpm build` (succeeded). No code changed.
- **Options considered:** None. Baseline phase with no design choice.
- **Decision & justification:** No design decision in this phase. Phase 0 completed by the student with all checks green.
- **Concepts explained:** None.
- **TODO:** The Node 24 version was not printed in the session; confirm with `node -v` if it matters for the record.

## 2026-12-22 — D3: path aliases (replaces "Declined" entry above)

- **Did:** Added `~constants`, `~context`, `~state` to `resolve.alias` in `vite.config.ts` and `compilerOptions.paths` in `tsconfig.json`.
- **Options considered:** `@/` for `src/`; one alias per folder; relative imports only.
- **Decision & justification:** One alias per folder, with the `~` prefix. `@types` is already used by npm's type packages, and the planned `types` folder would clash with it.
- **Concepts explained:** Vite `resolve.alias` and tsconfig `paths` must point to the same folders. Vitest reads the Vite config.
- **TODO:** `~context` and `~state` are not imported anywhere yet.

## 2026-12-22 — D4: store and Context folders (replaces "Deferred" for these two)

- **Did:** Created top-level `src/state/` and `src/context/`, each with an `index.ts` barrel and a placeholder export.
- **Options considered:** Store and Context inside a layer folder vs top-level folders.
- **Decision & justification:** Top-level folders, so the store and Context are easy to find and not hidden in nested folders. Criterion: readability.
- **Concepts explained:** None.
- **TODO:** Replace the placeholders when real code arrives. Features folder deferred until the first feature.

## 2026-12-22 — Phase 1: folders created at once, not on demand

- **Did:** Created `src/constants/`, `src/context/`, `src/state/` with placeholders, and added all three aliases at the same time.
- **Options considered:** Create each folder when its first file is needed (plan) vs create all alias targets now.
- **Decision & justification:** Create them now. The linter rejects empty files, and the aliases need real targets. Deviation from the plan's "on demand" wording; plan to be updated.
- **Concepts explained:** None.
- **TODO:** Update the plan wording. Remove placeholders as real code lands.

## 2026-12-22 — Import rules for `state` and `context` (Deferred)

- **Did:** No code.
- **Options considered:** Presentational `components/ui` gets theme values via props from above, or imports `~context` directly. Depends on the store and Context decisions.
- **Decision & justification:** Deferred by student — the app-level decisions (D6, D8, D10) are not made yet, and this choice depends on them.
- **Concepts explained:** None.
- **TODO:** Revisit before Phase 3.

## 2026-12-22 — Phase 1: structure and aliases (closed)

- **Did:** Phase 1 checks passed: `pnpm build`, `pnpm test`, lint, format, tsc. `~constants` is covered by `App.test.tsx`.
- **Options considered:** None.
- **Decision & justification:** Phase closed with the deviations above recorded.
- **Concepts explained:** None.
- **TODO:** Barrel self-import check (no file imports its own layer's barrel, see D2) moved to Phase 11 by student's choice.

## 2026-12-22 — D5: products data source

- **Did:** No code (decision only).
- **Options considered:** FakeStore API vs local `products.json`. Criteria: real network errors to handle, closeness to a real project.
- **Decision & justification:** FakeStore API. It is a real API, so error handling can be practiced.
- **Concepts explained:** None.
- **TODO:** D12 (Phase 10) decides how E2E stubs this API. The unit-test mock strategy is open (Phase 5).

## 2026-12-22 — D6: state library

- **Did:** No code (decision only).
- **Options considered:** Redux Toolkit vs Zustand. Criteria: boilerplate, selective subscriptions, immutability model, persistence middleware, store reset in tests. Reading: `docs/state-management.md` → Theory and Questions to weigh.
- **Decision & justification:** Zustand. Less setup for a small app, and the `persist` middleware covers `localStorage`.
- **Concepts explained:** None.
- **TODO:** D7 and D9 follow from this.

## 2026-12-22 — D8: Context for theme, store for cart

- **Did:** No code (decision only).
- **Options considered:** Context vs store for theme and cart. Criteria: how often the value changes, how many components read it, Context has no selective subscription. Reading: `docs/context-api.md` → Understanding Context API.
- **Decision & justification:** Theme in Context, cart in the store. The student's own explanation of re-rendering and selectors (to be confirmed by the student).
- **Concepts explained:** Context re-renders every consumer on change.
- **TODO:** Feature 6 written rationale is the student's (Phase 10).

## 2026-12-22 — D10: router

- **Did:** No code (decision only).
- **Options considered:** React Router, TanStack Router, no router. Criteria: what "persists across navigation" requires, setup cost vs prior experience. Reading: `docs/router.md`.
- **Decision & justification:** TanStack Router, justified by prior experience with it.
- **Concepts explained:** None.
- **TODO:** Phase 12: check direct links and reload on the deployed site (see D13).

## 2026-12-22 — D11: testing strategy

- **Did:** No code (decision only).
- **Options considered:** Testing Trophy vs a unit-heavy pyramid. Criteria: whether tests prove UI–store interaction. Reading: `docs/README.md` → Vitest / RTL links (currently missing from `docs/`).
- **Decision & justification:** Testing Trophy, with the test list the student drafted (Phase 2 of `docs/PLAN.md`).
- **Concepts explained:** None.
- **TODO:** Mock strategy for the API in unit and integration tests is open. Decide in Phase 5. E2E network handling is D12 (Phase 10).

## 2026-12-22 — D13: deploy host

- **Did:** No code (decision only).
- **Options considered:** Hosting for an SPA with routing (GitHub Pages vs Netlify). Criteria: how client-side routes work on reload and direct links.
- **Decision & justification:** Netlify. Routing is used, GitHub Pages works only with hash routes, and the student has prior experience with Netlify.
- **Concepts explained:** Direct links and reloads of client-side routes need a host fallback to `index.html`.
- **TODO:** Phase 12: verify the SPA fallback on the deployed site.

## 2026-12-22 — D7: store shape

- **Did:** No code (decision only).
- **Options considered:** Cart item as `{ id, quantity }` vs a copy of the product plus quantity. Products in the store vs local to the list component. Totals and count derived by selectors vs stored. Reading: `docs/state-management.md` → Zustand Path, Questions to weigh (Structure, Immutability).
- **Decision & justification:**
  - Cart item: copy of the product plus quantity. "We must not mutate data."
  - Products: local to the list component, loaded from the API. "Products come from the API, so don't clog memory; store only the cart."
  - Totals and count: stored in the store. "If a component fails, the state can be restored; it is also easier to test."
  - On add to cart: request the current product from the API. Details will be worked out during implementation.
- **Concepts explained:** None.
- **TODO:** Conflict: Phase 7 in `docs/PLAN.md` says "Do not store" derived totals, which contradicts the stored-totals choice. Resolve it at the start of Phase 7, before writing store code. Define how the request on add updates the copy.

## 2026-12-22 — D7: deferred parts

- **Did:** No code.
- **Options considered:** Which components subscribe to which slice; how to check that adding an item does not re-render unrelated UI.
- **Decision & justification:** Deferred by student — will be decided during implementation.
- **Concepts explained:** None.
- **TODO:** Revisit in Phase 7.

## 2026-12-22 — D9: cart persistence

- **Did:** No code.
- **Options considered:** Zustand `persist` middleware; manual subscription that writes to `localStorage`; custom hook with `useEffect`. Reading: `docs/state-management.md` → Zustand Path, Testing. Zustand's official persistence docs are not yet linked in `docs/`.
- **Decision & justification:** Deferred by student — will be decided during implementation.
- **Concepts explained:** None.
- **TODO:** Revisit in Phase 9.

## 2026-12-22 — Phase 3 started: step breakdown

- **Did:** No code yet. Phase 3 is split into four steps, in this order:
  1. Connect CSS and the theme.
  2. Build the context.
  3. Connect the context to `App`.
  4. Run checks.
- **Options considered:** None presented for the step order. The theme-first order is recorded in the "Phase 3 order" entry above.
- **Decision & justification:** Student's breakdown of Phase 3 into these four steps. No separate reason was given for this sequence; the theme-first reason is in the "Phase 3 order" entry.
- **Concepts explained:** None.
- **TODO:** The deferred import-rules question (`components/ui` gets theme values via props or imports `~context`) was due before Phase 3. Decide it before step 2 or record it as Deferred. Step 4 ("checks") has no commands listed yet; confirm them when reaching it.

## 2026-12-22 — Phase 3 checks

- **Did:** Ran `pnpm run lint` and `pnpm run format` after the theme provider changes. Both pass.
- **Options considered:** None; verification step.
- **Decision & justification:** Unit tests for the theme context are deferred to the next session.
- **Concepts explained:** None.
- **TODO:** Write theme context tests (provider and `useTheme`), then close the Phase 3 test item in `docs/PLAN.md`.

## 2026-12-22 — App as composition root

- **Did:** Recorded the planned role of `src/App.tsx` in `docs/PLAN.md` (structure notes). No code.
- **Options considered:** `App` as the entry point that may import every layer (composition root) vs `App` limited to the layers below it, with providers wired elsewhere. Criteria: whether the import-direction rules in D1 still hold, and where providers are mounted.
- **Decision & justification:** `App.tsx` is the entry point. It imports everything and is imported by `main` and the tests. Justification: Declined by student — choice made, reason not given yet. Justification still owed.
- **Concepts explained:** None.
- **TODO:** Student to give a one-line justification. The `/component` and `App.ts` typos in the plan's structure notes are still open. Phase 7 "Do not store" conflict with D7 is still open; the student has not chosen how to resolve it.

## 2026-12-23 — E2E: how theme colours are asserted

- **Did:** Wrote `e2e/themes.spec.ts`: checks `data-theme` and the body background after toggling, and that the theme resets to light after reload. No code changed in `src/`.
- **Options considered:** (A) Hardcode the expected colour values in the spec. (B) Read the CSS custom property and convert it to `rgb()` in the test. (C) Check only the `data-theme` attribute and that the background changes. Criteria: what E2E must prove (user-visible behaviour), fragility when the palette changes, duplication with the CSS tokens. Reading: `docs/README.md` (Playwright section), MDN `getComputedStyle`.
- **Decision & justification:** (A) Hardcode the expected values. Justification (student's words): the interaction is checked, but the colour can only be read in E2E in a real browser, and hardcoding is needed anyway.
- **Concepts explained:** `getComputedStyle` returns colours as `rgb()` or `rgba()`, whatever format the CSS uses.
- **TODO:** Correction for the record: the student said the hardcoded values should be hex. A computed style never returns hex, so the expected values in the spec must be `rgb(...)` strings, as they are now. The student's test name fix is done. The unused `baseToken` constant is still in the spec; remove it or use it. Phase 3 unit tests remain open (see the Phase 3 checks entry).

## 2026-12-23 — UI kit token names

- **Did:** Moved the UI kit from Task 2 into `src/components/ui`. Renamed the design tokens in `src/styles/variable.css` and the UI kit styles to a hyphenated scheme (`--base-01`, `--size-1`, `--secondary-02`). Fixed references to undefined tokens (`--main-font`, `--s-*`, `--base00`, `--secondary02`).
- **Options considered:** None presented by the coach. The rename was the student's own initiative.
- **Decision & justification:** Renamed tokens to the hyphenated scheme. Justification: readability of the tokens.
- **Concepts explained:** None.
- **TODO:** Confirm two value changes were intended: `Image` outline `--secondary-02` → `--secondary-03`, and IconButton hover/focus outline `--base-00` → `--base-01`. Transition in `ButtonDefault` is now inline `0.3s ease` instead of a token; record the reason if it stays.

## 2026-12-24 — Phase 5: how `getData` reports an aborted request

- **Did:** Changed `getData` in `src/api/service/service.ts` to detect `AbortError` and return a message `ABORT_ERROR` instead of the network error. Added a test in `service.test.ts`. The code still returns `status: "error"` for this case. The chosen option (a separate response status) is not in `ApiResponseType` yet.
- **Options considered:** (A) A separate status in the response for an aborted request. (B) Rethrow `AbortError` and ignore it in the caller. (C) Keep the abort mapped to the network error. Criteria: what the UI shows to the user, whether the `status` branching stays exhaustive, what the test proves. Reading: MDN `AbortController` and `fetch` with `signal` (not yet in `docs/`).
- **Decision & justification:** (A) A separate status. Justification (student's words): a clear, human-readable error shown in the UI; this is a training project, so it is acceptable.
- **Concepts explained:** `fetch` rejects with an `AbortError` (a `DOMException`) when its signal aborts. A discriminated union narrows by `status`, so a new status must be handled wherever the status is checked.
- **TODO:** Align the code with the decision: add the aborted status to `ApiResponseType` in `src/types/api.ts` and handle it in the UI. Rename `describe("getData-2")` in `service.test.ts`. Open, not yet decided: the network-failure message currently includes the 429 text for any `fetch` rejection (`service.ts`).

## 2026-12-24 — Phase 5: aborted request, final choice

- **Did:** No code change in this entry. Records the final choice for `src/api/service/service.ts`, which returns `status: "error"` with the `ABORT_ERROR` message on abort.
- **Options considered:** As in the entry "how `getData` reports an aborted request" above: (A) a separate response status, (B) rethrow and ignore in the caller, (C) the network error.
- **Decision & justification:** A separate error from `getData` (`ABORT_ERROR`, not `NETWORK_ERROR`), shown by the UI later. Justification (student's words): the UI will display it as its own error.
- **Concepts explained:** None new.
- **TODO:** No `aborted` status is added to `ApiResponseType`; this entry replaces the earlier TODO about it. UI display is deferred. Rename `describe("getData-2")` in `service.test.ts` is still open. The network-failure message that includes the 429 text is still open.

## 2026-12-26 — Phase 6: temporary page set

- **Did:** No code. Records the temporary page set for Phase 6: product catalogue, product page, cart, and a 404 fallback (three pages plus the fallback).
- **Options considered:** Which pages exist: list only / list + product page / list + separate cart page; and whether unknown URLs get a 404 page. Criteria: what Feature 4 needs (the summary persists across navigation), which pages the E2E journeys move between, and the cost of each route. Reading: `docs/router.md`, TanStack Router quick start.
- **Decision & justification:** Temporary set chosen by student: three pages (catalogue, product, cart) plus 404. Declined by student — choice made, reason not given. Justification still owed.
- **Concepts explained:** None.
- **TODO:** Student to give the reason behind the choice in one line, in her own words. Revisit the set during Phases 6–8. Record any page that is removed as a new entry.

## 2026-12-26 — Phase 6: heading of the product page

- **Did:** Placeholder heading of the product route uses `ROUTES.PRODUCT.name` in `src/router/routeTree.tsx`. The literal "Product detail" is removed from the route and from `App.test.tsx`.
- **Options considered:** (a) text constant in `dictionary.ts`; (b) `ROUTES.PRODUCT.name`; (c) keep the literal until the real product page exists.
- **Decision & justification:** (b) `ROUTES.PRODUCT.name`. Declined by student — chose option b but gave no reason. Justification still owed.
- **Concepts explained:** None.
- **TODO:** Revisit when the real product page UI is built.

## 2026-12-26 — Layer rules: scope and placement of layout, pages, router

- **Did:** No code change. Import rules apply only to folders inside `src`; library imports are not counted. `layout` and `pages` may import every layer below them. `router` may import `layout` and `pages`, and the layers below them.
- **Options considered:** Rules for internal folders only vs. including library imports; placement of `layout`, `pages` and `router` relative to the lower layers (reference: the layer spec from D1).
- **Decision & justification:** Internal folders only; `layout` and `pages` above the lower layers; `router` above `layout` and `pages`. Declined by student — decision made, justification still owed.
- **Concepts explained:** None.
- **TODO:** Decide whether to write the scope and placement into the docs.

## 2026-12-26 — Phase 5: mocking fetch in service tests

- **Did:** `service.test.ts` mocks the network with `vi.stubGlobal('fetch', fetchMock)` and sets a response per case with `fetchMock.mockResolvedValueOnce(...)`.
- **Options considered:** Not restated here; the choice is taken from the student's decision as it is in code.
- **Decision & justification:** `vi.stubGlobal` with a `fetchMock`. Declined by student — decision made, justification still owed.
- **Concepts explained:** None.
- **TODO:** The abort case is still missing from `service.test.ts`.

## 2026-12-26 — Open decision: placement of `Nav`

- **Did:** No code change. `Nav` stays in `src/components/ui/Nav`, where it is now.
- **Options considered:** (a) keep in `components/ui`, accepting a router dependency in the base layer; (b) move to `components/` next to `ThemeToggle`. Criteria: what belongs in `components/ui` under the layer spec, and whether the base layer may depend on the router.
- **Decision & justification:** Declined by student — no decision made; the student does not want to decide this point.
- **Concepts explained:** None.
- **TODO:** Open. Revisit if the layer rules change.

## 2026-12-26 — Open decision: order of HTTP status check and JSON parsing in `getData`

- **Did:** No code change. `getData` in `service.ts` currently parses JSON before it checks `response.ok`.
- **Options considered:** Check status first, then parse; or parse first, then check status. Criteria: what the error message shows for a non-JSON error page (for example 502), and what the tests need to prove.
- **Decision & justification:** Declined by student — no decision made; the student does not want to decide this point.
- **Concepts explained:** None.
- **TODO:** Open. Test cases for non-JSON 500 and 502 responses depend on this.

## 2026-12-26 — Open decision: derived selectors vs. stored totals (D7 vs. Phase 7)

- **Did:** No code change.
- **Options considered:** The D7 entry from 2026-12-22 stores totals and count in the store. Phase 7 of `docs/PLAN.md` asks for derived selectors. Criteria: what is server data vs. client state, and what is derived rather than stored (see D7).
- **Decision & justification:** Declined by student — no decision made; the student does not want to decide this point.
- **Concepts explained:** None.
- **TODO:** Open. Resolve before any store code for Phase 7.

## 2026-12-26 — Phase 6: router (justification from PLAN)

- **Did:** No code in this entry. TanStack Router is used for the routes in `src/router/`.
- **Options considered:** React Router, TanStack Router, no router (see D10, 2026-12-22).
- **Decision & justification:** TanStack Router. Justification (student's words): опыт работы с ним (experience working with it).
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-26 — Phase 6: layout and Nav moved from Task 2

- **Did:** Folders `layout` and `Nav` (Header, Footer, Nav, ComponentLoader) moved from Task 2 into this project.
- **Options considered:** Not presented at the time of the move. Recorded from the PLAN note. The PLAN item was written for the "no router" branch, which did not apply.
- **Decision & justification:** Move from Task 2. Justification (student's words): экономия времени (saves time).
- **Concepts explained:** None.
- **TODO:** Layer placement of `Nav` is still open (see the entry on `Nav`).

## 2026-12-26 — Phase 6: temporary page set, justification

- **Did:** No code. Adds the justification status for the entry "Phase 6: temporary page set".
- **Options considered:** See the entry "Phase 6: temporary page set" above.
- **Decision & justification:** Declined by student — the only reason given is that the student decided this way ("потому что студент так решил"). No task-specific reason was given. Justification still owed.
- **Concepts explained:** None.
- **TODO:** Revisit the page set during Phases 6–8.

## 2026-12-26 — Phase 6: closed

- **Did:** Phase 6 is closed by the student. Current state: TanStack Router with the routes for catalogue, product and cart, the 404 fallback, and the layout moved from Task 2.
- **Options considered:** None in this entry.
- **Decision & justification:** Closed by student. Justification: none given beyond the closure.
- **Concepts explained:** None.
- **TODO:** Placeholder pages are replaced when the real UI is built (Phases 7–8). Open items are in the earlier entries.

## 2026-12-26 — Phase 7: products kept in the store

- **Did:** No code. Decision recorded for the cart store.
- **Options considered:** Products in the store vs. kept in the list component (criteria: TASK Feature 3 title "Products + cart in the store"; whether navigation re-requests the list).
- **Decision & justification:** Products are loaded on page load and kept in the store; they are not requested again on navigation. Justification (student's words): заголовок Feature 3 «Products + cart in the store» теперь выполнен; раз продукты в store, запрос при добавлении не нужен (the Feature 3 title is now met; with products in the store, adding to the cart needs no request).
- **Concepts explained:** None.
- **TODO:** Supersedes the part of D7 (2026-12-22) that kept products local to the list, and the step "request the product from the API on add". Persistence contents (D9) still open.

## 2026-12-26 — Phase 7: quantity 0 removes the item

- **Did:** No code. Decision recorded for the cart store.
- **Options considered:** Quantity 0 removes the item vs. a separate remove action only (criteria: TASK Feature 3 "add / remove / change quantity"; PLAN Phase 2 "Invalid quantity" test).
- **Decision & justification:** Quantity 0 removes the item. Justification (student's words): закрывает один случай из «Invalid quantity» и совпадает с удалением (covers one case of "Invalid quantity" and matches the remove action).
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-26 — Phase 7: totals stored or computed (still open)

- **Did:** No code change.
- **Options considered:** Totals stored in the store vs. computed by a selector (criteria: TASK Feature 4 "item count and totals"; Feature 7 persistence; when totals change; testability).
- **Decision & justification:** Declined by student — no decision made. The student stated both "total cost stored" and "total price computed by a selector" in the chat; the final answer was not given.
- **Concepts explained:** None.
- **TODO:** Open. Resolve before any store code for totals in Phase 7.

## 2026-12-26 — Sorting and filtering of products via the API

- **Did:** No code.
- **Options considered:** Sorting and filtering in the API request (query parameters) vs. on the client. Not compared in this session.
- **Decision & justification:** Deferred by student — "оставим на потом, вдруг хватит времени и это будет именно моя фича" (leave it for later; if there is time, it will be the student's own feature).
- **Concepts explained:** None.
- **TODO:** Revisit only if time allows after the core Features 1–9 are done.

## 2026-12-26 — Phase 7: totals computed, not stored

- **Did:** No code. Decision recorded for the cart store.
- **Options considered:** Totals stored in the store vs. computed by a selector (criteria: TASK Feature 4 "item count and totals"; Feature 7 persistence; when totals change; testability).
- **Decision & justification:** Totals are computed by a selector, not stored. Justification (student's words): я попробую вычислять итоги, посмотрим, получится ли (I will try computing totals and see whether it works).
- **Concepts explained:** None.
- **TODO:** Resolves the open entry "totals stored or computed (still open)" from the same date. If the trial fails, log a new decision with the reason. Check during the trial: the summary updates after add, remove and quantity change; totals are covered by a unit test. Persistence contents (D9) still open.

## 2026-12-27 — Phase 7: card button replaced by quantity controller

- **Did:** Decision only, no code yet.
- **Options considered:** Keep the button and add a separate quantity control; replace the button with the +/- controller after adding; always show the +/- controller. Criteria: what the user sees right after adding, and how many elements change on each click.
- **Decision & justification:** Replace the button with the +/- controller after adding. Justification (student's words): удобство пользования (ease of use).
- **Concepts explained:** None.
- **TODO:** Decide what the card shows when quantity drops to 0 (the item is removed by the store rule). Not decided yet.

## 2026-12-27 — Phase 7: quantity 0 in the card

- **Did:** Decision only, no code yet.
- **Options considered:** Return the add-to-basket button at 0; keep the +/- controller showing 0; hide the card control entirely. Criteria: the store removes the item at 0, so the card must match the basket; what the user sees after the last click.
- **Decision & justification:** At 0, remove the controller and show the add-to-basket button again. Quantity 0 removes the product from the basket automatically. Justification (student's words): удобство пользования, и обычная логика: 0 = товара нет (ease of use, and the usual logic: 0 means the product is not there).
- **Concepts explained:** None.
- **TODO:** Covered by unit tests for the card (button returns at 0) and the store (item removed at 0).

## 2026-12-27 — Phase 7: order limits (10 per item, 5000 total)

- **Did:** Decision only, no code yet. TASK.md has no limits, so this is an added rule.
- **Options considered:** Limit per item only; limit order total only; both limits. Enforcement options (store action vs card component) and the reaction at the limit (block button, popup, silent clamp) were presented as criteria in the coaching conversation.
- **Decision & justification:** Both limits: 10 units of one product and a 5000 total for the order. At 10 units the "+" button is blocked and a popup says the limit is reached. The same behaviour applies to the 5000 total. Justification still owed (student did not give a reason).
- **Concepts explained:** None.
- **TODO:** Decide where the check lives (store action or card component) and how the total limit blocks an add (the "+" that would exceed 5000). Justification owed. Unit tests for both limits and the popup.

## 2026-12-27 — Phase 7: random stock 2–10 per product

- **Did:** Decision only. Stock is assigned on load in state.ts (randomStock).
- **Options considered:** Fixed cap of 10 per item vs. random stock per product. Criteria: how close the rule is to a real shop.
- **Decision & justification:** Random stock 2–10 per product. Justification (student's words): фиксированный лимит неправильно, рандомная функция от 2 до 10 ближе к реальной ситуации.
- **Concepts explained:** None.
- **TODO:** Decide whether the fixed 10-per-item limit from the order-limit entry is removed, since stock already caps at 10.

## 2026-12-27 — Phase 7: blocking "+" and localStorage

- **Did:** Nothing yet.
- **Options considered:** Block "+" at the limit vs. popup on attempt (order-limit entry); persist the cart in localStorage (D9).
- **Decision & justification:** Deferred by student — will decide the "+" behaviour and localStorage later; revisit before writing code for them.
- **Concepts explained:** None.
- **TODO:** Revisit the "+" behaviour from the order-limit entry and D9.

## 2026-12-27 — Phase 9: cart after stock changes on reload

- **Did:** Decision only.
- **Options considered:** Not presented as a list. Student's proposal: keep the item, set quantity to the available stock, and show a message that the stock went down.
- **Decision & justification:** Set quantity to the available stock and show a message that the number of items went down. Justification (student's words): это как в жизни.
- **Concepts explained:** None.
- **TODO:** Decide the message text and where it is shown; decide what happens when available stock is 0; D9 (what goes to localStorage) is still open.

## 2026-12-27 — Phase 7: "+" blocked at zero stock

- **Did:** "+" is disabled when the remaining stock is 0 (`QuantityControl` `disabled` prop, set from `ProductsCard` as `disabled={!inStock}`). Replaces the earlier Deferred entry for this point.
- **Options considered:** block "+" in advance vs show a popup on click.
- **Decision & justification:** Block "+" at zero stock. Declined by student — chose this option, justification still owed.
- **Concepts explained:** None.
- **TODO:** Disabled state is only shown by opacity 0.8 (`src/components/ui/Button/styled-base.ts`, line 20). Behaviour for stock 0 with items already in the cart after reload is still open. The 5000 total limit is not implemented.

## 2026-12-28 — Phase 7: what goes to localStorage

- **Did:** `persist` middleware (name `shop-cart`) saves only `items` via `partialize` in `src/state/state.ts`. Products, status and cart notices are not saved. After a reload, `loadProducts` reconciles the restored items with the fresh API data.
- **Options considered:** Persist the whole store vs. `items` only. Criteria: whether saved product data can go stale between visits, and whether the notices are needed after a reload.
- **Decision & justification:** Save `items` only. Justification (student's words): the store imitates a real shop where the number of products changes, so saved products would be stale; notices are only needed after a reload with changes, so saving them adds nothing.
- **Concepts explained:** `reconcileCart` runs after the fetch, caps quantities with `Math.min` and builds the notices.
- **TODO:** Rehydrate plus reconcile is covered in `src/state/tests/state.test.ts`. Re-check when the tests are written at the end.

## 2026-12-28 — Phase 7: name of the cart-removal helper

- **Did:** Renamed `withoutItem` to `deleteItemFromCart` in `src/state/state.ts`.
- **Options considered:** Keep `withoutItem` vs. a name that says what the function does.
- **Decision & justification:** `deleteItemFromCart`. Justification (student's words): a clearer name, it sounds more understandable.
- **Concepts explained:** The helper returns a copy of the state without the item, so the store is not mutated and Zustand gets a new reference.
- **TODO:** None.

## 2026-12-28 — Phase 7: formatting money in selectors

- **Did:** `toFixed(2)` moved from the UI into the selectors in `src/state/state.ts`. `selectTotalPrice` returns a formatted string. `selectTotalItemPrice` was added for the cost of one cart line. `selectTotalCount` no longer formats.
- **Options considered:** Format in the component vs. format once in the selector. Criteria: how many places repeat the formatting, and whether the UI should only render.
- **Decision & justification:** Format once in the selector; the UI only renders. Justification (student's words): so the code is not repeated, the value is fixed once, and the UI just renders it.
- **Concepts explained:** None.
- **TODO:** `selectTotalPrice` returns a string while `selectTotalItemPrice` returns a number. Decide whether the two should follow the same rule. Check how the line price is formatted in `BasketProductsCard.tsx`. Selector tests are not written yet (see the tests entry).

## 2026-12-28 — Phase 7: product details as a popup

- **Did:** Decision only. The separate product details page is removed from the plan; product details will open in a popup (dialog).
- **Options considered:** Separate product details page vs. popup. Criteria: TASK.md (Features 1–9) has no details-page requirement, so this is a UI choice.
- **Decision & justification:** Popup. Justification (student's words): "хочу попробовать компонент Диалог в React" (she wants to try the Dialog component in React).
- **Concepts explained:** None.
- **TODO:** Choose how to build it: a native `<dialog>` or a custom component. Component libraries are not allowed (TASK.md penalties). Check the direct-DOM rule for any `showModal()` call made through a ref.

## 2026-12-28 — Tests: order of work

- **Did:** Decision only. Writing the remaining tests is moved to the end of the work.
- **Options considered:** Write tests with each feature vs. at the end of the work. Criteria: TASK.md Feature 8 (unit) and Feature 9 (E2E) are graded.
- **Decision & justification:** Declined by student — chose tests at the end. Justification still owed (student: "Так решил студент, обосновывать не буду").
- **Concepts explained:** None.
- **TODO:** Selector tests and E2E specs for add to cart, change quantity, cart persistence across reload, and navigation are not written yet. Revisit before finishing.

## 2026-12-28 — Phase 7: 5000 order total limit

- **Did:** Not implemented. No check for the 5000 total exists in `src`.
- **Options considered:** Implement the 5000 total limit vs. leave it out. Criteria: whether TASK.md requires it, and how much time is left.
- **Decision & justification:** Not implemented. Justification (student's words): it is not in TASK.md and there is no time.
- **Concepts explained:** None.
- **TODO:** The 10-per-item limit from the 2026-12-27 order-limits entry is still open. Stock already caps quantity at 10, so decide whether the fixed limit is removed.

## 2026-12-28 — Phase 7: "+" at zero stock, including items already in the cart

- **Did:** Decision that matches the current code. In `ProductsCard`, "+" is disabled at zero stock. In `BasketProductsCard`, the controls are disabled when `inStock <= 0`, and the stock tag shows 0. This also answers the open question from the 2026-12-27 entries about stock 0 after reload.
- **Options considered:** Keep "+" blocked at zero stock and show 0 in the tag vs. other behaviour, such as removing the item or showing a message. Criteria: TASK.md requirements and the number of users.
- **Decision & justification:** Keep the current behaviour: block the add button and show 0 in the tag. Justification (student's words): there is only one user, so blocking the add button and showing 0 is enough. This is the justification for the 2026-12-27 entry "+ blocked at zero stock".
- **Concepts explained:** None.
- **TODO:** Check in the basket card that the decrease button still works at zero stock (`disabled` on the controls vs. `disableDecrease`). Feedback for the disabled state is only opacity 0.8 (`src/components/ui/Button/styled-base.ts`, line 20).

## 2026-12-28 — Order of work: E2E and selector tests before the popup

- **Did:** Decision only. Order: E2E and selector tests first; the popup comes after them, only if time allows.
- **Options considered:** Popup first vs. tests first. Criteria: TASK.md grading (the popup is not in Features 1–9, the tests are graded in Features 8 and 9) and the time left.
- **Decision & justification:** Tests first, popup later. Justification (student's words): "за него баллы не дают, а времени пару часов" (the popup gives no points, and there are about two hours left).
- **Concepts explained:** None.
- **TODO:** Selector tests and E2E specs are next. Revisit the popup after them.

## 2026-12-28 — Phase 7: popup implementation deferred

- **Did:** Implementation status changed to deferred. No popup code exists in `src`.
- **Options considered:** Build the popup now vs. after the tests vs. drop it. Criteria: time left and points in TASK.md.
- **Decision & justification:** Deferred by student — revisit after the E2E and selector tests. Build the popup or drop the idea, depending on the time left.
- **Concepts explained:** None.
- **TODO:** Choose a native `<dialog>` or a custom component when the popup is built. Keep the direct-DOM rule in mind for any `showModal()` call made through a ref.

## 2026-12-28 — D12: E2E network handling

- **Did:** Decision only. E2E specs will stub the product API with `page.route` (the existing `e2e/api.mock.ts`). No E2E test will call the real API.
- **Options considered:** Stub the API with `page.route` vs. hit the real API. Criteria: CI reliability (no network or rate limits) and what the spec proves (the cart behaviour, not the external service). Reading: `docs/README.md` → Playwright.
- **Decision & justification:** Stub with mocks. Justification (student's words): "Реальный API нет смысла тестировать" (there is no point in testing the real API).
- **Concepts explained:** None.
- **TODO:** D12 scope is still open: whether reload is a separate scenario or part of "cart persists across navigation", the unfinished text of scenario 3 in `docs/PLAN.md`, and whether the theme toggle stays in the E2E list.

## 2026-12-28 — Feature 5: theme is not saved to localStorage

- **Did:** Decision only. The theme is not saved. After a reload it returns to light, as checked by the reset test in `e2e/themes.spec.ts`.
- **Options considered:** Save the theme to `localStorage` vs. do not save it. Criteria: TASK.md Feature 5 has no persistence requirement, and Feature 7 requires persistence for the cart only.
- **Decision & justification:** Not saved. Justification (student's words): "нет в задании" (it is not in the task).
- **Concepts explained:** None.
- **TODO:** Confirm the reload scope for D12: part of the navigation scenario in `e2e/cart.spec.ts`, or a separate scenario.

## 2026-12-28 — E2E: removal from the basket

- **Did:** Added the E2E test "removes a product from the basket" in `e2e/cart.spec.ts`.
- **Options considered:** Add a removal scenario vs. skip it. Criteria: TASK.md Feature 3 requires users to add, remove and change the quantity of cart items (TASK.md, product list section).
- **Decision & justification:** Add the test. Justification (student's words): "этого требует задание" (the task requires it).
- **Concepts explained:** None.
- **TODO:** `docs/PLAN.md` lists four E2E scenarios and does not include removal yet.

## 2026-12-28 — D12: reload inside the navigation scenario

- **Did:** Decision only. The reload check stays in the test "keeps the basket across navigation and reload" in `e2e/cart.spec.ts`. No separate reload test is written.
- **Options considered:** Reload in the same test as navigation vs. a separate reload test. Criteria: what each test proves, and how easy the test is to read.
- **Decision & justification:** Keep it as is. Justification (student's words): "удобство" (convenience).
- **Concepts explained:** None.
- **TODO:** Align the E2E list in `docs/PLAN.md` with this decision. Scenario 3 in the list is unfinished.

## 2026-12-28 — Return format of `selectTotalItemPrice`

- **Did:** Decision only. No code was written by the AI in this step.
- **Options considered:** A number (current behaviour, `item.product.price * quantity`) vs. a string with two decimals (`toFixed(2)`, same as `selectTotalPrice`). Criteria: consistency with the price the user sees, and one return type for the selectors.
- **Decision & justification:** Fixed (`toFixed(2)`) string. Justification (student's words): "унификация показанной цены" (unify the displayed price).
- **Concepts explained:** None.
- **TODO:** In `src/state/state.ts` the branch for a missing id still returns the number `0`, so the return type is `string | number`. The student decides how to resolve this. `src/state/tests/selectors.test.ts` still expects `20.5` and `0`; the student updates it to the new format. Re-run lint, tests and coverage after the change.

## 2026-12-28 — Grade check against TASK.md

- **Did:** Checked the implemented features against the points in `docs/TASK.md`. Results: F1 5, F2 15, F3 15, F4 15, F5 15, F6 5, F7 5, F8 10, F9 15. Total 100 of 100, if the checks below pass. No penalty found: no `any`, no `ts-ignore`, no direct state mutation, direct DOM only in `ThemeProvider.tsx`, no component library. Coverage run: statements 92.28%, branches 85.78%, functions 91.59%, lines 93.13%, above the 80% threshold. Lint: 0 warnings, 0 errors. Build passes. E2E: 6 tests passed in an earlier run.
- **Options considered:** None. This is a verification record, not a decision.
- **Decision & justification:** Not applicable to this entry.
- **Concepts explained:** None.
- **TODO:** Not yet confirmed: `src/state/tests/selectors.test.ts` still expects `0` and `20.5`, so it fails until the expectations match the string format. Husky hook present in `.husky/` (F1). PR link into the `state-management` branch (not `main`). Deploy link in the PR description (penalty −20 if missing). Re-run `pnpm run test` and `pnpm run e2e` after the test fix.
