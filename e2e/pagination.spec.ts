import { expect, test } from '@playwright/test';
import { mockCharactersApi } from './mock-api';
import { CatalogPage } from './pages/CatalogPage';

test.beforeEach(async ({ page }) => {
  await mockCharactersApi(page);
});

test('next page updates the URL and survives a reload', async ({ page }) => {
  const catalog = new CatalogPage(page);

  await catalog.goto();
  await catalog.goToNextPage();
  await expect(page).toHaveURL(/page=2/);

  await page.reload();
  await expect(page).toHaveURL(/page=2/);
  await expect(catalog.card(21)).toBeVisible();
});
