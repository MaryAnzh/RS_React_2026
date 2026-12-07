# Plan — Weather Dashboard (Task 1)

How to use this file:

- `[ ]` = not done, `[x]` = done.
- Tick an item only after the decision it depends on is logged in `CHANGELOG.md`.
- Points come from `docs/TASK.md`.

## Phase 1 — Harness (coaching setup)

- [ ] CLAUDE.md §12 added
- [ ] Mirrors regenerated with `pnpm instructions:sync`
- [ ] Harness check passes with `pnpm verify:harness`
- [ ] Custom agent may edit only `CHANGELOG.md`

## Phase 2 — Foundations (Feature 1, 5 pts)

- [ ] Template check: `pnpm lint`, `pnpm format`, `pnpm test`, `pnpm build` pass
- [ ] Husky pre-commit runs lint and format
- [ ] Decision logged: which layers get path aliases
- [ ] Aliases set in `vite.config.ts` and `tsconfig.json`
- [ ] Decision logged: styling (Emotion); `@emotion/react` installed
- [ ] Decision logged: design token split and `:root` file location
- [ ] Tokens created: `:root` CSS variables, typed TS object in `src/constants/`
- [ ] Layer folders created as in CLAUDE.md §10

## Phase 3 — Features

Decision before Feature 3:

- [ ] Decision logged: state tool for the saved-locations collection (`useState` vs `useReducer`)

### Feature 2 — Layout, search input & units selector (10 pts)

- [ ] Layout with a search area and a results area
- [ ] Controlled search input (`useState`)
- [ ] Units selector (`metric` / `imperial`) next to the Search button
- [ ] Tests: input and selector behaviour as the user sees it

### Feature 3 — Fetch, loading & error (15 pts)

- [ ] Fetch current weather for the entered city in the selected units
- [ ] Loading indicator shown while fetching, hidden when done
- [ ] Human-readable error message; console stays clean
- [ ] Tests: loading and error UI, network mocked

### Feature 4 — Saved-locations list (15 pts)

- [ ] Data shape matches `SavedLocation` from TASK.md
- [ ] Add the current result to the saved list
- [ ] Remove an item
- [ ] Refetch each item individually
- [ ] Saved locations shown as a list
- [ ] Tests: update logic is pure and tested

### Feature 5 — Persistence via `useLocalStorage` (10 pts)

- [ ] Decision logged: what belongs in the custom hook vs inline
- [ ] `useLocalStorage` implemented as a reusable hook
- [ ] Saved locations survive a reload
- [ ] Tests: hook behaviour

### Feature 6 — Data fetching via `useEffect` (10 pts)

- [ ] Decision logged: stale-response handling (abort or ignore)
- [ ] Search and per-item refetch run through `useEffect`
- [ ] Cleanup: no state updates after unmount, no duplicate requests
- [ ] Tests: stale and duplicate requests covered

### Feature 7 — Error Boundary (15 pts)

- [ ] Decision logged: boundary placement, fallback, recovery
- [ ] Class-based `ErrorBoundary` (the only class component)
- [ ] Fallback UI shown when a child throws
- [ ] Test button triggers an error; the error is logged
- [ ] Tests: fallback rendered

### Feature 8 — Unit tests (20 pts)

- [ ] Decision logged: test strategy
- [ ] Vitest + RTL tests for components, the hook, and the update logic
- [ ] All external calls mocked; no real network
- [ ] Coverage: statements ≥80%, branch/function/line ≥50% (`pnpm coverage`)

## Phase 4 — Delivery

- [ ] `pnpm lint`, `pnpm format`, `pnpm coverage`, `pnpm build` pass
- [ ] No `any`, no `ts-ignore`
- [ ] App deployed; live link ready
- [ ] `CHANGELOG.md` reviewed: every decision has a justification, or is marked Declined or Deferred
- [ ] PR opened into `functional-components` (not `main`), with the live link in the description
