import { test, expect } from '@playwright/test';

import { DARK, LIGHT } from '../src/constants/themes';
import { THEME_ATTRIBUTE, TOGGLE_THEME } from '../src/constants/dictionary';
import { mockApi } from './api.mock';

const DARK_BACKGROUND = 'rgb(11, 15, 20)';
const LIGHT_BACKGROUND = 'rgb(255, 255, 255)';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
  await page.goto('/');
});

test('switches from dark to light and back', async ({ page }) => {
  const html = page.locator('html');
  const body = page.locator('body');
  const toggle = page.getByRole('button', { name: TOGGLE_THEME });

  await expect(html).toHaveAttribute(THEME_ATTRIBUTE, DARK);
  await expect(body).toHaveCSS('background-color', DARK_BACKGROUND);

  await toggle.click();
  await expect(html).toHaveAttribute(THEME_ATTRIBUTE, LIGHT);
  await expect(body).toHaveCSS('background-color', LIGHT_BACKGROUND);

  await toggle.click();
  await expect(html).toHaveAttribute(THEME_ATTRIBUTE, DARK);
  await expect(body).toHaveCSS('background-color', DARK_BACKGROUND);
});

test('resets to dark after reload', async ({ page }) => {
  const html = page.locator('html');

  await page.getByRole('button', { name: TOGGLE_THEME }).click();
  await expect(html).toHaveAttribute(THEME_ATTRIBUTE, LIGHT);

  await page.reload();

  await expect(html).toHaveAttribute(THEME_ATTRIBUTE, DARK);
});
