import { expect, test } from '@playwright/test';
import { mockApi } from './api.mock';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test('searches by name, resets the page and puts the query in the URL', async ({ page }) => {
  await page.goto('/catalog?page=3');
  await page.getByRole('textbox', { name: 'Search by name' }).fill('rick');
  await page.getByRole('button', { name: 'Search', exact: true }).click();

  await expect(page).toHaveURL(/search=rick/u);
  await expect(page).toHaveURL(/page=1/u);
  await expect(page.locator('#card-1')).toBeVisible();
  await expect(page.locator('#card-2')).toHaveCount(0);
});

test('shows an empty state when nothing matches', async ({ page }) => {
  await page.goto('/catalog');
  await page.getByRole('textbox', { name: 'Search by name' }).fill('nothing');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page.getByText('No characters found')).toBeVisible();
});

test('clears the search from the URL', async ({ page }) => {
  await page.goto('/catalog?search=rick&page=1');
  await expect(page.locator('#card-1')).toBeVisible();

  await page.getByRole('textbox', { name: 'Search by name' }).fill('');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).not.toHaveURL(/search=/u);
  await expect(page.locator('#card-2')).toBeVisible();
});
