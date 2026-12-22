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
