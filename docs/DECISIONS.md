# Decisions — Mini-shop (Task 3)

Summary of the decisions for this task. A decision counts only after it is logged in `CHANGELOG.md`
with your justification. Fill in the **Choice** and **Why** lines when you decide.

Status: Decided · Open · Deferred

## D1 — Layer structure of `src/`

Status: Decided by student, pending confirmation and CHANGELOG entry.

Layers, with one-way imports only:

    assets → constants → types → utils → api / components/ui

- `assets`: imports nothing (SVG files)
- `constants`: imports `assets`
- `types`: imports `constants`
- `utils`: imports `constants`, `types`
- `api`: imports `constants`, `types`, `utils`
- `components/ui`: imports `constants`, `types`, `utils`

Why (student's words, to confirm): prevents circular dependencies.
Alternative to weigh: feature-first folders (`features/cart`, `features/products`, …).
Criteria: where shared code lives, how cycles are prevented, how many layers you need to maintain.

Choice: layer-first map (student)
Why: **\_\_**

## D2 — Barrel `index.ts` files or direct imports

Status: Open

Options:

- A. An `index.ts` per layer, imported by folder (`…/utils`)
- B. Import from the file itself (`…/utils/format`)

Criteria:

- Cycle risk: a barrel re-exports its whole folder. If a file imports its own barrel, you get a cycle, which D1 is meant to prevent
- Visibility: what the import line tells you about the layer
- Bundle and test cost: does Vite drop unused re-exports? Check the build output
- Cost of moving a file: how many import lines change

Reading: none in `docs/`. Look up "TypeScript Handbook → Modules" yourself.

Choice: **\_\_**
Why: **\_\_**

## D3 — Alias naming and scope

Status: Open

Options:

- A. One alias for the whole `src/`
- B. One alias per layer

Criteria: number of entries to keep in sync (Vite and TypeScript), whether the alias shows the layer, behavior in Vitest and in the build.

Reading: Vite docs → `resolve.alias`; TypeScript docs → `compilerOptions.paths`.

Choice: **\_\_**
Why: **\_\_**

## D4 — Home for store, Context, features and App

Status: Open

The D1 map covers only shared layers and `components/ui`. Decide where these go, and what each one imports:
the store, the theme context, the product list, the cart, the summary flyout, `App`.

Criteria: each item must fit the one-way graph in D1. A store should not import components; components may import the store.

Choice: **\_\_**
Why: **\_\_**

## D5 — Product data source

Status: Open

Options: FakeStore API (`https://fakestoreapi.com/`, no key) or a local `products.json`.

Criteria: network dependency and flakiness (affects D12), loading and error states, how you derive the typed Product shape, effect on tests.

Reading: TASK.md → "Suggested API".

Choice: **\_\_**
Why: **\_\_**

## D6 — State library

Status: Open

Options: Redux Toolkit or Zustand.

Criteria (from `docs/state-management.md` → Questions to weigh):

- Structure vs boilerplate
- Selective subscriptions (the partial-updates requirement)
- Immutability model
- Tooling and persistence middleware
- Testing and resetting the store between tests
- Pairing: the query library in Task 4 (Redux → RTK Query, Zustand → TanStack Query). Consider it, but decide on your own

Reading: `docs/state-management.md` → Theory (both paths) and Questions to weigh.

Choice: **\_\_**
Why: **\_\_**

## D7 — Store shape and slices

Status: Open, after D6

Criteria: server data (products) vs client state (cart); cart item as `id + quantity` or as a copy of the product; what is derived (total, count) rather than stored; which selectors components need.

Reading: `docs/state-management.md` → guide for your chosen library.

Choice: **\_\_**
Why: **\_\_**

## D8 — Context vs store for theme and cart

Status: Open

Criteria: how often each value changes; how many components read it; Context has no selective subscription, so every consumer re-renders when its value changes.
Output: the rationale goes into `README.md` (Feature 6).

Reading: `docs/context-api.md` → Understanding Context API.

Choice: **\_\_**
Why: **\_\_**

## D9 — Cart persistence approach

Status: Open, after D6

Options: the library's persistence middleware or a store subscription, or a custom hook that syncs to `localStorage`.

Criteria: where the sync logic lives, how state is restored on load, how testable it is.

Reading: `docs/state-management.md` → guide for your chosen library.

Choice: **\_\_**
Why: **\_\_**

## D10 — Routing

Status: Open

Options: React Router, TanStack Router, or no router.

Criteria: what "persists across navigation" (Feature 4) actually requires; setup cost compared with the Routing task; how it fits the rest of your stack (the library paths). Routing is not graded in this task.

Reading: `docs/router.md`.

Choice: **\_\_**
Why: **\_\_**

## D11 — Testing strategy

Status: Open

Criteria:

- Store tests (actions and selectors) vs tests through components
- How to test the theme context
- How to mock the product API: `vi.mock`, a `fetch` stub, or MSW (optional per the starter README)
- How to reset store state between tests
- How to check that partial updates avoid unrelated re-renders

Reading: `docs/README.md` has no Vitest or RTL links yet. Use the official docs.

Choice: **\_\_**
Why: **\_\_**

## D12 — E2E scope and network handling

Status: Open

Journeys (TASK.md): add to cart, change quantity, cart persists across navigation, cart persists across reload, theme toggle.

Decide:

- Spec organization: page-object helper or inline selectors
- Network: stub the product API with `page.route`, or call the real API

Criteria: CI reliability, what the spec actually proves, isolation (clean `localStorage` in each test).

Reading: Playwright intro (linked from TASK.md). `docs/README.md` has no Playwright links yet.

Choice: **\_\_**
Why: **\_\_**

## D13 — Deploy host

Status: Open (can wait until Phase 12)

Options: GitHub Pages, Netlify, Vercel (TASK.md).

Criteria: how each handles SPA routes (depends on D10), setup effort, what you already know.

Choice: **\_\_**
Why: **\_\_**
