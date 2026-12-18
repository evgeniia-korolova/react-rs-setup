import { test, expect } from './fixtures/test';

test('user can open a not found page and return home', async ({ page }) => {
  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: '404 — Page Not Found' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to Home' }).click();

  await expect(page).toHaveURL('/?page=1');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});
