import { test, expect } from '@playwright/test';
import { mockProductDto, mockProductsApi } from './mock-products';

test('adds a product to the cart', async ({ page }) => {
  await mockProductsApi(page);

  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).click();

  await page.getByRole('button', { name: 'Open shopping cart' }).click();

  const cart = page.getByRole('region', { name: 'Shopping cart' });

  await expect(cart.getByRole('heading', { name: mockProductDto.title })).toBeVisible();
});

test('updates product quantity in the cart', async ({ page }) => {
  await mockProductsApi(page);

  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('button', { name: 'Open shopping cart' }).click();

  const cart = page.getByRole('region', { name: 'Shopping cart' });
  const quantityInput = cart.getByRole('textbox', { name: 'Product quantity' });

  await cart.getByRole('button', { name: 'Increase quantity' }).click();

  await expect(quantityInput).toHaveValue('2');
  await expect(cart.getByText('$39.98', { exact: true })).toBeVisible();
});

test('persists cart across navigation and reload', async ({ page }) => {
  await mockProductsApi(page);

  await page.route('https://fakestoreapi.com/products/1', async (route) => {
    await route.fulfill({
      status: 200,
      json: mockProductDto,
    });
  });

  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).click();

  // Navigate to product details and back to catalog.
  await page.getByRole('link', { name: 'Details' }).click();
  await expect(page.getByRole('heading', { name: 'Product details' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to catalog' }).click();

  // Check that the cart survived navigation.
  await page.getByRole('button', { name: 'Open shopping cart' }).click();

  const cart = page.getByRole('region', { name: 'Shopping cart' });

  await expect(cart.getByRole('heading', { name: mockProductDto.title })).toBeVisible();

  // Reload the application and check persistence again.
  await page.reload();

  await page.getByRole('button', { name: 'Open shopping cart' }).click();

  await expect(cart.getByRole('heading', { name: mockProductDto.title })).toBeVisible();
});
