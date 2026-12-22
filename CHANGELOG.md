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

## 2026-12-22 — Phase 3: theme attribute on `<html>`

- **Did:** `ThemeProvider` (`src/context/ThemeProvider.tsx`) sets `data-theme="dark"` on `<html>` for the dark theme and removes the attribute for the light theme, inside a `useEffect`.
- **Options considered:** Not presented by the coach before this choice. Recorded as the student's own choice.
- **Decision & justification:** Light is the default, and dark tokens are used only for dark, so the attribute is added only for dark and removed for light. (Student's words.)
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-22 — Phase 3: theme hook `useTheme`

- **Did:** Created `useTheme` in `src/hooks/index.ts`. It reads `ThemeContext` and throws outside `ThemeProvider`. `src/hooks/useTheme.ts` exists but is empty.
- **Options considered:** Calling `useContext(ThemeContext)` in each component vs a custom hook. Reading: `docs/context-api.md` → Understanding Context API.
- **Decision & justification:** Custom hook. It is easier to reach the theme, and components do not call the context directly each time. (Student's words.) Current use: only the theme toggle (`ThemeToggle`).
- **Concepts explained:** None.
- **TODO:** Decide whether the hook stays in the barrel or moves to `useTheme.ts`, and delete the empty file if not used. Decide the layer for `hooks` (see the structure entry below).

## 2026-12-22 — Phase 3: aliases `~types` and `~hooks`

- **Did:** Added `~types` and `~hooks` to `vite.config.ts` (`resolve.alias`) and `tsconfig.json` (`compilerOptions.paths`).
- **Options considered:** None presented to the student before this step.
- **Decision & justification:** Declined by student — justification owed. The student added both aliases but did not give a reason when asked.
- **Concepts explained:** None.
- **TODO:** Justification owed for `~types` and `~hooks`.

## 2026-12-22 — D1 update: layer structure of `src/` (Phase 3)

- **Did:** Updated the import map for `src/` (see `docs/PLAN.md` for the structure).
- **Options considered:** Earlier D1 covered only `assets`, `constants`, `types`, `utils`, `api`, `components/ui`. Store, Context and hooks were not in the map (see D4).
- **Decision & justification:** Student's import map:
  - `constants`: "not now" (student's words, no imports listed).
  - `types` → `constants`.
  - `context` → `constants`, `types`.
  - `hooks` (new) → `constants`, `types`, `context`.
  - `components` → `constants`, `types`, `context`, `hooks`.
  - `state` — template, not defined yet.
  - `styles` → none.
  - `App.tsx` → `constants`, `styles`.
  - `assets`, `utils`, `api`: deferred by student.
- **Concepts explained:** None.
- **TODO:**
  - `App.tsx` also imports `ThemeProvider` (`~context`) and `ThemeToggle` (`components`). The map above does not list them. Student to decide: either `App` is the composition root and may import everything (write that in the map), or add `context` and `components` to its list.
  - Whether presentational `components/ui` may import `hooks` and `context`. The earlier decision (colors via CSS tokens) suggests not. Not yet answered.
  - `STATE` export: removed from `src/constants/themes.ts`, but `src/constants/index.ts` still re-exports it. Remove it from the barrel as well.
  - `state` import rules: decide in Phase 7.
