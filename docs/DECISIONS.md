# Task 2 — Decisions

Record each choice and its justification in `CHANGELOG.md`.

## Router

- [x] Choose **React Router** or **TanStack Router**.
      → **TanStack Router** (see CHANGELOG: Router choice).
- [x] Compare nested routes, route and search parameters, data loading,
      learning and bundle costs, and compatibility with future state/query choices.

Reading: [router.md](./router.md) — Getting Started and API Reference;
[TanStack Router documentation](https://tanstack.com/router/latest).

## React Router mode

Complete this section only if React Router is chosen.

→ **Not applicable:** TanStack Router chosen.

## API

- [x] Choose **Rick & Morty API** or another key-free paginated API.
      → **Rick & Morty API** (see CHANGELOG: API).
- [ ] Check whether it supports listing, pagination, search and item details.
      → Open: check empty search and out-of-range page responses before building the list.

Reading: [TASK.md](./TASK.md) — What you'll build.

## URL schema

- [x] Decide how the URL represents the current page, search and selected item.
      → `/catalog`, `/catalog/:id`; page and search as query parameters
      (`/catalog?page=1`, `/catalog/57?page=1&search=value`) (see CHANGELOG: URL schema).
- [x] Consider shareable links, reloads, browser back/forward and UI consistency.
- [x] Check that the schema meets the task's page and detail-route requirements.

Reading: [router.md](./router.md) — Basic Routing and Hooks.

## Redirects

- [x] Decide what `/` does → redirect to `/catalog` (see CHANGELOG: Root path redirect).
- [x] Decide what happens when `page` is missing → redirect to `/catalog?page=1`
      (see CHANGELOG: Missing page parameter).
- [x] Decide where the `/` redirect lives → router (see CHANGELOG: Root redirect mechanism).

## Unit testing

- [ ] Decide which routing, pagination and detail behaviors to cover with Vitest/RTL.
      → Open: waiting for the scenario list (see CHANGELOG: Test layer split, reopened).
- [x] Decide how to mock network requests → `vi.mock` (see CHANGELOG: Unit test network mocking).
- [ ] Consider which behaviors are better checked end-to-end.
      → Open: same as above.

Reading: [README.md](./README.md) — Vitest and RTL links.

## E2E testing

- [ ] Choose the user journeys to cover, including the task's required flows.
      → Open: waiting for the scenario list.
- [ ] Choose how to organize specs: page-object helpers or inline selectors.
      → Deferred by student (revisit when the first spec is written).
- [ ] Consider readability, maintenance and user-visible behavior.

→ Network: `page.route` (see CHANGELOG: E2E network and real API).

Reading: [README.md](./README.md) — Playwright link.

## Test timing

- [x] Write tests with each phase and check coverage after each phase
      (see CHANGELOG: Test timing and coverage).

## Deployment

- [x] Choose a deployment platform → **Netlify** (see CHANGELOG: Deployment platform).
- [x] SPA fallback → `public/_redirects` (see CHANGELOG: SPA fallback on Netlify).
- [ ] Check SPA fallback, direct links and nested-route reloads on the deployed app.
      → Open: after the first deploy.

Reading: [TASK.md](./TASK.md) — Technical Requirements.

## Project setup

- [ ] Check lint, format and pre-commit hooks.
- [ ] Copy UI kit from the previous project: Typography, Button, Input, Icon, theme.
- [ ] Set up path aliases and the folder structure (as in `functional-components-maryanzg`).
- [ ] Check the API.
