# Mini-shop — Task 3 execution plan

Legend: `[D#]` = gated by decision D# in `docs/DECISIONS.md`. Log the decision in `CHANGELOG.md` before writing code for that step.
Write unit tests in the same phase as the code they cover, not at the end.

## Phase 0 — Baseline

- [x] Use Node 24 and pnpm, then run `pnpm install`
- [x] Confirm the untouched starter is green: `pnpm lint`, `pnpm format`, `pnpm test`, `pnpm build`
- [x] Run `pnpm verify:harness` and confirm it passes

## Phase 1 — Structure and aliases (no feature code)

- [x] Confirm D1 (layer rules) and log it in `CHANGELOG.md` [D1]
      Why: Add constanst, other folders added when it need
- [x] Decide D2 (barrel `index.ts` files vs direct imports) and log it [D2]
      Why: it more clear code, add constants/index
- [x] Decide D3 (alias naming and scope) and log it [D3]
      Решение: Использовать ~ вместо @
      Обоснование: Планируется папка types, @types --уже существует, что бы не было конфликтов
      лучше использовать другой знак
- [x] Decide D4 (home for store, Context, features, App) and log it [D4]
      Решение: папки на верхнем уровне
      Обоснование: удобство -- по структуре сразу можно найти и контекст и стор, они не спрятаны
      в папках, а лежат на верхнем уровне, критерий -- читаемость, можно быстро найте
      Отложенное решение: папка features -- приму решение, когда буду делать фичи
- [x] Add the alias in `vite.config.ts` (`resolve.alias`). Vitest reads the same config [D3]
      Решение: ~ вместо @.Обоснование выше
- [x] Add matching entries in `tsconfig.json` (`compilerOptions.paths`). They must match the Vite entries [D3]
- [x] Create src/ folders with placeholder exports so the aliases resolve (lint rejects empty files
      Решение: Пока созданы 3 папки
      Обоснование: Папки добавляются по мере необходимости, что бы не сделать лишние, и неиспользуемые папки, Создание шаг за шагом
- [x] Verify: `pnpm build` and `pnpm test` pass with the alias in place

## Phase 2 — Decisions (no code)

- [ ] Decide D5 (FakeStore API or local `products.json`). Needed first, because the store shape depends on the data [D5]
- [ ] Decide D10 (router option). Needed before the store, together with D5 [D10]
- [ ] Decide D8 (Context vs store for theme and cart). Needed before Phase 3 [D8]
- [ ] Decide D11 (testing strategy). Needed before Phase 3, because tests are written alongside code [D11]
- [ ] Decide D6 (Redux Toolkit or Zustand), after D5 and D10 [D6]
- [ ] Decide D7 (store shape and slices), after D6 [D7]
- [ ] Decide D9 (cart persistence approach), after D6 [D9]
- [ ] Decide D12 (E2E scope and network handling). Can wait until Phase 10 [D12]
- [ ] Decide D13 (deploy host). Can wait until Phase 12 [D13]

## Phase 3 — Theme via Context

- [ ] Theme context, provider, and hook with a default value and a toggle (simple button) [D8]
- [ ] CSS color tokens for light and dark themes (CSS custom properties) that components will use
- [ ] Set the theme attribute on `<html>` inside `useEffect`. This is the only direct DOM access allowed
- [ ] Theme toggle control at the top of the app
- [ ] Unit tests for the theme context (provider and consumer) [D11]

## Phase 4 — Base UI kit

- [ ] Bring the UI kit into `components/ui` (Typography, Icon, Button, Image, …), using the theme tokens from Phase 3. Adapt it to the rules: TypeScript, no `any`, no component libraries, function components only
- [ ] Unit tests for kit components that contain logic. Do not test trivial rendering [D11]

## Phase 5 — Products API

- [ ] `types`: Product type, explicit, no `any` [D5]
- [ ] `constants`: API URL and other app-wide values [D5]
- [ ] `api`: products request with a typed response and error handling [D5]
- [ ] Unit tests for the `api` layer with the mock strategy from D11 [D11]

## Phase 6 — Navigation

- [ ] If D10 chose a router: define routes for the pages you chose [D10]
- [ ] If D10 chose no router: implement the navigation approach you justified in D10 [D10]
- [ ] Cart behavior across navigation is verified in Phase 8, once the cart exists

## Phase 7 — Store and product list

- [ ] Set up the store with the library from D6 [D6]
- [ ] Cart state: add, remove, change quantity. Updates go only through actions or `set`, never direct mutation [D7]
- [ ] Derived selectors for item count and total. Do not store them [D7]
- [ ] Product list renders from the `api` layer, with loading and error states [D5]
- [ ] Components subscribe only to the slice they read (partial updates) [D6, D7]
- [ ] Check that adding an item does not re-render unrelated UI, using the method you chose in D11 [D11]
- [ ] Unit tests for actions and selectors, with a store reset between tests [D11]

## Phase 8 — Cart UI and summary flyout

- [ ] Add-to-cart button on product cards, quantity controls, remove action [D7]
- [ ] Sticky cart summary with item count and total [D10]
- [ ] Verify that cart contents and the summary survive navigation [D10]
- [ ] Component tests for the cart UI [D11]

## Phase 9 — Cart persistence

- [ ] Save the cart to `localStorage`, and restore it on load, using the approach from D9 [D9]
- [ ] Unit tests for the save and restore logic [D11]

## Phase 10 — Rationale, coverage, E2E

- [ ] Write the context-vs-store rationale in `README.md` (Feature 6) in your own words. The coach reviews it but does not write it [D8]
- [ ] `pnpm coverage`: statements at least 80%. Add tests for real behavior gaps, not just for coverage numbers
- [ ] Write Playwright specs in `e2e/` for: add to cart, change quantity, cart persists across navigation, cart persists across reload, theme toggle [D12]
- [ ] Stub the product API with `page.route` if D12 chose that. Start each test with a clean `localStorage` [D12]
- [ ] Run `pnpm build && pnpm preview`, then `pnpm e2e` headless and green

## Phase 11 — Quality gate

- [ ] Check that no layer imports from a layer above it (for example, `utils` must not import `api`). If `.oxlintrc.json` supports an import cycle rule, enable it [D1]
- [ ] `pnpm lint` is clean
- [ ] `pnpm format` is clean (use `pnpm format:fix` if needed)
- [ ] `pnpm test` and `pnpm coverage` are green
- [ ] `pnpm e2e` is green
- [ ] `pnpm build` is green (includes the type check)
- [ ] `pnpm verify:harness` is green
- [ ] Check the rules: no `any`, no `ts-ignore`, no component libraries, no direct state mutation, direct DOM access only for the theme attribute

## Phase 12 — Deploy and PR

- [ ] Deploy to the host from D13. This is the last phase, so routing is already in place [D13]
- [ ] On the deployed site, check that a direct link and a page reload work for each route (SPA fallback) [D10, D13]
- [ ] Add the live link to the PR description
- [ ] Reconcile `CHANGELOG.md`: every decision point has a status (choice with justification, Deferred, or Declined)
- [ ] Push `state-management_{github-account}` and open the PR into `state-management`, never into `main`
