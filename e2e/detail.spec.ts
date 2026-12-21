import { expect, test } from '@playwright/test';
import { mockApi } from './api.mock';

const testPath = `/catalog/21?page=2`;
const testPath2 = `/catalog?page=2`;

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test('opens a detail beside the list and closes it', async ({ page }) => {
  await page.goto(testPath2);
  await expect(page.locator('[id^="detail-"]')).toHaveCount(0);

  await page.locator('#card-21').click();
  await expect(page).toHaveURL(testPath);
  await expect(page.locator('#detail-21')).toBeVisible();

  await page.getByRole('button', { name: 'close' }).click();
  await expect(page).toHaveURL(testPath2);
  await expect(page.locator('[id^="detail-"]')).toHaveCount(0);
});

test('opens a detail from a direct link', async ({ page }) => {
  await page.goto(testPath);
  await expect(page.locator('#detail-21')).toBeVisible();
});
