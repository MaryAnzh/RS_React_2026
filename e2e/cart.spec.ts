import { test, expect, type Page } from '@playwright/test';

import { mockApi } from './api.mock';

const productTitle = '1 Backpack, Fits 15 Laptops';

function productCard(page: Page) {
  return page.locator('article').filter({ hasText: productTitle });
}

async function addProduct(page: Page) {
  await productCard(page).getByRole('button', { name: 'Add to Cart' }).click();
}

async function openBasket(page: Page) {
  await page.getByRole('navigation').getByRole('link', { name: 'Basket' }).click();
  await expect(page).toHaveURL(/\/basket$/u);
}

test.beforeEach(async ({ page }) => {
  await mockApi(page);
  await page.goto('/products');
});

test('adds a product and shows it in the basket', async ({ page }) => {
  await addProduct(page);

  const basketLink = page.locator('header a[href="/basket"]').filter({
    has: page.locator('svg'),
  });

  await expect(basketLink.getByText('1', { exact: true })).toBeVisible();
  await expect(basketLink).toContainText('109.95');

  await openBasket(page);
  await expect(productCard(page)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Items in your basket 1/u })).toContainText(
    '109.95',
  );
});

test('updates the quantity and total', async ({ page }) => {
  await addProduct(page);
  await openBasket(page);

  const card = productCard(page);
  const summary = page.getByRole('heading', { name: /Items in your basket/u });

  await card.getByRole('button', { name: 'Increase quantity' }).click();
  await expect(summary).toContainText('Items in your basket 2');
  await expect(summary).toContainText('219.90');

  await card.getByRole('button', { name: 'Decrease quantity' }).click();
  await expect(summary).toContainText('Items in your basket 1');
  await expect(summary).toContainText('109.95');
});

test('keeps the basket across navigation and reload', async ({ page }) => {
  await addProduct(page);
  await openBasket(page);

  await page.getByRole('navigation').getByRole('link', { name: 'Products' }).click();
  await expect(page).toHaveURL(/\/products$/u);

  await openBasket(page);
  await expect(productCard(page)).toBeVisible();

  await page.reload();

  await expect(productCard(page)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Items in your basket 1/u })).toContainText(
    '109.95',
  );
});

test('removes a product from the basket', async ({ page }) => {
  await addProduct(page);
  await openBasket(page);

  const card = productCard(page);
  const summary = page.getByRole('heading', { name: /Items in your basket/u });

  // Проверяем удаление всей позиции, а не только одной единицы.
  await card.getByRole('button', { name: 'Increase quantity' }).click();
  await expect(summary).toContainText('Items in your basket 2');

  await card.getByRole('button', { name: 'Remove from cart' }).click();

  await expect(card).toHaveCount(0);
  await expect(summary).toContainText('Items in your basket 0');
  await expect(summary).toContainText('0.00');
  await expect(page.getByText('Your basket is empty')).toBeVisible();

  await page.reload();

  await expect(card).toHaveCount(0);
  await expect(page.getByText('Your basket is empty')).toBeVisible();
});
