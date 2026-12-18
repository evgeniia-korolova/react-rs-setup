import { test, expect } from './fixtures/test';

test('user can open and close character details', async ({ page }) => {
  await page.goto('/?page=2&search=rick');

  const characterLink = page
    .getByRole('link')
    .filter({ has: page.getByRole('heading', { name: 'Rick Sanchez' }) })
    .first();

  await expect(characterLink).toBeVisible();
  await characterLink.click();

  await expect(page).toHaveURL(/\/characters\/\d+\?page=2&search=rick/iu);
  const details = page.locator('article').filter({
    has: page.getByRole('button', { name: 'Close character details' }),
  });

  await expect(details.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await page.getByRole('button', { name: 'Close character details' }).click();

  await expect(page).toHaveURL('/?page=2&search=rick');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});
