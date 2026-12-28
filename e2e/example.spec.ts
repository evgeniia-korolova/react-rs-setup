import { test, expect } from '@playwright/test';
import { mockProductsApi } from './mock-products';

test('app loads and shows the starting heading', async ({ page }) => {
  await mockProductsApi(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /catalog/iu })).toBeVisible();
});
