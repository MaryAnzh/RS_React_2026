import { test, expect } from '@playwright/test';

const dataTheme = 'data-theme';
const lightTheme = 'light';
const darkTheme = 'dark';
const buttonName = 'Toggle theme';

test.describe('Theme toggle', () => {
  test('switches theme attribute and CSS tokens', async ({ page }) => {
    await page.goto('/');

    const html = page.locator('html');
    const toggle = page.getByRole('button', { name: buttonName });

    await expect(html).toHaveAttribute(dataTheme, lightTheme);

    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');

    await toggle.click();

    await expect(html).toHaveAttribute(dataTheme, darkTheme);

    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(11, 15, 20)');
  });

  test('reset to light theme after reload', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: buttonName }).click();

    await expect(page.locator('html')).toHaveAttribute(dataTheme, darkTheme);

    await page.reload();

    await expect(page.locator('html')).toHaveAttribute(dataTheme, lightTheme);
  });
});
