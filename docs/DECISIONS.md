# Task 2 — Decisions

Record each choice and its justification in `CHANGELOG.md`.

## Router

- [x] Choose **React Router** or **TanStack Router**.
      → **TanStack Router** (see CHANGELOG: Router choice).
- [x] Compare nested routes, route and search parameters, data loading,
      learning and bundle costs, and compatibility with future state/query choices. - [x] Use code-based routes, with `RouterProvider` rendered inside `App`.
      → Code-based routes (see CHANGELOG: Routing style). Justification: routes are TypeScript objects, nothing needs to be generated, all routes are in one place, no change to the Vite config, and `main.tsx` stays untouched.
- [x] Inject the router into `App` through a prop, with routers created by a factory.
      → See CHANGELOG: App router injection. Justification: `App` does not decide which router to use; without injection the first test passed and the others failed.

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

- [x] Service returns success or error instead of throwing.
      → See CHANGELOG: API service returns success or error. Justification: on error, a toast or message can be shown to the user, which is better than an error only in the console.
- [x] Response type is a union on `status`.
      → See CHANGELOG: API response type with status. Justification: this type is easy to check by its status.
- [x] An empty list is a success, and the component shows a dedicated message.
      → See CHANGELOG: Empty result is a success. Justification: an empty array is also a result, not an error.
- [x] Runtime checks with type guards that check every field.
      → See CHANGELOG: Runtime validation with type guards. Justification: maximum protection against errors, and `any` is forbidden in the assignment.
- [x] HTTP requests with native `fetch`.
      → See CHANGELOG: HTTP requests with fetch. Justification: the app is small, the DTO is already written, and only testing is left.
- [x] Data is loaded in the route `loader`.
      → See CHANGELOG: Calling the service from the router loader (supersedes "Data loading and error handling placement"). Justification: the data is tied to the URL, and the router waits for it before rendering.
  - Open: how a loader error reaches the page (route error component or `status` in the component).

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

## Layout and navigation

- [x] Base layout with a footer, rendered through `Outlet`.
      → See CHANGELOG: Footer in the base layout. Justification: the footer is important for the app; it is the student's personal decision.
- [x] Footer content: date, link to GitHub, link to RS School.
      → See CHANGELOG: Footer content. Justification: the footer is a classic element, and this is what is usually added to it.
- [x] Navigation links use the TanStack Router `Link` component.
      → See CHANGELOG: Navigation links. Justification: the project uses TanStack Router, and it is more interesting to try and learn it.
- [x] Active link style uses the built-in `active` class of `Link`.
      → See CHANGELOG: Active navigation link via TanStack Link. Justification: `Link` has a built-in `active` class, which allows styling the active link and navigating on click.
- [ ] Nav component folder name: `Nav`.
      → Declined by student — chose `Nav`; justification still owed.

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

## Styling

- [x] Styling approach: Emotion styled components (CSS-in-JS).
      → See CHANGELOG: Styling approach. Justification: JavaScript can be used inside styles, and props and constants can be passed into them, which simplifies the code.
- [x] Colors and paddings come from `variable.css` through `var()`; media breakpoints stay in constants.
      → See CHANGELOG: Using variable.css for colors and spacing. Justification: CSS variables are convenient, unified, and native; variables cannot be used in media queries, so breakpoints stay in constants.
- [x] Button colors are fixed per variant in `BUTTON_COLOR`.
      → See CHANGELOG: Styling responsibilities and button colors. Justification: CSS variables allow a theme change without touching TypeScript; props set a fixed color for each button; the split separates responsibilities.

## Icons

- [x] SVG icons are imported with `vite-plugin-svgr`.
      → See CHANGELOG: Using vite-plugin-svgr. Justification: working with SVG is more convenient; `stroke="currentColor"` lets the color change.
- [x] Icons are uniform: stroke-only, `fill="none"`.
      → See CHANGELOG: Icon style. Justification: the icon set should look the same, and an icon without a stroke breaks that style.
- [x] SVG attributes are checked with `DOMParser`.
      → See CHANGELOG: Checking SVG attributes with a parser. Justification: the parser is needed to check the attributes themselves.
- [x] Accessible name: `aria-label` on the wrapper with `role="img"`, the SVG is hidden. No `title` prop.
      → See CHANGELOG: Accessible name for Icon via aria-label (supersedes "Optional title prop for Icon"), and Moving aria-label from the SVG to the wrapper. Justification: for an icon, `aria-label` is enough; the wrapper is used because of the lint configuration.
- [x] Icons next to text or inside buttons get no role and no label.
      → See CHANGELOG: Icons without an accessible name. Justification: a label is not needed next to text, and the linter does not accept it otherwise.
- [ ] Open: an icon that is the only content of a control (no visible text) needs a name.
