# Task 2 — Character Catalog Plan

## 1. Repository

- [x] Start from the `routing` branch.
- [x] Create `routing_{github-account}` from `routing`.
- [x] Check that the PR will target `routing`, not `main`.

## 2. Project setup (in this order)

- [x] Verify Vite, React and TypeScript setup.
- [x] Verify Oxlint, Oxfmt and Husky pre-commit hooks.
- [x] Verify Vitest, React Testing Library and Playwright are installed.
- [x] Check available `pnpm` scripts.
- [x] Copy the UI kit from the previous project: Typography, Button, Input, Icon, theme.
- [x] Check the guardrails: no `any`, no `ts-ignore`, plain React and CSS, function components.
- [x] Set up path aliases.
- [x] Set up the folder structure as in `functional-components-maryanzg`
      (check that the branch exists: `git fetch`, `git branch -a`).

## 3. API check

- [x] Check Rick & Morty API: list, pagination, name search, item details.
- [x] Check the response for an empty search.
- [x] Check the response for a page number that is too large.
- [x] Add types for API

## 4. Decisions

For each decision, compare the options, choose and explain why.
Record the choice and justification in `CHANGELOG.md`.

- [x] Router: TanStack Router.
- [x] API: Rick & Morty.
- [x] URL schema: `/catalog`, `/catalog/:id`, page and search as query parameters.
- [x] Redirects: `/` → `/catalog`; missing `page` → `/catalog?page=1`; `/` redirect in the router.
- [x] Unit tests: mock network with `vi.mock`.
- [x] E2E tests: mock API with `page.route`.
- [x] Test timing: write tests with each phase, check coverage after each phase.
- [x] Deployment: Netlify; SPA fallback with `public/_redirects`.
- [ ] Test layer split: which scenarios go to unit tests and which to E2E (open).
- [ ] E2E journeys: list of scenarios (open, depends on the split).
- [ ] E2E structure: page-object helpers or inline selectors (deferred).

## 5. App structure and routing

- [x] Sketch the pages, shared layout and component responsibilities.
- [x] Configure TanStack Router for an SPA.
- [x] Create a shared layout with navigation.
- [x] Render child routes through an `Outlet`.
- [x] Add routes for the catalog, details, About and unknown paths.
- [x] Add the `/` → `/catalog` redirect in the router.
- [x] Use router navigation for links and programmatic transitions. (Link element)

## 6. Data and catalog

- [x] Define TypeScript types for items and paginated API responses.
- [x] Add Api service: catch errors, check response status, validate with type guards, return `ApiResponseType<T>`.
- [x] Add type guards for the list page, a character and the API error body (input typed as `unknown`, no `any`).
- [x] Add a request for a single character by id (used in section 9).
- [x] Decide where data loading and error handling belong.
- [x] Add loader component
- [x] Add layout for left side (data list, pagination)
- [x] Load and display the item list.

- [ ] Cancel outdated requests with `AbortSignal` when the page or search changes.
- [x] Write unit tests for the service and guards with `vi.mock` in this phase.

- [ ] Show loading and error states.
- [ ] Handle an empty search result.
- [x] Provide pagination controls after the list loads.

## 7. URL-synced pagination

- [ ] Keep the current page in the URL, including `page=1` by default.
- [ ] Redirect to `/catalog?page=1` when `page` is missing.
- [ ] Load the page indicated by the URL.
- [ ] Update the URL when the user changes pages.
- [ ] Keep visible results and the URL in sync.
- [ ] Check direct links, reload and browser back/forward.

## 8. Search

- [ ] Add a search control.
- [ ] Reflect the search value in the URL.
- [ ] Filter results using the search value.
- [ ] Reset the page to 1 when the search changes.
- [ ] Check search, clearing, direct links and browser history.

## 9. Master-detail

- [ ] Open a detail route with an item parameter when an item is selected.
- [ ] Render the detail beside the list through an `Outlet`.
- [ ] Keep page and selected item reflected in the URL.
- [ ] Keep no item selected on the initial catalog visit.
- [ ] Show a loading indicator while details load.
- [ ] Handle detail loading errors.
- [ ] Add a close control.
- [ ] Check opening, closing and direct links to details.

## 10. About and 404

- [ ] Add an About page with author information.
- [ ] Add a link to the RS School React course.
- [ ] Make About reachable from navigation.
- [ ] Show a clear 404 page for unknown routes.
- [ ] Add a link back to the app from 404.
- [ ] Verify 404 on localhost.

## 11. Unit tests (Vitest and RTL)

- [x] Configure Vitest and React Testing Library.
- [ ] Mock network requests with `vi.mock`.
- [ ] Decide which scenarios are unit tests (see section 4).
- [ ] Test routing, pagination and the detail view.
- [ ] Test relevant search, loading and error behavior.
- [ ] Write tests with each phase and check coverage after each phase.
- [ ] Run coverage and check the project's thresholds.
- [ ] Check the assignment's statement-coverage penalty thresholds (80 / 70 / 50%).

## 12. Playwright E2E tests

- [ ] Place Playwright specs in `e2e/`.
- [ ] Mock the Rick & Morty API with `page.route`.
- [ ] Decide the E2E structure (page objects or inline selectors) when writing the first spec.

- [ ] Test the `/` → `/catalog` and missing-`page` redirects.
- [ ] Test pagination.
- [ ] Test search.
- [ ] Test opening and closing a detail view.
- [ ] Test an unknown route and the 404 page.

- [ ] Check user-visible behavior and relevant URL changes.
- [ ] Run tests headlessly against the built app:
      `pnpm build` followed by `pnpm preview`.

## 13. Final checks and deployment

- [ ] Run `pnpm lint`, `pnpm format`, `pnpm test` and `pnpm build`.
- [ ] Run `pnpm e2e`.
- [ ] Verify that there is no `any` or `ts-ignore`.
- [ ] Verify function components only and no component libraries.
- [ ] Verify there is no direct DOM manipulation or router-bypassing navigation.
- [x] Deploy the app to Netlify.
- [x] Check that `public/_redirects` works: nested URLs such as `/catalog/57` and unknown paths.
- [x] Check direct visits and reloads on nested deployed URLs.
- [ ] Add the live link to the PR description.
- [ ] Open the PR into `routing`.

## 14. Self-assessment

Check each item only after verifying all requirements for that feature.

- [ ] Project setup — **5 points**
- [ ] Router and nested layout — **15 points**
- [ ] List and URL-synced pagination — **20 points**
- [ ] Master-detail via `Outlet` — **15 points**
- [ ] Search reflected in the URL — **10 points**
- [ ] About page — **5 points**
- [ ] 404 page — **5 points**
- [ ] Unit tests — **10 points**
- [ ] Playwright E2E tests — **15 points**

**Maximum: 100 points before penalties.**

- [ ] Review penalties in `TASK.md`, including coverage, missing E2E,
      missing `CHANGELOG.md` and missing deployment.

my zone:
16/12 - 706,8
17/12 - 731
18/12 -764
19.20 - 820
20.20 - 854
21,20 - 897
