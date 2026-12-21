import { expect, test } from '@playwright/test';
import { mockApi } from './api.mock';

test('shows the 404 page for an unknown URL and links back to the catalog', async ({ page }) => {
  await mockApi(page);
  await page.goto('/no-such-page');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();

  await page.getByRole('link', { name: 'Go to catalog' }).click();
  await expect(page).toHaveURL(/\/catalog/u);
  await expect(page.getByRole('heading', { name: 'Catalog', exact: true })).toBeVisible();
});
