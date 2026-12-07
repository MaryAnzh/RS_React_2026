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
