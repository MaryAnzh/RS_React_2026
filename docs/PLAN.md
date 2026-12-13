# Plan — Weather Dashboard (Task 1)

How to use this file:

- `[ ]` = not done, `[x]` = done.
- Tick an item only after the decision it depends on is logged in `CHANGELOG.md`.
- A UI component is ticked `[x]` only when it is created with `pnpm ui:component`, its test is written, and `pnpm test` passes.
- Points come from `docs/TASK.md`.
- On Windows, if `pnpm` is not on PATH, run scripts as `corepack pnpm <script>`.
- Commit message: `<type>(phase-N): <text>` for work inside a phase, for example `feat(phase-2): add design tokens`.
- Work outside phases (errors between phases or affecting several phases): `hotfix: <text>`, no scope.
- Types: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `perf`, `build`, `ci`, `chore`, `revert`, plus `hotfix`.
- Language: English. The commit body carries no justification; the reasoning is in `CHANGELOG.md`.

## Phase 1 — Harness (coaching setup)

- [x] CLAUDE.md §12 added
- [x] Mirrors regenerated with `pnpm instructions:sync`
- [x] Harness check passes with `pnpm verify:harness`
- [x] Custom agent edits only `CHANGELOG.md`
- [x] Working branch `functional-components_maryanzh` created from `functional-components`
- [x] `pnpm lint` passes
- [x] `pnpm format` passes (`docs/PLAN.md` saved with LF line endings)
- [x] Decision logged: branch name lowercase `functional-components_maryanzh` (changed from `_Maryanzh`, see CHANGELOG 2026-12-08)

## Phase 2 — Foundations (Feature 1, 5 pts, plus our architecture choices)

- [x] Decision logged: remaining layers (`utils`, `api`, `state`, `constants`, `pages`)
- [x] Decision logged: which layers get path aliases
- [x] Aliases set in `vite.config.ts` and `tsconfig.json`
- [x] Decision logged: styling (Emotion), with justification
- [x] `@emotion/react` installed
- [x] Decision logged: design token split and `:root` file location
- [x] Tokens created: `:root` CSS variables
- [x] Favicon placeholder: `src/assets/svg/favicon.svg` linked in `index.html`, no 404
- [x] Create SVG icons (preview at 16×16 and 64×64) for the favicon and the site logo, using the app colour palette
- [x] Create script for UI component

- [x] Simple UI kit: `Button`, `Icon`, `Typography`, `Input` (more components are added in later phases, only when a feature needs them) -[x] Typography component -[x] Icon component -[x] Button component -[x] Input component

- [ ] Components decomposed as in TASK (Technical Requirement 3): -[x] `SearchBar`, #currentStep - [ ] `WeatherCard`, -[ ]`SavedLocations`

- [ ] Template check: `pnpm lint`, `pnpm format`, `pnpm test`, `pnpm build` pass
- [ ] Husky pre-commit runs lint and format

## Phase 3 — Features

### Feature 2 — Layout, search input & units selector (10 pts)

- [ ] Layout with a search area and a results area
- [ ] Controlled search input (`useState`)
- [ ] Units selector (`metric` / `imperial`) next to the Search button
- [ ] Tests: input and selector behaviour as the user sees it

### Feature 3 — Fetch, loading & error (15 pts)

- [ ] Decision logged: how imperial temperature is stored in `weather` (the field is named `tempC`)
- [ ] Fetch current weather for the entered city in the selected units
- [ ] Loading indicator shown while fetching, hidden when done
- [ ] Human-readable error message; no console errors from failed requests
- [ ] Tests: loading and error UI, network mocked

### Feature 4 — Saved-locations list (15 pts)

- [ ] Decision logged: state tool for the saved-locations collection (`useState` vs `useReducer`)
- [ ] Data shape matches `SavedLocation` from TASK.md
- [ ] Each saved item stores the `units` chosen at search time
- [ ] Add the current result to the saved list
- [ ] Remove an item
- [ ] Refetch each item individually
- [ ] Saved locations shown as a list
- [ ] Tests: update logic is pure and tested

### Feature 5 — Persistence via `useLocalStorage` (10 pts)

- [ ] Decision logged: what belongs in the custom hook vs inline
- [ ] Decision logged: what is persisted (for example, not a `loading` status)
- [ ] `useLocalStorage` implemented as a reusable hook
- [ ] Saved locations survive a reload
- [ ] Tests: hook behaviour

### Feature 6 — Data fetching via `useEffect` (10 pts)

- [ ] Decision logged: how submit triggers the `useEffect` fetch
- [ ] Decision logged: stale-response handling (abort or ignore)
- [ ] Search and per-item refetch run through `useEffect`
- [ ] Cleanup: no state updates after unmount, no duplicate requests
- [ ] Tests: stale and duplicate requests covered

### Feature 7 — Error Boundary (15 pts)

- [ ] Decision logged: boundary placement, fallback, recovery
- [ ] Decision logged: what the boundary logs and where
- [ ] Class-based `ErrorBoundary` (the only class component)
- [ ] Fallback UI shown when a child throws
- [ ] Test button triggers an error; the error is logged
- [ ] Tests: fallback rendered

### Feature 8 — Unit tests (20 pts)

- [ ] Decision logged: how to mock the network (`vi.mock` or MSW)
- [ ] Decision logged: test strategy
- [ ] Vitest + RTL tests for components, the custom hook, and the reducer (if `useReducer` is chosen)
- [ ] All external calls mocked; no real network
- [ ] Coverage: statements ≥80%, branch/function/line ≥50% (`pnpm coverage`)

## Phase 4 — Delivery

- [ ] Decision logged: deploy target
- [ ] No component libraries; no class components except `ErrorBoundary`; no direct DOM manipulation
- [ ] No `any`, no `ts-ignore`
- [ ] No console errors during normal use
- [ ] `pnpm lint`, `pnpm format`, `pnpm coverage`, `pnpm build` pass
- [ ] App deployed; live link ready
- [ ] `CHANGELOG.md` reviewed: every decision has a justification, or is marked Declined or Deferred
- [ ] PR opened into `functional-components` (not `main`), with the live link in the description

it mine, don't check
Tokens diary:
8.12 - 128
9,12 - 216 change model remove -50 tokens, so don't change it, current model Haiku 5.5
10,12 - 235,8
11,12 - 311
12,12 - 344

Баллы за задание (25 / 100):

[x] Feature 1, проект (5): Vite react-ts, Oxlint, Oxfmt, Husky с pre-commit (lint + format), TypeScript без any и ts-ignore.

[ ] Feature 2, layout и поиск (10): понятный layout с зоной поиска и результатов, контролируемый input через useState, селектор units (metric/imperial) рядом с кнопкой Search.

[ ] Feature 3, fetch, loading, error (15): запрос погоды в выбранных units, индикатор загрузки, понятное сообщение об ошибке, чистая консоль.

[ ] Feature 4, список сохранённых (15): добавить, удалить, обновить каждый элемент отдельно; список по форме SavedLocation.

[ ] Feature 5, persistence (10): сохранение между перезагрузками через кастомный хук useLocalStorage.

[ ] Feature 6, useEffect (10): запросы через useEffect, cleanup (abort или игнор устаревших ответов, без обновления после unmount, без дублей).

[ ] Feature 7, Error Boundary (15): class-компонент с fallback UI, кнопка-триггер ошибки, ошибка логируется.

[x] Feature 8, тесты (20): Vitest + RTL для компонентов, хука и reducer; сеть замокана; покрытие statements ≥80%, branches/functions/lines ≥50%.
Штрафы:

Class-компоненты, кроме Error Boundary: −50 за каждый.
Прямые манипуляции DOM в компонентах: −50 за каждую.
any: −20 за каждый; ts-ignore: −20 за каждый.
Компонентная библиотека (MUI/AntD): −100.
Покрытие ниже порогов: −10, −30 или −50 в зависимости от уровня.
Нет CHANGELOG.md: −90.
Нет деплоя: −20.
