# Components and tests

How each component or module is tested. One section per component.
Each scenario gets one line, the test layer, and a short reason for that layer.

## Scenario table format

| Scenario | Layer (unit / E2E) | Why this layer |
| -------- | ------------------ | -------------- |

## <Component or module name>

- **Purpose:** one sentence.
- **Inputs:** props, route params, search params.
- **States:** loading / error / empty / success (the ones that apply).
- **Unit tests (Vitest + RTL):** scenario table.
- **E2E (Playwright):** journey it belongs to, or "not covered by E2E".
- **Mocks:** what is mocked and how (`vi.mock` or `page.route`).
- **Open questions:** anything unresolved.

## App (routing and layout)

- **Purpose:** Verify that the app renders and that routing maps URLs to pages.
- **Inputs:** Route paths (`/`, `/catalog`, `/about`, unknown URLs). Search params `page` and `name` are reflected in the view.
- **States:** Loading, error, empty, and success for the catalog page. Loading is the UI shown while the request is pending.
- **Unit tests (Vitest + RTL):**
  - the app renders inside the layout;
  - each page shows its heading (`role="heading"`);
  - an unknown URL shows the 404 page;
  - `/` redirects to the catalog. `[decide: unit, E2E, or both]`
- **E2E (Playwright):**
  - the built app renders in a real browser;
  - navigation between pages through links, and the URL changes accordingly;
  - `/` redirects to the catalog `[decide: unit, E2E, or both]`;
  - a direct visit or reload of a deep URL works (`/about`).
- **Mocks:**
  - History: not mocked. Unit tests use `createMemoryHistory`, E2E uses the real browser history.
  - Router: not mocked. The real route tree is used.
  - Network: `vi.mock` for the API module in unit tests, `page.route` in E2E.
- **Open questions:**
  - Check API request parameters in E2E or in a unit test with a mocked service?
  - Which pagination and search checks belong to the catalog page section?

## UI components (src/components/ui)

### Button — tests: `Button.test.tsx`

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Icon — tests: `Icon.test.tsx`

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Input — tests: `Input.test.tsx`

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Typography — tests: `Typography.test.tsx`

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Nav — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

## Layout (src/layout)

### Layout — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Header — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Footer — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

## Pages (src/pages)

### About — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Catalog — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### NotFound — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

## App and router (src)

### App — tests: `App.test.tsx`

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### Route tree (src/router) — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

## API (src/api)

### Service (service.ts) — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### DTO guards (dto.ts) — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**

### API functions (index.ts) — tests: none

- **Purpose:**
- **Inputs:**
- **States:**
- **Unit tests (Vitest + RTL):**
- **E2E (Playwright):**
- **Mocks:**
- **Open questions:**
