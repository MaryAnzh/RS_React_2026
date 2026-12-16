# Decision log — Weather Dashboard (Task 1)

## 2026-12-07 — Working mode: ask-style, assistant edits only CHANGELOG.md

- **Did:** Agreed how the assistant works in this repo. Advice, examples and drafts go in chat. Files are not edited and checks are not run, except appending to this log after the student confirms the text.
- **Options considered:** (a) assistant edits all harness files; (b) assistant only drafts, student applies everything; (c) assistant edits only CHANGELOG.md, student applies the rest. Criteria: who writes what the student must defend, review effort, risk of unreviewed changes. Reading: CLAUDE.md §0 (decision gate) and §5 (decision log).
- **Decision & justification:** (c). Student's reason: "Я предпочитаю режим аск и ты правишь только один файл."
- **Concepts explained:** Difference between ask mode and agent mode in chat. The custom agent's tool list does not restrict files; the restriction lives in its instructions.
- **TODO:** Narrow the custom agent's editable files to CHANGELOG.md. Student applies CLAUDE.md §12 and runs `pnpm instructions:sync` and `pnpm verify:harness`.

## 2026-12-07 — Design tokens: split by value type

- **Did:** Chose to split tokens by value type. Colours and shadows go in CSS custom properties on `:root`. Sizes and radii go in a typed TS object under `src/constants/`, used through Emotion.
- **Options considered:** (a) typed TS object only (readable from CSS-in-JS, not from plain CSS); (b) CSS custom properties only (readable from CSS, not typed); (c) split by value type. Criteria: one source of truth per value, type safety, which styling layer reads each value. Reading: [Emotion — Theming](https://emotion.sh/docs/theming).
- **Decision & justification:** (c). Declined by student: justification still owed (asked, not given).
- **Concepts explained:** CSS custom properties vs TS constants. Tokens in CSS carry no penalty under course rules.
- **TODO:** Decide where the `:root` stylesheet lives. Reconcile the "one place" wording in CLAUDE.md §9 (see §12 draft).

## 2026-12-07 — Styling approach: Emotion

- **Did:** Chose Emotion (CSS-in-JS) for component styles. Course answer: CSS-in-JS is allowed and carries no penalty. Source: https://discord.com/channels/794806036506607647/1391649337313988682/1579504247513550972
- **Options considered:** Emotion (CSS-in-JS), CSS Modules, plain CSS, SCSS. Criteria: course rules, whether tokens reach the styles, dependency weight, how each component's styles stay together. Reading: [Emotion — Introduction](https://emotion.sh/docs/introduction).
- **Decision & justification:** Emotion. Declined by student: justification still owed (asked, not given).
- **Concepts explained:** A component library (MUI, AntD, Chakra) is not the same as a styling library. Emotion is the second kind, so "no component libraries" still applies to UI kits only.
- **TODO:** Install `@emotion/react` (manifest change, done by the student). Reconcile "plain React + CSS" in CLAUDE.md §6 (see §12 draft).

## 2026-12-07 — Path aliases: enabled

- **Did:** Chose to use path aliases. No code changed yet.
- **Options considered:** (a) relative imports only; (b) aliases such as `@constants/*` set in both `vite.config.ts` (`resolve.alias`, which Vitest reads) and `tsconfig.json` (`paths`). Criteria: import readability, number of places to keep in sync, how often files move between folders. Reading: [Vite — resolve.alias](https://vite.dev/config/shared-options#resolve-alias), [TypeScript — paths](https://www.typescriptlang.org/tsconfig/#paths).
- **Decision & justification:** (b). Declined by student: chose "simpler" when asked for a criterion, justification still owed.
- **Concepts explained:** Aliases must be configured in two places, and Vitest needs the Vite one to resolve them.
- **TODO:** Decide which layers besides `constants`, `types`, `components/ui` get aliases. Student sets the aliases in `vite.config.ts` and `tsconfig.json`, keeping the existing AI-COACH-RULES block unchanged.

## 2026-12-07 — Import rule enforcement: Oxlint only

- **Did:** No extra tool for import rules. Oxlint stays the only linter. Layer rules are checked in code review against CLAUDE.md §10.
- **Options considered:** (a) eslint-plugin-boundaries + madge (requires ESLint, not in the template); (b) Oxlint only, with review against CLAUDE.md §10. Criteria: fit with the template, extra dependencies, maintenance cost. Reading: CLAUDE.md §10.
- **Decision & justification:** (b). Student's reason: "подстраиваемся под проект" (adapt to the project).
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-07 — Plan location: docs/PLAN.md as a phased checklist

- **Did:** Chose to keep the plan in a separate `docs/PLAN.md`, structured as phases with checkboxes. The course spec in `docs/TASK.md` is not edited.
- **Options considered:** (a) no plan file, progress tracked only in this log; (b) separate `docs/PLAN.md` with a feature-by-feature checklist; (c) plan items written into `docs/TASK.md`. Criteria: course spec stays unchanged, one place for status, detail per feature. Reading: docs/TASK.md (the requirements) and docs/README.md.
- **Decision & justification:** (b). Student's reason: "чеклист четкого выполнения задания по пунктам" (a clear checklist for doing the task point by point).
- **Concepts explained:** Difference between the course spec (fixed text) and the working plan (status, changes over time).
- **TODO:** Keep `docs/PLAN.md` ticked as phases complete. Each phase is worked in its own chat session.

## 2026-12-07 — Local tooling: running pnpm via Corepack

- **Did:** Installed dependencies with `corepack pnpm install` (pnpm 12.4.1 from `packageManager`). Husky hooks installed via `prepare`. `corepack pnpm instructions:sync` regenerated the mirrors, and `corepack pnpm verify:harness` passed. `corepack pnpm lint` passed with 0 errors.
- **Options considered:** (a) repair the global pnpm shim with `corepack enable` (may need admin rights); (b) `npm i -g pnpm@12.4.1`; (c) run pnpm through `corepack pnpm` without changing the system. Criteria: admin rights, the same pnpm version for everyone, number of commands to type. Reading: [pnpm — Installation](https://pnpm.io/installation) · [Node — Corepack](https://nodejs.org/api/corepack.html).
- **Decision & justification:** Declined by student — chose (c), justification still owed.
- **Concepts explained:** Corepack reads `packageManager` in `package.json` and runs the pinned pnpm version. `npm install` is blocked by the `preinstall` script (`only-allow pnpm`).
- **TODO:** Hooks were installed after commit `adfc716`, so that commit did not pass through pre-commit. `corepack pnpm format` reports a formatting issue in `docs/PLAN.md`; fix it, then re-run `format`.

## 2026-12-08 — Feature specs: none, PLAN.md is the checklist

- **Did:** Decided where feature specs live. No separate spec files; feature details stay in `docs/PLAN.md`.
- **Options considered:** (a) no separate specs, feature details in PLAN.md checklists; (b) `docs/spec/`, one file per feature; (c) specs in the PR description or this log. Criteria: duplication with `docs/TASK.md`, cost of keeping several files in sync, visibility for the reviewer. Reading: `docs/TASK.md` (Feature 1–8), `docs/PLAN.md`.
- **Decision & justification:** (a). PLAN.md already covers the feature details, and it is the checklist.
- **Concepts explained:** None this step.
- **TODO:** Remove the "Spec written" item from Phase 3 in PLAN.md if it is still there.

> **2026-12-08 — Note:** TODO "Spec written" is closed: there is no such item in docs/PLAN.md, nothing to remove.

## 2026-12-08 — Branch naming: lowercase

- **Did:** Renamed the working branch to `functional-components_maryanzh` (lowercase user part) and pushed it to origin.
- **Options considered:** (a) keep `functional-components_Maryanzh`; (b) lowercase `functional-components_maryanzh`. Criteria: consistency of names across case-sensitive and case-insensitive systems.
- **Decision & justification:** (b). Student's reason: "Lowercase is the best practice for branch names, so there are no problems with case-sensitive and case-insensitive systems."
- **Concepts explained:** None this step.
- **TODO:** Check whether `functional-components_Maryanzh` was ever pushed to origin; if so, delete the remote copy.

> **2026-12-08 — Note:** TODO closed: `functional-components_Maryanzh` was never pushed to origin; only `functional-components_maryanzh` exists on the remote.

## 2026-12-08 — Favicon: placeholder now, final SVG with the palette

- **Did:** Added a placeholder `src/assets/svg/favicon.svg` and linked it in `index.html` to remove the 404 for `/favicon.ico`. The final SVG replaces it once the colour tokens exist.
- **Options considered:** (a) favicon file; (b) empty inline icon `data:,` in `index.html`; (c) leave until Phase 4. Criteria: whether the icon is part of the product, the cost of changing the template, when the console check runs. Reading: [MDN — Favicon](https://developer.mozilla.org/en-US/docs/Glossary/Favicon).
- **Decision & justification:** (a). Student's reason: "Better to fix it right away: placeholder now, final SVG when the site colour palette is added."
- **Concepts explained:** None this step.
- **TODO:** Replace the placeholder with the final SVG built from the palette tokens. Commit as `hotfix: ...`.

## 2026-12-08 — Commit message convention

- **Did:** Agreed the commit format. Work inside a phase: `<type>(phase-N): <text>`. Work outside phases (errors between phases or affecting several phases): `hotfix: <text>`, no scope. Types: the standard list from the RS School guidelines. Commit messages are in English. The rule goes in docs/PLAN.md ("How to use this file"); the reasoning goes in this log.
- **Options considered:** (a) rule only in CHANGELOG; (b) rule in the "How to use this file" section of docs/PLAN.md. Criteria: where a reviewer looks, duplication between files, keeping the harness files unchanged. Reading: the RS School commit guidelines.
- **Decision & justification:** (a) and (b) together. Types: the standard ones, as in the RS School rules. Hotfix: "Errors between phases, or affecting several phases, are hotfixes; that is why the name fits."
- **Concepts explained:** Conventional commit types. The message check belongs in a `commit-msg` hook, because `pre-commit` runs before the message is written.
- **TODO:** Commit body: no justification in the message (student's choice; reason not given, justification owed). Commit-msg check in Phase 2: implementation choice still open.

## 2026-12-08 — Commit-msg check: own script, no new dependency

- **Did:** Chose how the commit message check is built, for the first Phase 2 item. No code changed yet.
- **Options considered:** (a) commitlint with a config that allows `hotfix` and `phase-N`; (b) a short script in `scripts/` with a regex check, called from a Husky `commit-msg` hook. Criteria: new dependencies (manifest change), how the custom `hotfix` type and `phase-N` scope are expressed, maintenance cost. Reading: [commitlint](https://commitlint.js.org/), [Husky — Git hooks](https://typicode.github.io/husky/).
- **Decision & justification:** (b). Declined by student — no reason given; justification still owed.
- **Concepts explained:** None this step.
- **TODO:** Write the script and the hook (Phase 2, first item).

> **2026-12-08 — Note:** Justification added to "Commit-msg check: own script, no new dependency". Student's reason: "Simpler option; no new dependencies needed." Justification no longer owed.

## 2026-12-08 — Commit-msg check: rule details

- **Did:** Fixed the rule details for the commit-msg check before writing the script. No code changed yet.
- **Options considered:** Open edge cases: (1) auto-generated messages (merge, revert); (2) breaking-change marker `!`; (3) hotfix scope; (4) subject format; (5) body and trailers. Criteria: whether git or a person writes the message, whether a script can check it, what PLAN.md already says.
- **Decision & justification:**
  1. Merge and revert messages: pass without checks. Student's reason: so the commit stays visibly system-generated.
  2. Breaking-change marker `!`: rejected. Student's reason: not needed.
  3. Hotfix scope: kept as PLAN.md says (`hotfix: <text>`, no scope). `hotfix(phase-2)` is rejected.
  4. Format: `<type>` from the PLAN.md list, `(phase-N)` required for phase work, N any integer, colon and space, free text. Student's reason: the format is already fixed in PLAN.md.
  5. Body and trailers: not checked by the script. Student's reason: not needed.
- **Concepts explained:** None this step.
- **TODO:** Decide whether an empty text after `: ` is valid. Write the script and the Husky commit-msg hook.

## 2026-12-08 — Commit-msg check removed from Phase 2

- **Did:** Removed the commit-msg check item from Phase 2 in docs/PLAN.md (edited by the student). No code changed in this step.
- **Options considered:** (a) keep the commit-msg check as a Phase 2 item; (b) remove it. Criteria: whether the requirement is in docs/TASK.md, time cost, effect on the grade. Reading: docs/TASK.md, Feature 1.
- **Decision & justification:** (b). Student's reason: extra features not shown in the task cost time and do not affect the grade.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-08 — Layer folders and path aliases

- **Did:** Added base layer folders with stub files and index.ts re-exports; switched imports to path aliases (`@constants` in vite.config.ts and tsconfig.json). pnpm lint, format, test, build pass.
- **Options considered:** Commit message variants: (1) `feat(phase-2): add layer folders and path aliases`, (2) `refactor(phase-2): move imports to path aliases`, (3) `build(phase-2): add path aliases for constants`. Student wrote her own: `refactor(phase-2): move imports to path aliases, add base folder`.
- **Decision & justification:** Commit message `refactor(phase-2): move imports to path aliases, add base folder`. Reason for the alias change, in the student's words: "more clean and readable import; moving an import to another file causes no problems". Reason for the `refactor` type: not given, justification still owed.
- **Concepts explained:** path aliases; index.ts re-exports.
- **TODO:** none for this step.

## 2026-12-08 — Styling justification: Emotion

- **Did:** No code changed. Added the student's justification for the styling decision logged earlier.
- **Options considered:** See the earlier styling entry in this log.
- **Decision & justification:** Emotion (CSS-in-JS). Student's reason: CSS-in-JS lets JavaScript be embedded in CSS, which simplifies working with styles and typing values. Known trade-off named by the student: Next.js would not load styles from the server; to be considered later if the project moves to Next.js.
- **Concepts explained:** None this step.
- **TODO:** Install `@emotion/react` (Phase 2 in docs/PLAN.md).

## 2026-12-08 — Styling setup: Emotion, styles folder, normalize, root variables

- **Did:** Installed `@emotion/react`. Added `src/styles/` with a normalize file and `variables.css` (CSS custom properties on `:root`).
- **Options considered:** None recorded by the student.
- **Decision & justification:**
  1. Styles folder: Declined by student, no reason given. Justification still owed.
  2. Normalize file: to reset browser styles (student's words).
  3. `variables.css` on `:root`: for variables in the root (student's words).
- **Concepts explained:** None this step.
- **TODO:** Justification for the styles folder. Typed TS object for sizes and radii in `src/constants/` (not created yet).

## 2026-12-09 — Theme switching via data-theme attribute

- **Did:** Added theme tokens on `:root` for the dark theme and under `[data-theme="light"]` for the light theme in `src/styles/variable.css`.
- **Options considered:** None recorded by the student.
- **Decision & justification:** The theme is switched through the `data-theme` attribute, with tokens as CSS variables. Student's reason: CSS variables are lighter and the theme switches faster.
- **Concepts explained:** None this step.
- **TODO:** Add state in `App.tsx` for switching the theme.

## 2026-12-09 — SVG icons as React components and @assets alias

- **Did:** No code changed yet in this step. Decided how SVG icons are imported; `@assets` alias is set in vite.config.ts and tsconfig.json.
- **Options considered:** (a) `vite-plugin-svgr` with `?react` imports; (b) plain Vite import as a URL string for `<img src>`. Criteria: whether icons are coloured through the theme tokens, number of icons, new dependency cost.
- **Decision & justification:**
  1. SVG import: (a) `vite-plugin-svgr`. Student's reason: "I made tokens for the themes."
  2. `@assets` alias: set in both config files. Justification still owed.
- **Concepts explained:** None this step.
- **TODO:** Install `vite-plugin-svgr` as a dev dependency with pnpm and add it to vite.config.ts; add its type reference in src/vite-env.d.ts. Decide the name of the `@types` alias (possible clash with `@types/*` packages). Write `ICON_PICKER` in src/constants.

## 2026-12-09 — Google Fonts (Roboto, Inter) declared in CSS

- **Did:** added Roboto and Inter from Google Fonts in a separate fonts CSS file.
- **Options considered:** link in index.html; @import in CSS; @fontsource packages; own @font-face files with local .woff2. Criteria: external requests, new dependencies, where the code lives, font-display, which weights are used. Reading: docs/README.md, MDN @font-face and font-display.
- **Decision & justification:** Google Fonts declared in CSS. Justification: separation of concerns, so the head is not overloaded, and a separate fonts file is easier to read.
- **Concepts explained:** none beyond the options above.
- **TODO:** confirm the font weights used; decide font-family tokens (where they live); decide font-display.

## 2026-12-09 — UI component generator: one generic template

- **Did:** Added `scripts/create-component.mjs` and the `ui:component` script in `package.json`. The script creates a component folder in `src/components/ui/<Name>` with `index.ts`, `Name.tsx`, `styled.ts`, `types.ts`, and an optional `constants.ts`. Marked the "Create script for UI component" item done in `docs/PLAN.md`.
- **Options considered:** Scope: all UI primitives with one template, or only simple wrappers such as Typography. Parameters: a tag and props type passed to the script, or one template for all. `children`: optional in the template, or separate templates per component. Criteria: how much code each option adds and how easy it is to delete or change later.
- **Decision & justification:** One generic template for all UI primitives, with no script parameters for tag or props type. Student's reason: it is routine work, the script simplifies it and saves time, and it is cheaper to delete a template than to add one for each component.
- **Concepts explained:** None this step.
- **TODO:** Decide `children` (optional, or separate templates); the student's example puts variant constants (for example `View = { heading1: {} }` for Typography) in the styled component; align the naming of the constants file with that example. Fix the usage text in the script (`pnpm component` vs the `ui:component` script name). Decide how the template types the rest props (Button and Input need their own HTML props).

## 2026-12-09 — UI component template: keep children as required

- **Did:** No code changed. Recorded the decision on `children` for the generic UI template in `scripts/create-component.mjs`.
- **Options considered:** Keep `children` in the template, or remove them and add per component. Criteria: how many primitives render children, and the cost of removing them later.
- **Decision & justification:** Keep `children` in the template, required. Student's reason: most components will use them; if a component does not, she removes them, because the template is built for the majority.
- **Concepts explained:** None this step.
- **TODO:** Remove `children` from components that do not render them (for example Icon or Input, if they do not need them). Open items from the previous entry: constants file naming, usage text, typing of rest props.

## 2026-12-11 — Media breakpoints: split by direction, mobile first

- **Did:** Split breakpoints in `src/constants/media.ts` into `MEDIA_MAX_WIDTH` (max-width queries), `MEDIA_BREAKPOINTS` (numeric widths) and `MEDIA_MIN_WIDTH` (min-width queries for desktop). Typography media query uses `MEDIA_MAX_WIDTH.MOBILE`.
- **Options considered:** One object with mixed directions vs. one object per direction. Boundary 1600: shared by DESKTOP_MD (max-width) and DESKTOP_LG (min-width), or max-width 1599px. Criteria: a name means one thing inside an object; no gaps for fractional widths.
- **Decision & justification:** Mobile is the default, so mobile styles use max-width and desktop starts at min-width 1600px. Kept 1600: with max-width 1599px, fractional widths such as 1599.5px fall into the gap.
- **Concepts explained:** Mobile-first media queries; gaps between max-width and min-width.
- **TODO:** Decide whether `MEDIA_BREAKPOINTS` is needed (not used yet) and remove the duplicate 1600 value from one of the objects.

## 2026-12-11 — Typography: first-letter capitalization

- **Did:** Removed `text-transform` from Typography styles. `withoutUppercase` now controls `display: block` and `::first-letter` capitalization. Mobile media uses `media.size` and `media.lineHeight`.
- **Options considered:** Not presented before the change; recorded as the student's choice.
- **Decision & justification:** `display: block` is set only when the first letter is capitalized, because `::first-letter` works on block elements. Student's reasoning: without block display the first letter does not change.
- **Concepts explained:** `::first-letter` and block display.
- **TODO:** Decide whether the name `withoutUppercase` should describe the effect (it only turns off first-letter capitalization). Add a test for the capitalization branch.

## 2026-12-11 — Tests: explicit Vitest imports; font units in px

- **Did:** Typography tests import `vi`, `describe`, `it`, `expect` from `vitest` explicitly. Font sizes in `src/constants/typography.ts` stay in px.
- **Options considered:** Global Vitest globals vs. explicit imports; rem (CLAUDE.md §9) vs. px.
- **Decision & justification:** Explicit imports: student's reasoning: it is clear that the test runner is Vitest. px: Declined by student — justification still owed; the harness rule says rem.
- **Concepts explained:** None.
- **TODO:** Student to decide rem vs px and log the justification.

## 2026-12-11 — Icon: one size prop, styling props stay out of the DOM

- **Did:** Icon takes `iconName` from `ICONS_PICKER`, sizes through `size` and `width`, and `rotate`. `iconSize` removed. `size`, `rotate` and `width` are read in `styled.ts`, not forwarded to the SVG.
- **Options considered:** `iconSize` (from ELEMENT_SIZES) vs numeric `size`; forwarding styling props vs filtering them.
- **Decision & justification:** Student's choice: `size` only, styling props not in the DOM (checked in DevTools).
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-12 — Checkpoint: Phase 2 UI kit progress

- **Did:** No code changed in this step. Checked the Icon folder: no `console.` calls are left. Last test run: 12 tests in 3 files passed.
- **Options considered:** None this step.
- **Decision & justification:** None this step.
- **Concepts explained:** None.
- **TODO:** Add the readiness rule to `docs/PLAN.md` (already decided in the 2026-12-10 entry). Next components: Button, Input. Open items from earlier entries: rem vs px, `MEDIA_BREAKPOINTS` use, duplicate 1600 value, `--constants` flag wiring.

## 2026-12-10 — UI component tests and plan checkboxes

- **Did:** The `ui:component` script keeps the `--constants` flag for components that may need constants. PLAN: each simple UI component has its own checkbox; a component is ticked only when it is created, its test is written, and `pnpm test` passes.
- **Options considered:** Write tests after all components are built vs. write a test together with each component.
- **Decision & justification:** Test stub is created together with each component and is filled in as the component is written.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-12 — Button styles: split into three files

- **Did:** Split Button styles into `styled.ts` (ButtonWrap), `styled-base.ts` (ButtonDefault reset), and `styled-actions.ts` (hover, focus, active and disabled states via `buttonActions`). `pnpm format`, `pnpm build`, `pnpm test` and `pnpm coverage` pass.
- **Options considered:** Not presented before the change; recorded as the student's choice.
- **Decision & justification:** Styles split into three files. Student's reason: the linter does not allow files longer than 50 lines. Note: the rule reported by `pnpm lint` is `max-lines-per-function` (50 lines per function), and a warning remains in `styled.ts` (the ButtonWrap interpolation function, 58 lines).
- **Concepts explained:** None this step.
- **TODO:** Resolve the `max-lines-per-function` warning in `styled.ts` (student's decision). Confirm where the rule is configured: it was not found in `.oxlintrc.json`, `package.json` or `.oxfmtrc.json`.

## 2026-12-12 — Input: error comes from the parent, optional

- **Did:** Raw Input component written (`Input.tsx`, `types.ts`, `styled.ts`). No test yet.
- **Options considered:** Where the error state lives: inside Input (validation) or in the parent (request result). Error required or optional. Whether to link the error to the field with `aria-invalid` and `aria-describedby`. Criteria: who owns the error state; what the user sees and hears. Reading: TASK.md Feature 3; MDN `aria-invalid` and `aria-describedby`.
- **Decision & justification:** The error comes from the parent, because the server error must be shown (TASK Feature 3). The error is optional, because a request can succeed without an error. `aria-invalid` and `aria-describedby` are used, because it is clearer to the user that an error happened. Student's reasoning.
- **Concepts explained:** None this step.
- **TODO:** Decide how the error element gets its `id` for `aria-describedby`. Fix `htmlFor="{id}"` and `id="{id}"` (string literals, not expressions). Align `label` and `error` types with the code. Write tests, including the aria link (student is thinking about how). Decide on the input length limit (open, not logged).

## 2026-12-12 — Button: disabled test uses fireEvent

- **Did:** Disabled test uses `fireEvent.click` instead of `user.click`. Checked: `user.click` throws on an element with `pointer-events: none`, which the disabled style sets.
- **Options considered:** Keep `fireEvent.click`; use `userEvent` with the pointer-events check disabled; remove `pointer-events` from the disabled style. Criteria: does the test check the user-visible behaviour (no click handler call) without fighting the library. Reading: MDN `:disabled`; user-event docs on `pointerEventsCheck`.
- **Decision & justification:** `fireEvent.click`. Student's reasoning: `userEvent` throws on `pointer-events: none` before the click happens, so the test would fail for the wrong reason.
- **Concepts explained:** None this step.
- **TODO:** None for this test. The `max-lines-per-function` warning in `styled.ts` is still open (see the entry above).

## 2026-12-12 — Input: tests cover label, onChange and aria links

- **Did:** Wrote Input tests: value from parent, `onChange`, controlled value, `aria-invalid` and `aria-describedby` when there is an error, no description without an error. Fixed `htmlFor` and `id` to use JSX expressions. `pnpm test` passes (22 tests).
- **Options considered:** How to check the error link: `toHaveAccessibleDescription` or checking the `id` attribute directly. Criteria: does the test check what a screen reader user gets. Reading: MDN `aria-describedby`; Testing Library accessible queries.
- **Decision & justification:** `toHaveAccessibleDescription`. Student's reasoning: it is the description a screen reader reads, so the test checks behaviour, not the internal `id`.
- **Concepts explained:** None this step.
- **TODO:** Tick Input in PLAN.md (student edits it).

## 2026-12-12 — Input: length limit deferred

- **Did:** No change. The task has no input length requirement.
- **Options considered:** Limit in the component (`maxLength`) or no limit. Criteria: where the limit is enforced; what the API accepts.
- **Decision & justification:** Deferred by student — the task has no length requirement, so no limit is written for now. No revisit condition stated.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-12 — Button: max-lines-per-function warning resolved

- **Did:** Button styles split into three files (see the entry above). `pnpm lint` reports 0 warnings and 0 errors.
- **Options considered:** Not presented separately; the split was the student's approach to the 50-line limit.
- **Decision & justification:** Split into three files. Student's reason: the code is cleaner and easier to read.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-13 — Units: one source of truth; SearchBar in layout; custom select deferred

- **Did:** Added `UNITS` (`metric`, `imperial`) in `src/constants/units.ts` and `UnitsType` derived from it in `src/types/units.ts`. Added `SearchBar` in `src/layout/SearchBar`, built from the `Input` and `Button` UI components. Units use a native `select`. `pnpm test` passes (27 tests), `pnpm lint` reports 0 warnings, `pnpm format` and `pnpm build` pass.
- **Options considered:** Where `SearchBar` lives: `components/`, `layout/`, or a page. Criteria: what it gets (props or state), how many places use it, what role the folder has. Reading: CLAUDE.md §10 (layers).
- **Decision & justification:** `layout/`. Student's reason: layout holds the components that build the site grid.
- **Concepts explained:** None this step.
- **TODO:** Replace the native `select` with a custom select (planned, if time allows). Rules for imports from `layout` are still PENDING (CLAUDE.md §10). Tick SearchBar in PLAN.md (student edits it).

## 2026-12-13 — Custom select: deferred

- **Did:** No change. Units use a native `select` in `SearchBar`.
- **Options considered:** Keep the native `select` or build a custom one. Criteria: time left after the graded features.
- **Decision & justification:** Deferred by student — the graded task features come first; a custom select is added only if time is left.
- **Concepts explained:** None this step.
- **TODO:** Revisit after all Phase 3 features are done.

## 2026-12-13 — SearchBar: form with city input, units and submit

- **Did:** Added `SearchBar` in `src/layout/SearchBar`, built from the `Input` and `Button` UI components. The units `select` is native (°C by default, °F as the second option). On submit it calls `onSearch` with the trimmed city and the selected units. A blank city is not submitted. Enter in the city field submits. 4 tests in `SearchBar.test.tsx`.
- **Options considered:** Not presented separately; the behaviour follows the task (city search, units selector).
- **Decision & justification:** Trim the city, because spaces carry no information and a user may type them by accident or on purpose. Do not submit a blank city, because searching for nothing makes no sense. Student's reasoning.
- **Concepts explained:** None this step.
- **TODO:** Connect `onSearch` to the fetch layer (Phase 3). Tick SearchBar in PLAN.md (student edits it).

## 2026-12-13 — Weather icons and condition mapping

- **Did:** Added AI-generated weather icons and a weather-condition mapping in utils.
- **Options considered:** Not discussed.
- **Decision & justification:** Student used another AI to generate icons because of token usage and the number of questions. Student placed the mapping in utils as utility logic.
- **Concepts explained:** `img` is the ARIA role for a meaningful icon; its accessible name comes from `aria-label`.
- **TODO:** Update the icon role and the corresponding test.

## 2026-12-13 — WeatherCard: display and tests

- **Did:** Added a display-only WeatherCard in layout. Tests cover city, rounded temperature, metric and imperial symbols, weather labels and the unknown-code fallback. Student-reported checks passed: 31 tests, lint with no warnings or errors, format, build and verify:harness.
- **Options considered:** Keep inline SVG with a targeted lint exception, or use a native img. Discussed role-based queries versus label-based queries.
- **Decision & justification:** Student removed the role to resolve the lint error and changed the weather-icon assertions to getByLabelText.
- **Concepts explained:** Label-based queries verify the label, not image-role semantics. The max-lines-per-function warning applied to the describe callback.
- **TODO:** Revisit accessible SVG semantics; passing label-based tests does not establish an image role. Student to update the WeatherCard checkbox in PLAN.md.

## 2026-12-13 — Temperature storage: selected units

- **Did:** Recorded the student's decision to store temperature in the units selected by the user. No code changed in this step.
- **Options considered:** Store Celsius and convert for display, or store temperature in each location's selected units.
- **Decision & justification:** Store temperature in the user's selected units. Student cited the task-chat clarification that the provided data shape is an example and may be changed with justification; the storage-specific reason remains to be recorded.
- **Concepts explained:** The name tempC implies Celsius and would be misleading for a Fahrenheit value.
- **TODO:** Choose a unit-neutral field name and record the storage-specific justification. Keep units alongside the temperature.

## 2026-12-13 — Saved locations and request cleanup

- **Did:** Student added reducer logic and an API request. No code changed by the assistant.
- **Options considered:** useState or useReducer for the collection; abort requests or ignore stale results for effect cleanup.
- **Decision & justification:** Student chose useReducer because the collection has more complex state. A city is saved once; its temperature is converted when the unit system changes.
- **Concepts explained:** Type assertions do not validate API responses at runtime.
- **TODO:** Validate the API response. Cleanup approach deferred by student; revisit when connecting requests to useEffect. Determine how unit conversion stays consistent with saved units.

## 2026-12-13 — SavedLocations display

- **Did:** Added a list component with loading, error and empty states, weather cards, and remove/refetch callbacks. Student reported 37 tests passing and lint without warnings or errors.
- **Options considered:** Explicit status role on a paragraph or the native output element.
- **Decision & justification:** Student used output for loading; it has an implicit status role and passes lint.
- **Concepts explained:** SavedLocations receives typed locations and callbacks through props.
- **TODO:** Connect the list and callbacks to application state.

## 2026-12-13 — App composition

- **Did:** Student exported layout components, added the state alias, and connected the saved-locations reducer and remove callback in App.
- **Options considered:** Not discussed separately.
- **Decision & justification:** Student deferred onSearch and onRefetch until Feature 6. WeatherCard will show the current result once result state is populated in Feature 3.
- **Concepts explained:** The remove callback dispatches an action with the selected location ID.
- **TODO:** Connect search, result state and refetch; verify the updated app with lint, format, tests and build.

## 2026-12-13 — Temperature storage and conversion clarified

- **Did:** Clarified that `tempC` in TASK.md is an illustrative field name; the app stores the value as `temp` and converts it when the selected unit system changes. Closed the follow-up TODO about how conversion stays consistent. No code changed.
- **Options considered:** Keep the example field name `tempC` or use the unit-neutral name `temp`. Reading: TASK.md Feature 4 and the 2026-12-13 Temperature storage entry.
- **Decision & justification:** “The Celsius field in the task is only an example; we store the value as `temp` and show Fahrenheit or Celsius based on the selected units.”
- **Concepts explained:** The name `temp` does not imply Celsius; the selected units determine conversion and display.
- **TODO:** None for temperature storage and conversion.

## 2026-12-13 — Geocoding provider

- **Did:** No code changed. Chose Open-Meteo Geocoding for city lookup.
- **Options considered:** Open-Meteo Geocoding or another free, keyless geocoder. Criteria: cost and whether an API key is required. Reading: Open-Meteo Geocoding API documentation.
- **Decision & justification:** Open-Meteo Geocoding, because it is free and does not require an API key.
- **Concepts explained:** None.
- **TODO:** Decide how to handle multiple city matches: use the first result or show a list.

## 2026-12-13 — Handling multiple geocoding matches

- **Did:** No code changed. Chose to use the first geocoding result when multiple cities match.
- **Options considered:** Use the first result or show a list. Criteria: avoid adding interaction steps while considering the risk of a wrong match. Reading: Open-Meteo Geocoding API documentation.
- **Decision & justification:** Use the first result. Student's reason: “It’s annoying to make a million choices. The user just wants to see the weather, not make ten choices.”
- **Concepts explained:** None.
- **TODO:** None.

**2026-12-13 — Note:** Student asked to defer design decisions until after writing code. I declined that timing and will keep questions brief and focused on the next decision needed.

## 2026-12-13 — Search state in App

- **Did:** No code changed. Chose to keep the current search state in `App` using `useState`.
- **Options considered:** `useState` in `App`, a custom hook, or the shared reducer. Criteria: where loading, error and result state is easiest to connect and test. Reading: `docs/hooks.md` → Basic Hooks and Custom Hooks.
- **Decision & justification:** `useState` in `App`, because the app is small and this will be clearer and simpler.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-14 — Request cancellation and network mocks

- **Did:** Student added AbortController to the search effect and API requests. Student reported 46 tests passing, plus lint, format, and harness checks.
- **Options considered:** Abort requests or ignore stale responses; mock fetch with vi.spyOn or use MSW. Reading: docs/hooks.md → useEffect; docs/README.md → testing links.
- **Decision & justification:** AbortController, because it is a modern best-practice approach. vi.spyOn(fetch), because it is built in, needs no additional dependency, and is sufficient for the tests.
- **Concepts explained:** Aborting cancels requests; ignoring stale responses prevents their results from updating state.
- **TODO:** Verify imperial search and build. Complete and test per-item refetch.

## 2026-12-14 — API helpers and response validation

- **Did:** Student added shared request helpers, a RequestError type, and type guards for geocoding and weather responses.
- **Options considered:** Treat the response as unknown and validate it, or use a type assertion. Reading: TypeScript — Narrowing.
- **Decision & justification:** Use unknown and check the required fields: this is more accurate than simply asserting a type.
- **Concepts explained:** Type assertions do not validate API data at runtime; type guards can check its shape.
- **TODO:** None for response validation.

## 2026-12-14 — Saved locations and testing strategy

- **Did:** Student moved the refetch hook to `hooks`, added an alias, and updated the app and tests.
- **Options considered:** Hook placement; refetch via status, click handler, or App; coordinate or generated ID; duplicate handling; keeping or clearing cached weather; reducer, hook, and UI testing. Reading: `docs/hooks.md`, `docs/README.md`, and `docs/TASK.md`.
- **Decision & justification:** Hook in `hooks` for separation by layer; reducer status triggers refetch for request and abort control; coordinates identify a location and help with persistence. Disable Save and show “Already saved” because it is clearer and more convenient. Keep previous weather on error because seeing both is convenient.
- **Decision & justification:** Test the pure reducer directly, the hook with `renderHook` and mocked API, and UI by role and text; mock the network.
- **Concepts explained:** None.
- **TODO:** Deferred by student: check repeated refetch during loading in Feature 6.

## 2026-12-14 — App function length

- **Did:** Student extracted search state and effect into `useWeatherSearch`, and the heading into `AppHeading`.
- **Options considered:** Extract search logic into a hook. Criterion: the lint limit on App function length.
- **Decision & justification:** Extract the logic into a separate hook to address the function length limit.
- **Concepts explained:** None.
- **TODO:** Verify lint and tests.

## 2026-12-14 — Failed refetch display

- **Did:** Reconfirmed the existing decision; no code changed.
- **Options considered:** Show cached weather with the error or show only the error.
- **Decision & justification:** Show the previous weather together with the error because it is convenient for the user.
- **Concepts explained:** None.
- **TODO:** Update `SavedLocationBody` to display both.

## 2026-12-14 — Saved locations persistence

- **Did:** Student added `useLocalStorage` and `useSavedLocations`.
- **Options considered:** Persistence inline or in a reusable hook; restoring `loading` or resetting it.
- **Decision & justification:** Separate storage, reducer integration, and rendering to divide responsibilities and follow the task. Persist `loading` so reload starts a new request and continues the previous operation.
- **Concepts explained:** None.
- **TODO:** Complete validation and error reporting; test restored loading and run checks.

## 2026-12-14 — Search effect trigger

- **Did:** Search submit stores a query object; the effect fetches when it changes.
- **Options considered:** Store a query object or a separate trigger identifier. Criterion: repeating the same search.
- **Decision & justification:** Store the query object: the app is small and this is more convenient. The task requires fetching through useEffect.
- **Concepts explained:** The task requires an effect, not a particular trigger.
- **TODO:** Test repeated searches.

## 2026-12-14 — Repeated requests

- **Did:** No code changed.
- **Options considered:** Disable the buttons or check loading in the handlers. Criteria: user feedback and handler protection. Reading: `docs/hooks.md` → `useEffect`.
- **Decision & justification:** Deferred by student — compare the approaches while working on Feature 6.
- **Concepts explained:** None.
- **TODO:** Revisit the choice and test repeated clicks.

## 2026-12-14 — Search during loading

- **Did:** Student chose to disable Search while a request is loading.
- **Options considered:** Disable the button or check loading in the handler.
- **Decision & justification:** Disable Search; student expected fewer unnecessary checks and memory savings.
- **Concepts explained:** Disabling the button prevents repeat clicks; significant memory savings are not guaranteed.
- **TODO:** Revisit Refetch behavior and test repeated submission.

## 2026-12-14 — Refetch during loading

- **Did:** Student disabled Refetch during loading and added a repeated-click test.
- **Options considered:** Disable the button or check loading in the handler.
- **Decision & justification:** Disable Refetch to prevent another request while the previous one is running.
- **Concepts explained:** None.
- **TODO:** None for repeated Refetch clicks.

## 2026-12-14 — Remove during loading

- **Did:** Student disabled Remove while the location is loading.
- **Options considered:** Disable Remove during loading; alternatives were not discussed.
- **Decision & justification:** Disable it for safety and to avoid possible application problems.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-14 — Error Boundary placement

- **Did:** Student added a root boundary and local boundaries around the search result and saved locations.
- **Options considered:** A root boundary, local boundaries, or both. Criterion: whether a failure should hide neighboring blocks.
- **Decision & justification:** Use both: saved locations should not hide search; the result boundary resets when a new search unmounts it. SearchBar is covered by the root boundary.
- **Concepts explained:** Unmounting the result boundary clears its error state.
- **TODO:** Confirm fallback, recovery and logging; add a test trigger and tests.

## 2026-12-14 — Error Boundary fallback and logging

- **Did:** Student added a title per boundary, a retry button, logging and a test trigger.
- **Options considered:** General or block-specific messages; reload or retry; where to log errors.
- **Decision & justification:** Pass a title so it is clearer which block failed and specific messages can be added. Log in the class to reduce operations.
- **Concepts explained:** The trigger throws during render so the boundary can catch it.
- **TODO:** Test retry and isolation between blocks.

## 2026-12-14 — Failed refetch display revised

- **Did:** Student kept the error-only display for a failed refetch.
- **Options considered:** Show the error with previous weather or show only the error.
- **Decision & justification:** Show only the error so the user immediately understands that the request failed.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-14 — Coverage scope and course clarification

- **Did:** Student ran coverage: statements 96.92%, branches 94.96%, functions 94.79%, lines 98.84%.
- **Options considered:** Coverage scope was not changed.
- **Decision & justification:** Unresolved (not student's call) — student reports that coverage penalties were removed; the clarification has not been independently verified.
- **Concepts explained:** Without `coverage.include`, the report does not necessarily cover all source files; configured exclusions also apply.
- **TODO:** Reconcile the course clarification with `docs/TASK.md`, which still lists coverage penalties.

## 2026-12-14 — RequestError class

- **Did:** Checked `RequestError` against the task penalties.
- **Options considered:** No design decision in this step.
- **Decision & justification:** `RequestError` extends `Error`; it is not a React component, so the class-component penalty does not apply.
- **Concepts explained:** The task penalizes class components other than Error Boundary, not ordinary classes.
- **TODO:** None.
