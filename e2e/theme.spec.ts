import { test, expect } from '@playwright/test';
import { mockProductsApi } from './mock-products';

test('toggles theme and persists it after reload', async ({ page }) => {
  await mockProductsApi(page);
  await page.goto('/');

  const themeToggle = page.getByRole('button', { name: 'Switch to dark theme' });

  await expect(themeToggle).toHaveAttribute('aria-pressed', 'false');

  await themeToggle.click();

  const lightThemeToggle = page.getByRole('button', { name: 'Switch to light theme' });

  await expect(lightThemeToggle).toHaveAttribute('aria-pressed', 'true');

  await page.reload();

  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});
