# Decision log — Character Catalog (Task 2)

## 2026-12-15 — URL schema

- **Did:** No code changed. Recorded the URL schema decision.
- **Options considered:** Page and search as path segments (`/page/1`) or query parameters (`/?page=1`); catalog root path (`/` or `/catalog`). Criteria: URL values and Hooks reading in `router.md` (`useParams`, `useSearchParams`).
- **Decision & justification:** Main route `/catalog`, detail route `/catalog/:id`. Page and search are query parameters: `/catalog?page=1`, `/catalog/57?page=1&search=value`. Justification: we are learning routing and route changes, so every screen changes through parameters; the page number and search are query parameters, so they are used as query.
- **Concepts explained:** Path parameters (`useParams`) vs query parameters (`useSearchParams`); nested route `/catalog/:id` inside `/catalog` so its content renders through `Outlet`.
- **TODO:** Decide what `/` does (redirect to `/catalog?page=1`, another page, or 404); decide what happens when `page` is missing from the URL; router library and data/declarative mode; API; testing strategy; E2E structure; deployment.

## 2026-12-16 — Router choice

- **Did:** No code changed. Recorded the router decision.
- **Options considered:** React Router vs TanStack Router. Criteria: nested routes and `Outlet`, params and search params, data loading, learning cost, pairing with later libraries. Reading: `router.md` → Getting Started and API Reference; TanStack Router official docs.
- **Decision & justification:** TanStack Router. Prior experience with it; built-in pending, success and error states; it also fits data fetching and makes working with requests easier.
- **Concepts explained:** None this step.
- **TODO:** Data vs declarative mode applies only to React Router, so it is not needed now.

## 2026-12-16 — Deployment platform

- **Did:** No code changed. Recorded the deployment decision.
- **Options considered:** GitHub Pages vs Netlify. Criteria: account access, workarounds needed for direct links and reloads (e.g. hash routing on GitHub Pages), base path configuration. Reading: `TASK.md` → Technical Requirements (SPA fallback, deployment).
- **Decision & justification:** Netlify. Existing account; no workarounds like hash routing (`#`) are needed.
- **Concepts explained:** SPA fallback: unknown paths are served with `index.html`, so direct visits and reloads of nested URLs work.
- **TODO:** Configure SPA fallback for Netlify; check a direct visit to `/catalog/57` on the deployed app; add the live link to the PR description.

## 2026-12-16 — Root path redirect

- **Did:** No code changed. Recorded the decision.
- **Options considered:** Use `/` as the catalog; redirect `/` to `/catalog`; a separate home page; 404. Criteria: what the user sees at the root and whether a separate root page is needed in a small app. Reading: `TASK.md` → Feature 2 (Router & nested layout).
- **Decision & justification:** Redirect `/` to `/catalog`. A separate root page is unnecessary in a small learning app and would be unclear to the user.
- **Concepts explained:** Redirect: the router replaces the current URL with another one.
- **TODO:** Decide whether this redirect is done in the router or in `_redirects`; check that `/` → `/catalog` → `/catalog?page=1` works as two redirects in a row.

## 2026-12-16 — Missing page parameter

- **Did:** No code changed. Recorded the decision.
- **Options considered:** Redirect to `/catalog?page=1`; show page 1 without changing the URL; 404. Criteria: the task requires `page` in the URL, and the user should be able to see what the URL means. Reading: `TASK.md` → FAQ "Does the page param always need to be in the URL?"; `router.md` → Basic Routing (URL values).
- **Decision & justification:** Redirect to `/catalog?page=1`. The user may not know that `page=1` is required, so the redirect gives them a correct URL.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-16 — API

- **Did:** No code changed. Recorded the decision.
- **Options considered:** Rick & Morty API; other key-free paginated APIs. Criteria: no key needed, pagination, name search, detail endpoint, and how the API responds to empty results and out-of-range pages. Reading: `TASK.md` → What you'll build; Rick & Morty API documentation.
- **Decision & justification:** Rick & Morty API. It is interesting to work with, and it needs no access key.
- **Concepts explained:** None this step.
- **TODO:** Check the API responses for an empty search and for a page number that is too large before building the list.

## 2026-12-16 — SPA fallback on Netlify

- **Did:** No code changed. Recorded the decision.
- **Options considered:** A `_redirects` file in `public/`; redirect rules in `netlify.toml`. Criteria: where the rules live, how readable they are, and whether unknown paths and nested URLs are handled. Reading: `TASK.md` → Technical Requirements (SPA fallback); Netlify documentation on redirects and rewrites.
- **Decision & justification:** `public/_redirects`. It avoids Netlify's own 404 page and sends nested URLs and unknown paths to the app.
- **Concepts explained:** SPA fallback: a path with no file is answered with `index.html` and status 200, so the client router can render the page. A redirect (301/302) would change the URL instead.
- **TODO:** One catch-all rule covers `/catalog/:id` as well, so a separate rule for it is not needed; verify on the deployed app.

## 2026-12-16 — Unit test network mocking

- **Did:** No code changed. Recorded the decision.
- **Options considered:** `vi.mock` for the API module; stubbing global `fetch` (`vi.stubGlobal`); a request-interception library such as MSW. Criteria: closeness to real HTTP requests, setup cost, dependence on implementation details. Reading: `docs/README.md` → Vitest and RTL links.
- **Decision & justification:** `vi.mock`. Prior experience with these mocks; the app is small, so another library is unnecessary.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-16 — E2E network and real API

- **Did:** No code changed. Recorded the decision.
- **Options considered:** Real Rick & Morty API in Playwright; intercepting requests with `page.route`. Criteria: test stability when the API is slow or unavailable, and whether the test must check the real API integration. Reading: `docs/README.md` → Playwright link.
- **Decision & justification:** `page.route`, so tests are stable when the API is slow or down. The course is about routing, not the API, so mocking the API is enough. The real API is not used in tests, and tests do not send requests to the live API when deployed or run locally.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-16 — Test layer split

- **Did:** No code changed. Recorded the student's answer.
- **Options considered:** Which behavior is covered by unit tests and which by E2E. Criteria: whether a real browser and real URL navigation are needed. Reading: `docs/README.md` → Vitest, RTL and Playwright links.
- **Decision & justification:** Student considers this not needed as a separate decision; the network-related answer is in the E2E network entry above. Justification still owed for the split itself.
- **Concepts explained:** None this step.
- **TODO:** Confirm the split when writing the tests.

## 2026-12-16 — E2E structure

- **Did:** No code changed.
- **Options considered:** Page-object helpers; selectors inside each test. Criteria: repeated actions across specs, readability, role-based locators. Reading: `docs/README.md` → Playwright link.
- **Decision & justification:** Deferred by student — they want to read and decide when writing the tests.
- **Concepts explained:** None this step.
- **TODO:** Revisit when the first E2E spec is written.

## 2026-12-16 — Test timing and coverage

- **Did:** No code changed. Recorded the decision.
- **Options considered:** Write tests at the end of the project; write tests together with each phase and check coverage after each phase.
- **Decision & justification:** Write tests with each phase and check coverage after each phase. This is more correct, and the testing item is done even if something else is not finished.
- **Concepts explained:** None this step.
- **TODO:** Check the coverage thresholds in the project config; the penalty thresholds in `TASK.md` apply to statements (80%, 70%, 50%).

## 2026-12-16 — Root redirect mechanism

- **Did:** No code changed. Decided where the `/` → `/catalog` redirect lives.
- **Options considered:** Redirect in the router config (TanStack Router) vs a rule in `public/_redirects` (Netlify-specific).
- **Decision & justification:** Router. It keeps the app independent of the deployment platform.
- **Concepts explained:** Client-side redirect (the router changes the URL inside the app) vs server-side rule (the host returns a redirect response).
- **TODO:** After the first Netlify deploy, check whether the `/*` rule in `_redirects` behaves as expected for `/catalog/:id` and unknown URLs. Adjust based on the result (student's call).

## 2026-12-16 — Test layer split (reopened)

- **Did:** No code changed. Clarified the question: which scenarios go to unit tests and which to E2E.
- **Options considered:** Criteria from `docs/README.md` (Vitest/RTL, Playwright). Criterion: is a real browser and URL change during navigation needed, or is one component or hook with mocked data enough.
- **Decision & justification:** Unresolved (student's call). Waiting for the student's scenario list. Both unit and E2E tests are required by the task.
- **Concepts explained:** None this step.
- **TODO:** Student lists scenarios per layer with a one-line justification each.

## 2026-12-16 — Project setup order

- **Did:** No code changed. Recorded the setup plan before the API check and the task.
- **Options considered:** Start the task right away vs set up tooling, UI kit and folder structure first. Criteria: what must be stable before feature work starts, and what is reused from the previous project.
- **Decision & justification:** Order: (1) check lint, format and pre-commit hooks; (2) copy the UI kit from the previous project (Typography, Button, Input, Icon, theme); (3) set up path aliases and the folder structure as in `functional-components-maryanzg`; (4) check the API; (5) start the task. Justification still owed by the student.
- **Concepts explained:** None this step.
- **TODO:** When copying the UI kit, check the guardrails: no `any`, no `ts-ignore`, plain React and CSS only, function components. Check that `functional-components-maryanzg` exists locally or on the remote (`git fetch`, `git branch -a`). Check the Rick & Morty API before building the list.

## 2026-12-16 — Styling responsibilities and button colors

- **Did:** No code changed. Recorded the split of styling responsibilities and the button color mapping.
- **Options considered:** The student's split: CSS variables for colors and constants; TypeScript and Emotion for media breakpoints, sizes and color selection.
- **Decision & justification:** Colors and constants come from `variable.css` as CSS variables. TypeScript and Emotion handle media breakpoints, sizes and color selection. Button colors are fixed per variant in `BUTTON_COLOR` (`PRIMARY`, `SECONDARY`, `ACCENT`, `GHOST`) as `var(--…)` strings, so a theme change only requires changing the CSS variables. Justification: CSS variables make a theme change possible without touching TypeScript; props set a fixed color for each button; the split separates responsibilities.
- **Concepts explained:** CSS custom properties cannot be used inside media query conditions, so breakpoints must come from TypeScript.
- **TODO:** Decide how the theme switch redefines the variables (which selector or class carries the new values). Not decided yet.

## 2026-12-16 — Styling approach

- **Did:** No code changed. Recorded the styling decision.
- **Options considered:** Not presented by the coach before the choice; the student chose on her own initiative. Reading for comparison: Emotion documentation (https://emotion.sh/docs/introduction).
- **Decision & justification:** Emotion styled components (CSS-in-JS). CSS-in-JS lets JavaScript be used inside styles and passes props and constants into style code, which simplifies writing code.
- **Concepts explained:** CSS-in-JS: styles are written in JavaScript/TypeScript and turned into CSS at runtime.
- **TODO:** Decide what happens to `src/styles/variable.css` (keep global CSS variables and use them with `var()` in Emotion styles, move them into a theme object, or both). Install Emotion with pnpm: `pnpm add @emotion/react @emotion/styled`.

## 2026-12-16 — Folder structure and reused UI components

- **Did:** No application code changed in this entry. Recorded the folder structure taken from the `functional-components-maryanzg` branch and the icons added for the layout.
- **Options considered:** None presented by the coach before the choice; the student chose on her own initiative. Structure: `src/assets` (SVG, favicon), `src/constants` (shared constants), `src/components/ui` (UI components), `src/types` (shared types).
- **Decision & justification:** Folder structure and UI components moved from the `functional-components-maryanzg` branch. The components were already built in the previous task, so reusing them simplifies and speeds up the layout.
- **Concepts explained:** None this step.
- **TODO:** Check the reused components against the guardrails (`Input` reviewed: OK; `styled` and `types` not yet reviewed).

## 2026-12-16 — Using vite-plugin-svgr for SVG icons

- **Did:** Installed `vite-plugin-svgr` (devDependencies, `^5.2.0`). The plugin is already configured in `vite.config.ts`. Added the `vite-plugin-svgr/client` type reference to `src/vite-env.d.ts`; the `iconPicker.ts` import error is resolved.
- **Options considered:** None presented by the coach before the install; the student chose on her own initiative. Decision recorded after the fact.
- **Decision & justification:** Use `vite-plugin-svgr` to work with SVG more conveniently. Icons use `stroke="currentColor"`, so their color can be changed in the current version when needed.
- **Concepts explained:** None this step.
- **TODO:** Check the icon color change with `currentColor` when the first icon is used in the UI.

## 2026-12-16 — Icon style: uniform stroke-only icons

- **Did:** No code changed. Recorded the icon style rule for the SVG test.
- **Options considered:** Check `fill` as well as `stroke`, or only `stroke`; allow icons without a stroke, or reject them. Criteria: whether the icon set is uniform and whether the test should catch deviations in `fill`.
- **Decision & justification:** Icons are intentionally uniform: `fill="none"`, and icons without a stroke are not allowed. Justification: the icon set is meant to look the same, so an icon without a stroke breaks that style.
- **Concepts explained:** None this step.
- **TODO:** Decide whether the test should also check that `fill` is `none` or `currentColor` in every icon.

## 2026-12-16 — Checking SVG attributes with a parser

- **Did:** No code changed. Recorded how the SVG test checks attributes.
- **Options considered:** Substring search in the raw SVG text (`toContain`) vs parsing the SVG with `DOMParser` and querying elements. Criteria: whether the check is tied to the element and its attribute.
- **Decision & justification:** `DOMParser`. The parser is needed to check the attributes themselves.
- **Concepts explained:** `DOMParser` turns a string into a DOM document, so elements and their attributes can be queried.
- **TODO:** None this step.

## 2026-12-17 — API responses checked

- **Did:** Checked Rick & Morty API responses: list, pagination, name search, empty search, wrong name, out-of-range page, details, wrong id. Saved samples in `docs/apiData/`. No code changed.
- **Options considered:** None; this is a check, not a design choice.
- **Decision & justification:** No decision in this step (check only).
- **Concepts explained:** None this step.
- **TODO:** Check HTTP status codes of error responses. Decide how the app shows API errors. Clarify the `?page=3&name=rick` result.

## 2026-12-17 — Import layers for shared folders

- **Did:** No code changed. Recorded the import rules between shared folders and checked the current imports in `src/constants`, `src/types` and `src/assets`: they follow the rules.
- **Options considered:** None presented by the coach; the student proposed the layers herself. Types are placed in `src/types` rather than next to the API module.
- **Decision & justification:** Import direction per folder: `assets` imports nothing; `constants` imports `assets` and its own files; `types` imports only `constants`; `utils` (if created) imports `constants` and `types`; `components` imports the folders above. Justification: to avoid circular dependencies.
- **Concepts explained:** None this step.
- **TODO:** When `utils` is created, check its imports against this rule. Recheck PLAN item 6 (types for items and paginated responses) when reaching it.

## 2026-12-17 — Page templates and navigation component

- **Did:** Added templates for `layout/Header`, `pages/Catalog` (`CatalogPage`), `pages/About` (`AboutPage`) and `pages/NotFound` (`NotFoundPage`). Renamed the `pages/NotFount` folder to `NotFound`, and the navigation component folder from `Navigate` to `Nav`. Student reports that tests, lint and format pass. Coach found that `ui/Nav/index.ts` exports `Nav`, while `ui/index.ts` and `layout/Header/Header.tsx` still import `Navigate`. Not fixed by the coach.
- **Options considered:** For nav items: a plain `<a href>` vs a link component from the router. Not chosen; routing is not built yet.
- **Decision & justification:** Deferred by student — how nav items link to routes; revisit at the routing step. Component folder name: chose `Nav`; justification still owed (Declined — justification owed).
- **Concepts explained:** None this step.
- **TODO:** Fix the export name mismatch (`Nav` vs `Navigate`) in `ui/index.ts` and `Header.tsx`. Run `pnpm build` to confirm types pass (tests may not import Header). Re-check the earlier `styled` import error in `Header.tsx`.

## 2026-12-17 — Routing style: code-based routes with TanStack Router

- **Did:** No code changed. Recorded the routing setup decision for TanStack Router.
- **Options considered:** Code-based routes (routes defined as TS objects in code) vs file-based routes (generated from files). Criteria: whether generation is needed, whether the config is in one place, whether the Vite config must change, and whether `main.tsx` must change. Reading: `docs/router.md` → _Getting Started_. Coach note: I did not verify that the file-based option was presented in this session.
- **Decision & justification:** Code-based routes, with `RouterProvider` rendered inside `App`. Justification (student's words): routes are TS objects, nothing to generate, everything is visible in one place, no change to the Vite config, and `main.tsx` stays untouched because its rules are fixed; wrapping the router in `App` keeps that.
- **Concepts explained:** None this step.
- **TODO:** Smoke test in `e2e/example.spec.ts` expects the "Character catalog" heading at `/`. Once `/` redirects to `/catalog`, check that the heading is on the catalog page. Nav link mechanism is still open (see the page templates entry).

## 2026-12-17 — Note: routing options compared by the student

- **Did:** Student described the two routing options in her own words; no code changed.
- **Options considered:** File-based routing vs code-based routing (see the entry above).
- **Decision & justification:** No new decision. Student's comparison: file-based suits large apps but requires changing the Vite config; code-based suits a small app. This adds to the justification in the entry above.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-17 — Footer in the base layout

- **Did:** No code changed in this entry. Recorded the student's decision to have a footer. Router state reported by the student and checked in `src/router/routeTree.tsx` and `src/App.tsx`: `createRootRoute` with `component: Outlet` and `notFoundComponent: NotFoundPage`; `RouterProvider` rendered inside `App`. The layout with header and footer is planned for later.
- **Options considered:** None presented by the coach; the student chose on her own initiative.
- **Decision & justification:** The base layout includes a footer. Justification (student's words, translated): the footer is important for the app to have; this is the student's personal opinion.
- **Concepts explained:** None this step.
- **TODO:** Decide what the footer contains and where the layout component goes (replacing `component: Outlet` on the root route). The header's nav items render `<a>` without `href`, so the nav link mechanism (deferred in the page templates entry) is now due.

## 2026-12-17 — Navigation links

- **Did:** No code changed. Recorded the decision for navigation links.
- **Options considered:** Plain `<a href>` vs the link component from TanStack Router. Criteria: full page reload vs in-app navigation, active-link state, typed params and search params, behavior on direct visits and reloads. Reading: `router.md` → Navigation and Outlet; TanStack Router documentation on links.
- **Decision & justification:** TanStack Router link component. Since the project uses TanStack Router, it is worth trying it and learning it; it is more interesting.
- **Concepts explained:** None this step.
- **TODO:** Use the link component in `Nav`; check the active state of links and direct visits to nested URLs.

## 2026-12-17 — Footer content

- **Did:** No code changed. Recorded the footer content.
- **Options considered:** None presented by the coach; the student chose on her own initiative.
- **Decision & justification:** The footer shows the date, a link to the student's GitHub, and a link to RS School. Justification (student's words, translated): the footer is a classic element, and this is usually what gets added to it.
- **Concepts explained:** None this step.
- **TODO:** Decide where the footer is placed in the base layout, and whether the date is the current date or a fixed one.

## 2026-12-17 — App router injection

- **Did:** No application code changed in this entry. Recorded the change: `App` accepts an optional `router` prop (default: the app router); `createAppRouter(history?)` is the router factory; tests create a router with memory history and pass it to `App`.
- **Options considered:** None presented by the coach; the student chose on her own initiative.
- **Decision & justification:** Inject the router into `App` through a prop, and create routers with a factory. Justification (student's words, translated): `App` does not decide which router to use, this is dependency injection; without it the first test passed and the others failed.
- **Concepts explained:** Dependency injection; memory history for tests.
- **TODO:** None this step.

## 2026-12-17 — Layout and root redirect

- **Did:** No code changed in this entry. Recorded the state of the layout and the root redirect: `Layout` is the root route component with `Header`, `Outlet` and `Footer`; styles and CSS variables are connected; `/` redirects to `/catalog` in the router.
- **Options considered:** None; the root redirect mechanism was decided earlier (see the "Root redirect mechanism" entry).
- **Decision & justification:** No new decision in this step.
- **Concepts explained:** None this step.
- **TODO:** Footer content does not match the "Footer content" entry (links and date are missing). Missing `page` redirect to `/catalog?page=1` is not implemented yet.

## 2026-12-17 — Using variable.css for colors and spacing

- **Did:** No code changed in this entry. Recorded how `variable.css` is used. Test run reported by the student: `pnpm test` passed (31 tests).
- **Options considered:** None presented by the coach in this step; the student chose on her own initiative. The question was open in the "Styling approach" entry (what happens to `variable.css`).
- **Decision & justification:** Keep `variable.css` as the source of global CSS variables for colors and paddings, used with `var()` in Emotion styles. Media breakpoints stay in constants. Justification (student's words, translated): CSS variables are convenient, unified and lightweight because they are native CSS; breakpoints are in constants because variables cannot be used in media queries.
- **Concepts explained:** None this step (CSS custom properties in media queries were explained in the "Styling responsibilities" entry).
- **TODO:** Footer completion and the `/catalog?page=1` redirect for a missing `page` are postponed by the student (implementation work, not a decision); see the "Footer content" and "Layout and root redirect" entries.

## 2026-12-18 — Optional title prop for Icon

- **Did:** No code changed in this entry. Recorded the decision to add a `title` prop to `Icon` for accessibility.
- **Options considered:** Pass a title only when the icon needs an accessible name; leave it out when the icon is decorative. Criteria: whether the icon stands alone (no text next to it) and whether it should be announced to assistive technology. Reading: Testing Library `ByTitle`; MDN on SVG accessibility (`role="img"`).
- **Decision & justification:** Add an explicit `title` prop to `Icon`, and decide in the code whether to pass it. Title is needed for icons that stand alone; for icons next to text it is not required and can get in the way. Justification (student's words, translated): for accessibility, the `title` prop should be added explicitly, and whether it is needed is decided in the code for each icon.
- **Concepts explained:** None this step.
- **TODO:** Decide how the title is rendered (a `<title>` element inside the SVG, or `aria-label` on the wrapper) and what the icon exposes when no title is passed (for example `aria-hidden="true"`). Not decided yet.

## 2026-12-18 — Accessible name for Icon via aria-label

- **Did:** Icon exposes its name through `aria-label` on the SVG (`role="img"`). The `title` prop is removed. This supersedes the 2026-12-18 "Optional title prop for Icon" entry.
- **Options considered:** (1) `title` on the wrapper `S.Icon`; (2) `title` on the SVG through the svgr component; (3) `aria-label` only on the SVG. Criteria: the name is visible in the accessibility tree (DevTools), the types pass without `any`, `@ts-ignore` or casts, and the API stays consistent. Reading: MDN on `role="img"` and accessible name computation; vite-plugin-svgr README (`title` prop); Emotion docs on the `as` prop; Testing Library `ByRole` and `ByTitle`.
- **Decision & justification:** aria-label only. Justification (student's words, translated): for an icon, `aria-label` is enough, so I will remove `title`.
- **Concepts explained:** `role="img"` needs its own accessible name. A `title` attribute on a wrapper does not name the child SVG. TypeScript checks `title` against the base type of a styled component and does not account for the component passed in `as`.
- **TODO:** Decide what an icon exposes when no `ariaLabel` is passed (for example `aria-hidden="true"`). Decide how icons placed next to text are handled. Confirm that no `title` remains in `types.ts` and `Icon.tsx`.

## 2026-12-18 — Moving aria-label from the SVG to the wrapper

- **Did:** `role="img"` and `aria-label` moved from the SVG to the wrapper `S.Icon`. They are set only when `ariaLabel` is passed. The SVG gets `aria-hidden="true"` and `focusable="false"`. The `prefer-tag-over-role` lint error is gone.
- **Options considered:** (1) replace `role` with a semantic tag; (2) remove `role` and keep `aria-label` on the SVG; (3) disable the rule for one line with `oxlint-disable-next-line`; (4) disable the rule in the config. Criteria: the accessible name in the accessibility tree (DevTools), compatibility with the svgr component, and whether the rule is part of the project policy. Reading: Oxlint docs for `jsx-a11y/prefer-tag-over-role` and disable comments; MDN on the `img` role; HTML-AAM on the `svg` element.
- **Decision & justification:** Move `aria-label` to the wrapper. Justification (student's words, translated): the reason is the lint configuration.
- **Concepts explained:** `aria-label` on an element without a role (a generic `span`) is not used as its accessible name. Giving the wrapper `role="img"` makes the label the name, and the child SVG is hidden from assistive technology.
- **TODO:** Verify in DevTools that the wrapper has the name from `aria-label` and the SVG is hidden. Record the decision for the no-label case (no role, SVG `aria-hidden`) once the student confirms it and gives a reason. This supersedes part of the "Accessible name for Icon via aria-label" entry.

## 2026-12-18 — Icons without an accessible name

- **Did:** No `role` and no `aria-label` on icons placed inside a button or next to text. The SVG keeps `aria-hidden="true"` and `focusable="false"`. Confirmed in DevTools: the logo wrapper has `role="img"` and `aria-label="logo"`, and the SVG inside is hidden.
- **Options considered:** Give the icon its own name always, or only when it stands alone. Criteria: whether the text next to the icon already names it, and whether the linter accepts the markup. Reading: MDN on accessible name computation.
- **Decision & justification:** No `aria-label` and no role for icons inside a button or next to text. Justification (student's words, translated): the label is not needed next to text, and the linter config does not accept it otherwise, so it stays this way.
- **Concepts explained:** None this step.
- **TODO:** Decide what happens when an icon is the only content of a control (a button without text). It needs a name, so this case is still open.

## 2026-12-18 — Active navigation link via TanStack Link

- **Did:** Nav items use TanStack Router `Link`, styled with `styled(Link)` and `&.active`.
- **Options considered:** Covered by the "Navigation links" entry (TanStack `Link` vs a plain anchor).
- **Decision & justification:** Use the built-in `active` class of `Link` to style the current page, and navigate on click. Justification (student's words, translated): `Link` has a built-in `active` class, which allows styling the active link and navigating on click to the right page.
- **Concepts explained:** `Link` adds the `active` class when its route matches the current URL.
- **TODO:** Check in the browser that the class changes after navigation between `/catalog` and `/about`.

## 2026-12-18 — Data loading and error handling placement

- **Did:** No code changed. Recorded the open decision point from PLAN section 6.
- **Options considered:** Load data in a route `loader` (TanStack Router data loading) or inside the component with hooks and state. Criteria: where loading and error states are shown, how URL params feed the request, how the network is mocked in unit tests (`vi.mock`) and E2E tests (`page.route`), and the fit for the app's size. Reading: `docs/router.md` → Getting Started and the data-router links; TanStack Router guide "Data Loading".
- **Decision & justification:** Deferred by student — will decide when reaching section 6 (data loading code).
- **Concepts explained:** None this step.
- **TODO:** Revisit before writing code that loads items or shows loading and error states. Also reconcile the TODO in the "Router choice" entry, which says data vs declarative mode is not needed now.

## 2026-12-18 — API service returns success or error

- **Did:** Created the `api` folder with a request service (`src/api/index.ts`, empty so far). The service catches request errors and returns success or error.
- **Options considered:** Throw errors and handle them in the caller, or return a success or error result. Criteria: showing the error to the user, narrowing types without `any`, and testing with `vi.mock`. Reading: MDN, "Checking that the fetch was successful"; TypeScript Handbook, "Discriminated unions".
- **Decision & justification:** Return success or error from the service. Justification (student's words, translated): on error I can show a toast or message to the user, which is better than an error only in the console.
- **Concepts explained:** None this step.
- **TODO:** Where loading is called (route loader or component) stays Deferred by student, see "Data loading and error handling placement". The service must check `response.ok`, because `fetch` rejects only on network failure.

## 2026-12-18 — API response type with status

- **Did:** Added `ApiResponseType<T>` in `src/types/api.ts`: a union where `status: "success"` carries `data: T` and `status: "error"` carries `error: string`.
- **Options considered:** Not presented by the coach at this step; the student chose the shape herself.
- **Decision & justification:** A union on `status`. Justification (student's words, translated): this type is easy to check by its status.
- **Concepts explained:** Discriminated union narrowing on `status` (TypeScript Handbook, "Discriminated unions").
- **TODO:** The service must return this type on every path.

## 2026-12-18 — Empty result is a success

- **Did:** No code changed. Recorded how an empty list is treated.
- **Options considered:** Not presented by the coach at this step; the student reasoned about it herself.
- **Decision & justification:** An empty array is a success, and the component shows a dedicated message for an empty list. Justification (student's words, translated): an empty array is also a result, not an error.
- **Concepts explained:** None this step.
- **TODO:** The empty-list message and its wording are designed in the component.

## 2026-12-18 — Runtime validation with type guards

- **Did:** No code changed. Recorded how API responses are checked at runtime.
- **Options considered:** Not presented by the coach at this step; the student chose the approach herself.
- **Decision & justification:** Type guards that check every field of the response. Justification (student's words, translated): maximum protection against errors, and `any` is forbidden in the assignment.
- **Concepts explained:** None this step.
- **TODO:** Write the guards in `src/api/` and cover them with unit tests.

## 2026-12-18 — Calling the service from the router loader

- **Did:** No code changed. Recorded where the API call lives. This supersedes "Data loading and error handling placement" (Deferred by student).
- **Options considered:** Route `loader` (TanStack Router data loading) or a call inside the component with hooks and state. Criteria: where loading and error states are shown, how URL params feed the request, how the network is mocked in unit tests (`vi.mock`) and E2E tests (`page.route`), and the fit for the app's size. Reading: `docs/router.md` → Getting Started and the data-router links; TanStack Router guide "Data Loading". Pros and cons the student named: loader — data is tied to the URL, and the router waits for it before rendering; cons — harder to see how errors are handled inside the page.
- **Decision & justification:** Route `loader`. Justification (student's words, translated): the data is tied to the URL, and the router waits for it before rendering.
- **Concepts explained:** None this step.
- **TODO:** Decide how a loader error reaches the page (route error component or `status` in the component). Reconcile the TODO in "Router choice" about data vs declarative mode.

## 2026-12-18 — HTTP requests with fetch

- **Did:** No code changed. Kept `fetch` in `getData` ([service.ts](/d:/development/study/React_RS_2026/src/api/service.ts)).
- **Options considered:** Native `fetch`; a `fetch` wrapper (ofetch, ky); an HTTP client library (axios); TanStack Query. Criteria: what the request layer must do (only send a URL and parse the response, or also cache, retry, and track loading), whether extra dependencies are allowed by `docs/TASK.md`, and how requests are mocked in tests. Reading: MDN, "Using the Fetch API"; TanStack Router guide, "Data Loading".
- **Decision & justification:** Native `fetch`. Justification (student's words, translated): the app is small, the DTO is already written, and only testing is left.
- **Concepts explained:** `fetch` is the browser's built-in HTTP API. The router does not send requests itself: the loader calls a function, and that function uses `fetch`.
- **TODO:** Test `getData` and the DTO guards with `vi.mock` (PLAN section 6). Keep the `response.ok` check.

## 2026-12-18 — Mocking the API module in App unit tests

- **Did:** No app code changed by the AI. [App.test.tsx](/d:/development/study/React_RS_2026/src/App.test.tsx) mocks the `~api` module with `vi.mock`, so the router loader does not send a real request.
- **Options considered:** Not presented before the choice; this is a gap on the AI side. The level of the earlier `vi.mock` decision ("Unit test network mocking") was not recorded. Options to compare: mock the `~api` module (`vi.mock`) or the global `fetch` (`vi.stubGlobal`). Criteria: whether the service code runs in the test, and how much of the stub is needed. Reading: `docs/README.md` → Vitest link.
- **Decision & justification:** Mock the `~api` module. Justification (student's words, translated): without the mock a real request would go out, and we don't need that.
- **Concepts explained:** `vi.mock` replaces a module for the whole test file; the mock is hoisted above the imports.
- **TODO:** Decide what the App test should assert about `page` and `search` in the request. Remove or convert the temporary catalog check. Add other `~api` exports to the mock when a test needs them. Run `pnpm test` and `pnpm lint` to confirm the mock works (not yet run in this session).

## 2026-12-18 — Scope of the App unit test

- **Did:** No app code changed by the AI. Proposed scope for [App.test.tsx](/d:/development/study/React_RS_2026/src/App.test.tsx): routing and rendering only.
- **Options considered:** Test only routing and rendering, with the service covered by separate tests; or also check how the service builds the request and parses the response inside the App test. Criteria: separation of responsibilities, what breaks when a test fails, and how much setup the test needs. Reading: `docs/README.md` → Vitest and RTL links.
- **Decision & justification:** Routing and rendering only; the service has its own tests. Justification (student's words, translated): separation of responsibilities.
- **Concepts explained:** None this step.
- **TODO:** Write service unit tests for request building, response parsing, and the DTO guards.

## 2026-12-18 — Fetch stub details for tests

- **Did:** No code changed.
- **Options considered:** Setup cost of the fetch stub, and whether the E2E layer (`page.route`) covers the same ground. Reading: `docs/README.md` → Vitest and Playwright links.
- **Decision & justification:** Deferred by student — revisit at the E2E stage.
- **Concepts explained:** None this step.
- **TODO:** Revisit when writing E2E specs.

## 2026-12-18 — Loading state via pendingComponent

- **Did:** No AI code changed. Student added a `Loader` component in [Loader.tsx](/d:/development/study/React_RS_2026/src/components/ui/Loader/Loader.tsx) and a `ComponentLoader` in the layout, renamed the layout wrapper to `ComponentLoaderWrap`, and set `pendingComponent: ComponentLoader` with `pendingMs: 500` on the catalog route in [routeTree.tsx](/d:/development/study/React_RS_2026/src/router/routeTree.tsx).
- **Options considered:** `pendingComponent` on the route (the router shows it while the loader runs); a pending check inside a component with `useRouterState`. Criteria: where the loading UI lives, whether it covers page and search changes, the delay before it appears, and testability. Reading: `docs/router.md` → Getting Started; TanStack Router guide "Data Loading" (`pendingComponent`, `useRouterState`).
- **Decision & justification:** `pendingComponent`. Justification (student's words, translated): less code, and the code is cleaner. The delay `pendingMs: 500` was chosen; justification still owed.
- **Concepts explained:** The loader runs before the page renders, so the page component never sees the loading state; the router shows the pending component instead.
- **TODO:** Ask the student why 500 ms (justification owed). Test the loading state.

## 2026-12-18 — Delay before the pending component

- **Did:** No AI code changed. Student set `pendingMs: 500` on the catalog route in [routeTree.tsx](/d:/development/study/React_RS_2026/src/router/routeTree.tsx).
- **Options considered:** Not presented as separate options; the delay was part of the "Loading state via pendingComponent" decision.
- **Decision & justification:** `pendingMs: 500`. Justification (student's words, translated): so the loader does not flicker.
- **Concepts explained:** `pendingMs` sets how long the router waits before showing the pending component. `pendingMinMs` sets how long it stays visible once shown.
- **TODO:** None.

## 2026-12-18 — Minimum display time for the pending component

- **Did:** No AI code changed. Student set `pendingMinMs: 500` on the catalog route in [routeTree.tsx](/d:/development/study/React_RS_2026/src/router/routeTree.tsx), next to `pendingMs: 500`.
- **Options considered:** Not presented as separate options; `pendingMinMs` was raised as a follow-up to the delay decision.
- **Decision & justification:** `pendingMinMs: 500`. Justification (student's words, translated): so the component does not flicker and annoy users.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-19 — Deploying to Netlify with the global CLI

- **Did:** No AI code changed. Student added `public/_redirects` (`/* /index.html 200`) for the SPA fallback. `.netlify` is ignored in `.gitignore`. Deploy commands: `pnpm build`, then `netlify deploy --dir=dist` (draft preview), then `netlify deploy --prod` (production). Live site: https://maryanzy-rs-react-t-2.netlify.app
- **Options considered:** Not presented as separate options before the choice; this is a gap on the AI side. Options to compare: Netlify CLI as a project dev dependency or installed globally; manual CLI deploy or Git-based deploy on push. Criteria: project size and dependencies, and how many projects are deployed. Reading: Netlify docs on CLI deploys and SPA redirects.
- **Decision & justification:** Netlify CLI installed globally, deploy manually with `netlify deploy`. Justification (student's words, translated): do not overload the project, and several projects are deployed, so global commands are convenient.
- **Concepts explained:** `netlify deploy` without `--prod` creates a draft URL; `--prod` publishes to the main URL. `_redirects` makes nested URLs and reloads work.
- **TODO:** Add the live link to the PR description (TASK requirement). Check on the live site: reload `/catalog`, open `/about`, and an unknown URL shows the 404 page.

## 2026-12-19 — Key for character cards

- **Did:** No code changed yet. Recorded the key decision for the card list.
- **Options considered:** Array index vs character `id` as the `key` of list items. Criteria: whether React keeps the right element when the list changes (pagination, search); whether the key is stable. Reading: react.dev → Rendering Lists → Keeping list items in order with key.
- **Decision & justification:** `id` of the character as the key. Justification (student's words, translated): the `id` already exists in the data.
- **Concepts explained:** A key must be stable and unique among siblings; an index changes meaning when the list changes.
- **TODO:** Use `key={id}` when the card list is written in the pagination step.

## 2026-12-19 — Image state when src changes

- **Did:** No code changed. Recorded the decision to leave `Image` as it is for now.
- **Options considered:** Reset state inside `Image` when `src` changes; key at the call site; leave as is. Criteria: whether a single `Image` instance ever gets a new `src`. Reading: react.dev → Preserving and Resetting State.
- **Decision & justification:** Deferred by student — revisit if an `Image` instance gets a new `src`, for example when it is reused for another character.
- **Concepts explained:** A `key` on a child element resets only that element and its children; state in the parent component is kept.
- **TODO:** Remove or keep `key={src}` on `ImageWrap`; it does not reset `Image` state, so it has no effect on the state issue.

## 2026-12-19 — Pagination implementation order

- **Did:** No code changed. Recorded the order of the pagination work.
- **Options considered:** Write markup first, then data requests, then URL sync; or write URL sync and requests first, then markup. Criteria: how early errors become visible at each step. Reading: TASK.md → Feature 3 (pagination).
- **Decision & justification:** Markup first, then requests, then URL sync. Justification (student's words, translated): errors show up right away at each step.
- **Concepts explained:** None this step.

## 2026-12-20 — Pagination window of 7 slots

- **Did:** No code changed. Recorded the pagination display rule.
- **Options considered:** Not presented before the choice; this is a gap on the AI side. Criteria to compare: number of visible slots and how the current page is shown. Reading: TASK.md → Feature 3 (pagination).
- **Decision & justification:** Always 7 slots, ellipses included: `1 2 3 4 5 … last` for the first pages, `1 … p-1 p p+1 … last` in the middle, `1 … last-4 - last` near the end. Previous and next arrows are disabled on the first and last page. Justification (student's words, translated): as planned, 7 slots.
- **Concepts explained:** None this step.
- **TODO:** Pages fewer than 7 are not decided yet. The logic works for many pages and is still being refined.
- **TODO:** Check the pagination markup in the browser before adding requests; then add requests; then sync the page with the URL.

## 2026-12-20 — Handling 429 from the API

- **Did:** No code change. `getData` in service.ts keeps its current flow; a 429 response is shown as "Network error".
- **Options considered:** Keep as is; proxy (Netlify `_redirects` plus `server.proxy` in Vite); reduce requests (delay, cache). Criteria: time left, what the user sees on a 429, changes to config. Reading: Netlify redirects and proxy, Vite `server.proxy`, MDN CORS.
- **Decision & justification:** Keep as is. Justification (student's words, translated): not enough time.
- **Concepts explained:** Without a CORS header, the browser hides a 429 from JavaScript, so `fetch` rejects and the `catch` returns "Network error".
- **TODO:** A 429 shows "Network error" instead of a rate-limit message. The HTML body of a 429 also skips the 429 branch. Revisit if a proxy is chosen later.
- **TODO:** Delay strategy is still open (student's decision): restore `pendingComponent` with `pendingMs`, or a timer inside `CatalogPage`.

## 2026-12-20 — Console test of the API rate limit

- **Did:** No code change. Ran 25 sequential `fetch` calls to the character endpoint from the browser console. Requests 1–24 returned 200 at about 60 ms intervals; request 25 was blocked (`fetch` rejected).
- **Options considered:** None; observation only.
- **Decision & justification:** None made. The result is recorded as input for the 429 decision.
- **Concepts explained:** A blocked response without a CORS header is hidden from JavaScript, so `fetch` rejects and the code reports a network error.
- **TODO:** Find the limit window: wait, then retry one request; check `Retry-After` on the blocked response in the Network tab.

## 2026-12-20 — Cancelling previous requests

- **Did:** `getData` accepts an optional `AbortSignal` and passes it to `fetch`. An aborted request returns `ABORT_ERROR`, separate from `NETWORK_ERROR`. Quick page changes no longer leave earlier requests running, and the 429 problem disappeared in browser tests.
- **Options considered:** Not presented before the choice; this is a gap on the AI side. Criteria to compare: what happens to earlier requests on a fast page change, and how many requests reach the API. Reading: MDN AbortController and `fetch` signal.
- **Decision & justification:** Cancel the previous request. Justification (student's words, translated): I thought the task required it, so I added it; it turned out to be very useful.
- **Concepts explained:** `AbortController` cancels an in-flight `fetch`; the cancelled request rejects with an `AbortError`, which is not a network failure.
- **TODO:** Check that the UI does not show `ABORT_ERROR` as an error when a request is cancelled.
- **TODO:** Task check: TASK.md does not mention abort or cancellation, so this is not a requirement. Keep it as a decision and note it in the PR.

## 2026-12-20 — Delay before loader

- **Did:** No code change. The delay is not added now because the abort works without it.
- **Options considered:** Restore `pendingComponent` with `pendingMs`, so the router owns the timing; or a timer inside `CatalogPage`. Criteria: where the timing logic lives and how easy it is to test. Reading: TanStack Router docs on `pendingComponent` and `pendingMs`.
- **Decision & justification:** Deferred by student. Revisit if 429 errors appear again.
- **Concepts explained:** None this step.
- **TODO:** The earlier entry "Delay before the pending component" refers to a `pendingComponent` that was removed; it is outdated until this is decided.

## 2026-12-20 — Showing errors in the interface

- **Did:** No code change in this step. Errors are now shown in the interface, not in the console.
- **Options considered:** Not presented before the choice; this is a gap on the AI side. Criteria to compare: what the user sees and what reviewers check. Reading: TASK.md, the penalties section.
- **Decision & justification:** Show errors in the interface, not in the console. Justification (student's words, translated): one point was deducted for console output with the reason "the console contains an error record"; she did not want to dispute it. She knows this may not be the right approach, but it is her decision.
- **Concepts explained:** None this step.
- **TODO:** Decide whether an aborted request (`ABORT_ERROR`) is shown in the interface or ignored.

## 2026-12-20 — Removing pendingComponent

- **Did:** Removed `pendingComponent` from the Catalog route. The loader state is read with `useRouterState` (`isLoading`) inside the component, and the loader is shown only in the image section.
- **Options considered:** Restore `pendingComponent`, so the router shows one loader for the whole route; or keep `isLoading` in the component, so the loader appears only in the section with images. Criteria: which part of the page the loader covers, and whether the pagination stays usable during loading. Reading: TanStack Router docs on `pendingComponent` and `useRouterState`.
- **Decision & justification:** Keep `isLoading` in the component and remove `pendingComponent`. Justification (student's words, translated): the loader should spin only over the images section.
- **Concepts explained:** None this step.
- **TODO:** This supersedes the entries "Loading state via pendingComponent", "Delay before the pending component" and "Minimum display time for the pending component", which describe the removed option. Those entries stay as history.
- **TODO:** Delay decision is deferred (see "Delay before loader").

## 2026-12-20 — Showing aborted requests in the interface

- **Did:** No code change. The decision on `ABORT_ERROR` is postponed.
- **Options considered:** Show `ABORT_ERROR` to the user; or ignore it, so the interface does not treat a cancelled request as an error. Criteria: whether the user sees a cancelled request as a failure when they changed the page themselves. Reading: MDN, `AbortError` with `fetch` and `signal`.
- **Decision & justification:** Deferred by student. Revisit before the PR.
- **Concepts explained:** None this step.
- **TODO:** Revisit before the PR.

## 2026-12-20 — Pagination and loading fixes

- **Did:** Removed `pendingComponent` from the Catalog route (see "Removing pendingComponent"). Removed the early `return null` in Pagination when there are no pages, so the arrows stay visible. Moved `disabled` from the wrapper to each pagination button, so the buttons block clicks during loading. Added the loader's `abortController` signal to the Catalog loader, so quick page changes cancel the previous request.
- **Options considered:** None new; this step implements the decisions in "Removing pendingComponent" and "Cancelling previous requests".
- **Decision & justification:** None new in this step.
- **Concepts explained:** `disabled` on a `div` does nothing; it must be set on the button element.
- **TODO:** During loading, `totalPages` is 0, so the page numbers are replaced by a single "…". Decide what to show during loading.
- **TODO:** `pendingMs: 300` is still set on the Catalog route in `routeTree.tsx`. Without `pendingComponent` it has no effect. Remove it or keep it, depending on the delay decision (Deferred).
- **TODO:** `utils.ts` does not follow the 7-slot rule yet, and the case with fewer than 7 pages is not decided.

## 2026-12-20 — Keeping the page in the detail URL

- **Did:** No code change in this step. The detail URL keeps the list page as a query parameter: `/catalog/:id?page=n`.
- **Options considered:** Keep `page` in the detail URL, so the list position survives opening and closing a character; or drop it, so the URL has only the character id. Criteria: TASK.md Feature 4 ("The URL reflects page + selected item") and the FAQ ("Does the page param always need to be in the URL?"). Reading: TASK.md, Feature 4 and FAQ.
- **Decision & justification:** Keep `page` in the detail URL: `/catalog/8?page=n`, with the id in the path and the page as a parameter. Justification (student's words, translated): the task requires it, the variant is correct, and there is one day left before the deadline.
- **Concepts explained:** None this step.
- **TODO:** Implement the `Link` in `Card.tsx` so that it keeps `page` from the current URL. The type error in `search` is still open (see "URL schema" for the rest of the schema).

## 2026-12-20 — Search param name

- **Did:** Chose `search` as the query param name for the search. The code currently uses `name` in `validateCatalogSearch`, so the rename happens with the search Input step. This entry supersedes the `search` naming in the 2026-12-15 URL schema, which stays as it is.
- **Options considered:** `search` (matches the example in TASK.md Feature 5 and the earlier schema) vs `name` (matches the filtered field, clearer in code). Criteria: wording of the task spec, consistency between code and log.
- **Decision & justification:** `search`. Because the task has this example.
- **Concepts explained:** Query param names are part of the URL contract, separate from the internal field name.
- **TODO:** Rename `name` to `search` in `validateCatalogSearch` and in the search Input when adding it (Feature 5).

## 2026-12-20 — Styling the loader in the detail panel

- **Did:** No code change yet. The loader in the detail panel gets a styled wrapper; `Loader` itself stays unchanged.
- **Options considered:** A styled wrapper around `Loader` (no change to the shared component) vs a `className` prop on `Loader` with `styled(Loader)`. Criteria: whether anything else needs to pass styles into `Loader`, and the risk of changing a shared component. Reading: Emotion docs on `styled` composition.
- **Decision & justification:** Wrapper now; add a `className` prop only if needed. Nothing passes props into `Loader` yet, so `styled(Loader)` is not needed now.
- **Concepts explained:** `styled(Component)` passes `className` to the component, and the component must apply it to its root element.
- **TODO:** Style the wrapper in `DetailPanel` (see the todo "Styling the loader wrapper in the detail panel").

## 2026-12-21 — Restoring loaderDeps on the catalog route

- **Did:** Restored the `loaderDeps` line on the catalog route, deleted by accident. Without it the loader did not rerun for a new page, so the cards and images stayed from the first page.
- **Options considered:** None; this is a fix for an accidental deletion.
- **Decision & justification:** None new in this step.
- **Concepts explained:** `loaderDeps` lists the search values the loader depends on; a change in them reruns the loader.
- **TODO:** When renaming `name` to `search`, update `loaderDeps` too (it is `name: search.name` now).
- **TODO:** "Image state when src changes" stays Deferred; this bug was not caused by it.

## 2026-12-21 — Resetting the search draft when the URL changes

- **Did:** Moved the search draft state into `SearchBar` (`useState(initialValue)`). The component is remounted via `key={search}` when the `search` URL parameter changes, so the input shows the value from the address bar after back and forward.
- **Options considered:** Reset via `key`; sync with `useEffect`; adjust state during render; no draft (input always shows the URL value); update the URL on every keystroke; leave as is and record the limitation. Criteria: source of truth (URL vs component), number of requests and history entries, testability, readability of the code. Reading: `docs/router.md` (Hooks); React docs on resetting state with a key.
- **Decision & justification:** Reset via `key` — it is faster and more convenient. The state moved into `SearchBar` because `Catalog` is already close to 50 lines and the linter complains about it.
- **Concepts explained:** Changing a component's `key` makes React recreate it, so its initial state is taken again from props.
- **TODO:** Check in the browser: type "rick", submit, type "morty" without submitting, press back. The input should show the value from the previous URL.

## 2026-12-21 — Note: search draft checked in the browser

- **Did:** No code change. The student checked the search draft reset (back and forward) in the browser; it works.
- **Options considered:** None.
- **Decision & justification:** None new in this step.
- **Concepts explained:** None.
- **TODO:** Add unit tests for search, and cover it in E2E (see "Testing strategy", still open).

## 2026-12-21 — 404 page link target and layout

- **Did:** Replaced the `Button` inside `Link` with a single `Link` to `/` containing an `Icon` and the text "Go to Catalog", styled as a block in `LinkToCatalog`. Removed the nested interactive element and the misleading "Go back" label. The page has a minimal layout: status code, message, link.
- **Options considered:** Target `/` (goes through the root redirect to the catalog) vs `/catalog` (direct). Feature 7 requires "a link back to the app" without naming a URL. Criteria: what "the app" means for the user, whether an extra redirect is needed, and whether the link works the same on localhost and Netlify. Reading: `docs/TASK.md` Feature 7; TanStack Router docs for `Link`.
- **Decision & justification:** Target `/`; "Так меньше писать" (shorter to write).
- **Concepts explained:** A link must not contain another interactive element; the link's text is its accessible name.
- **TODO:** Check that the arrow icon points in the direction of the link. Check whether the header and footer should appear on the 404 page: `notFoundComponent` is on the root route, which is currently only an `Outlet`.

## 2026-12-21 — Header and footer on the 404 page

- **Did:** No code change yet. The header and footer should also appear on the 404 page.
- **Options considered:** Show the header and footer on 404 or not. Criteria: what is convenient for a user who reached an unknown address. The next question is how to attach `Layout`: right now `notFoundComponent` is on the root route, and `Layout` is attached only to the catalog and About routes. Options: move `Layout` into the root route component; or keep it on the child routes and wrap the 404 page separately. Criteria: duplication, and what the user sees on an unknown address. Reading: the Not Found section of the TanStack Router docs and layout routes.
- **Decision & justification:** Header and footer are needed; it is convenient for the user.
- **Concepts explained:** None.
- **TODO:** Choose how to attach `Layout` to the 404 page, then check in the browser that the header and footer are visible.

## 2026-12-21 — About page

- **Did:** Added the About page with the author's name, location, contacts (email, Discord, GitHub), a link to the RS School React course (opens in a new tab, with `rel` added), the author's photo, and two text blocks. The image `alt` now uses the author's name.
- **Options considered:** None presented in this step. Criteria for the link: what the browser does with `target="_blank"` without `rel`. Reading: the MDN page on `rel="noopener"`.
- **Decision & justification:** Declined by student — chose to add `rel` and set the author's name as `alt`; justification still owed.
- **Concepts explained:** None.
- **TODO:** Check that About is reachable from the navigation and that the link opens the course page.

## 2026-12-21 — Testing strategy

- **Did:** No code change. Writing the tests is not started.
- **Options considered:** Unit/RTL tests (route rendering, pagination logic, search validation, detail view with a mocked network) vs E2E tests (paginate, open and close a detail, search, 404). Criteria: what is easier to check without a browser, what depends on real routing and URL, and the time left. Reading: `docs/README.md` (Vitest/RTL and Playwright sections).
- **Decision & justification:** Deferred by student — will decide while writing the tests.
- **Concepts explained:** None.
- **TODO:** Revisit before writing the first test; record the chosen split and a one-line justification.

## 2026-12-21 — Note: Layout on the 404 page and loader in the detail panel

- **Did:** No code change. The student moved `Layout` into the root route as its `component`, so the header and footer show on the 404 page too. This closes the TODO from "Header and footer on the 404 page". The loader in `CharacterDetailPanel` (`{isLoading && <Loader />}`) is already in place, so the loader requirement of Feature 4 is met.
- **Options considered:** None; the approach was chosen in the code.
- **Decision & justification:** None new in this step.
- **Concepts explained:** The root route's `component` renders around every child route, including the 404 page.
- **TODO:** Check the footer on the 404 page in the browser. Style the loader wrapper in `DetailPanel` (todo `detail-loader-wrapper-style`). Fix the 404 test in `App.test.tsx`, which still expects "Not Found" instead of "Page not found".

## 2026-12-21 — Image state when src changes

- **Did:** No code change recorded here. The student reports that the issue is resolved; the fix was made in an earlier step.
- **Options considered:** None in this step.
- **Decision & justification:** Resolved — the student reports it works after the earlier fix.
- **Concepts explained:** None.
- **TODO:** Add a short note with the concrete fix if it is not in the earlier entries.

## 2026-12-21 — Delay before loader

- **Did:** The student reports a 300 ms delay was added in the router. At the time of writing, no `pendingMs` or delay was found in `src/router/routeTree.tsx` or elsewhere in `src`.
- **Options considered:** Delay before the loader (Deferred earlier) vs no delay. Criteria: how the user sees the loading state and the risk of extra requests. Reading: the TanStack Router docs on loaders.
- **Decision & justification:** 300 ms, in the student's words: "добавлена 300 в роутере" (justification not given). Justification still owed.
- **Concepts explained:** None.
- **TODO:** Confirm where the 300 ms delay is in the code, and add a one-line justification.

## 2026-12-21 — Showing aborted requests in the interface

- **Did:** Aborted requests are shown in the interface, not in the console.
- **Options considered:** Show `ABORT_ERROR` in the UI vs keep it in the console (Deferred earlier). Criteria: keeping the console clean and what the user sees.
- **Decision & justification:** Show in the interface, so the console is not cluttered.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-21 — Fetch stub details

- **Did:** Changed the message text in the code.
- **Options considered:** Fetch stub details (Deferred earlier).
- **Decision & justification:** Simpler to keep the code that way.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-21 — E2E scope and structure

- **Did:** No code change yet. The student is writing the E2E specs.
- **Options considered:** Which user journeys to cover (paginate, open and close a detail, search, 404) and how to organize specs (page-object helper vs inline selectors). Criteria: user-visible behavior and maintainability. Reading: `docs/README.md` (Playwright section).
- **Decision & justification:** Deferred by student — the decision is made while writing the E2E specs; it will be recorded then.
- **Concepts explained:** None.
- **TODO:** Record the chosen scope and structure when the first spec is written.

## 2026-12-21 — Note: delay before loader on two routes

- **Did:** `pendingMs: 300` is set on `catalogRoute` and `characterRoute` in `src/router/routeTree.tsx`. The entry "Delay before loader" said the value was not found in `src`; that was a search miss, not a missing change.
- **Options considered:** None in this note.
- **Decision & justification:** 300 ms — so the loader does not annoy the user ("Для того что бы лоадер не раздражал").
- **Concepts explained:** `pendingMs` delays the pending state, so loads that finish quickly show no loader.
- **TODO:** Confirm whether `pendingMs` on `catalogRoute` is intended, and why. Not yet answered by the student.

## 2026-12-21 — Styling the loader wrapper in the detail panel

- **Did:** The student styled the wrapper around `Loader` in `DetailPanel`. This closes the todo `detail-loader-wrapper-style`.
- **Options considered:** A styled wrapper around `Loader` vs `styled(Loader)` with a `className` prop (`Loader` takes no props, so the class would be dropped). Reading: Emotion `styled` docs.
- **Decision & justification:** Declined by student — chose a wrapper around `Loader`, but gave no reason. Justification still owed.
- **Concepts explained:** None.
- **TODO:** Give the one-line justification.

## 2026-12-21 — Footer on the 404 page

- **Did:** The student checked in the browser that the header and footer show on the 404 page. This closes the TODO "Check the footer on the 404 page in the browser" from "Layout on the 404 page and loader in the detail panel".
- **Options considered:** None.
- **Decision & justification:** None new in this step.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-21 — Note: footer content changed

- **Did:** No code change in this note. The footer keeps its current content (year and author).
- **Options considered:** Earlier logged decision (2026-12-17 "Footer content": date, GitHub link, RS School link) vs the current footer (date and author only). The GitHub and RS School links are on the About page.
- **Decision & justification:** Changed by student — "достаточно того, что есть, остальное есть в About" (what is there is enough, the rest is on About). This replaces the 2026-12-17 "Footer content" decision.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-21 — Note: pendingMs on catalogRoute answered

- **Did:** No code change in this note. Closes the open TODO from "Note: delay before loader on two routes".
- **Options considered:** None in this note.
- **Decision & justification:** `pendingMs: 300` on `catalogRoute` is intended, same as on `characterRoute`. Student's justification (already recorded above): so the loader does not annoy the user.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-21 — Testing strategy: unit vs E2E

- **Did:** No code. Decision recorded before the remaining tests are written. Supersedes the Deferred entry "Testing strategy" for the criteria part.
- **Options considered:** Unit/RTL tests (logic, branches, component states, mocked API) vs E2E tests (cross-cutting TASK Feature 9 scenarios on the built app). Reading: `docs/README.md` (Vitest/RTL and Playwright sections).
- **Decision & justification:** Student's choice: unit tests check logic and branches without a browser (functions, mocked API responses, component states). E2E checks cross-cutting TASK Feature 9 scenarios on the built app.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-21 — E2E structure: page-object helper

- **Did:** No implementation yet. The student created an empty `e2e/detail.spec.ts`. Supersedes the Deferred part of "E2E scope and structure" for the structure choice.
- **Options considered:** Page-object helper vs inline selectors in each spec. Reading: `docs/README.md` (Playwright section).
- **Decision & justification:** Page-object helper. Student's words: "хочу попробовать" (wants to try it).
- **Concepts explained:** A page object wraps a page's locators and actions in one helper. Specs then read as user journeys, and selectors live in one place.
- **TODO:** Build the helper together with the student; agree on which page boundaries it covers.

## 2026-12-21 — Selected character not on the current page

- **Did:** No implementation.
- **Options considered:** Show a message in the detail panel vs other handling. Reading: TASK Features 3–4; `docs/router.md` (Hooks: `useSearchParams`, `useParams`).
- **Decision & justification:** Deferred by student — "Если успею, то решу" (will decide if time allows).
- **Concepts explained:** None this step.
- **TODO:** Revisit when the student has time to decide.

## 2026-12-21 — Note: justification for the loader wrapper

- **Did:** No code change in this note. Closes the open justification of "Styling the loader wrapper in the detail panel".
- **Options considered:** None in this note.
- **Decision & justification:** Student's justification: "Чтобы лоадер был посередине" (so the loader sits in the middle of the panel). The wrapper element is the decision recorded in that entry.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-21 — Note: justification for alt text on About

- **Did:** No code change in this note. Closes the open justification for the `alt` part of "About page".
- **Options considered:** None in this note.
- **Decision & justification:** Student's justification: "лучше больше информации" (more information is better). The `alt` on the author photo is the author's full name.
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-21 — Note: E2E structure changed to inline selectors

- **Did:** No code change in this note. Supersedes "E2E structure: page-object helper" (the student changed her choice). Specs keep their selectors inline.
- **Options considered:** Page-object helper vs inline selectors in each spec. Criteria: repeated actions across specs, readability, role-based locators. Reading: `docs/README.md` (Playwright section).
- **Decision & justification:** Declined by student — chose inline selectors but gave no reason. Justification still owed.
- **Concepts explained:** None this step.
- **TODO:** The student gives a one-line reason when she has time.

## 2026-12-21 — Note: `rel` on the About link left unanswered

- **Did:** No code change in this note. `rel="noopener noreferrer"` on the RS School link in About was suggested by the coach, not chosen on the student's own reasoning. Records the open question on "About page".
- **Options considered:** Presented earlier: what the browser does with `target="_blank"` without `rel`. Reading: MDN page on `rel="noopener"`.
- **Decision & justification:** Declined by student — the student left the `rel` question without an answer and named the coach's suggestion as the reason. Justification still owed.
- **Concepts explained:** None this step.
- **TODO:** The student decides the `rel` value and gives her own reason when she has time.

## 2026-12-22 — Note: justification for inline E2E selectors

- **Did:** No code change in this note. Closes the Declined status of "E2E structure changed to inline selectors".
- **Options considered:** Page-object helper vs inline selectors in each spec. Criteria: repeated actions across specs, readability, role-based locators. Reading: `docs/README.md` (Playwright section).
- **Decision & justification:** Inline selectors. Student's words: "меньше кода" (less code).
- **Concepts explained:** None this step.
- **TODO:** None.

## 2026-12-22 — Note: icon close button left without a label

- **Did:** No code change. The icon-only close button in DetailPanel has no accessible name. The E2E test finds the text close button instead.
- **Options considered:** Give the icon button an accessible name, or leave it. Criteria: screen readers and role-based locators vs the scope of this task. Reading: `docs/README.md` (Playwright section, role-based locators).
- **Decision & justification:** Left as is. Student's words: "тесты проходят и ок" (tests pass, it's fine).
- **Concepts explained:** An icon-only button needs an accessible name so screen readers can announce it and role-based locators can find it.
- **TODO:** Revisit if time allows.

## 2026-12-22 — Note: submission and self-assessment

- **Did:** No code change. Recorded the submission status: PR #2 from `routing_maryanhz` into `routing` is open, the CI `check` and `e2e` jobs passed on push, and the Netlify live link works (checked by the student).
- **Options considered:** None.
- **Decision & justification:** None — status record. Student's self-assessment: 100 of 100 points against the TASK criteria (Features 1–9).
- **Concepts explained:** None this step.
- **TODO:** The `rel` value on the RS School link is still Declined — justification owed. The PR is not merged yet.

## 2026-12-22 — Note: justification for `rel` on the RS School link

- **Did:** No code change in this note. Closes the open justification of "`rel` on the About link left unanswered". The RS School link in `About.tsx` has `rel="noopener noreferrer"`.
- **Options considered:** Presented earlier: what the browser does with `target="_blank"` without `rel`, and what `noopener` and `noreferrer` change. Reading: MDN pages for `rel="noopener"` and `rel="noreferrer"`.
- **Decision & justification:** `rel="noopener noreferrer"`. Student's words: "для безопасности" (for security). The student also noticed that navigating to RS School sends no reference to her site.
- **Concepts explained:** None this step.
- **TODO:** None.
