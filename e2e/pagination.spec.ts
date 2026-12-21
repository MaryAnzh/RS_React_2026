import { expect, test } from '@playwright/test';
import { mockApi } from './api.mock';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test('paginates the list and keeps the page in the URL', async ({ page }) => {
  await page.goto('/catalog?page=1');
  await expect(page.locator('#card-1')).toBeVisible();

  await page.getByRole('button', { name: 'Next page' }).click();
  await expect(page).toHaveURL(/page=2/u);
  await expect(page.locator('#card-21')).toBeVisible();
  await expect(page.locator('#card-1')).toHaveCount(0);

  await page.reload();
  await expect(page.locator('#card-21')).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.locator('#card-1')).toBeVisible();
});

test('jumps to a page by its number', async ({ page }) => {
  await page.goto('/catalog?page=1');
  await page.getByRole('button', { name: '5', exact: true }).click();
  await expect(page).toHaveURL(/page=5/u);
  await expect(page.locator('#card-81')).toBeVisible();
});
