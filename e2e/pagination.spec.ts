import { test, expect } from './fixtures/test';

test('user can navigate between character list pages', async ({ page }) => {
  await page.goto('/?page=1');

  const pagination = page.getByRole('navigation', {
    name: 'Character pagination',
  });

  await expect(pagination.getByText(/^1 of \d+$/u)).toBeVisible();
  await expect(pagination.getByRole('button', { name: 'Previous' })).toBeDisabled();

  await pagination.getByRole('button', { name: 'Next' }).click();

  page.on('requestfailed', (request) => {
    console.log('Request failed:', request.url(), request.failure()?.errorText);
  });

  page.on('response', (response) => {
    if (response.url().includes('rickandmortyapi.com')) {
      console.log('API response:', response.status(), response.url());
    }
  });

  await expect(page).toHaveURL(/page=2/u);
  await expect(pagination.getByText(/^2 of \d+$/iu)).toBeVisible();
  await expect(pagination.getByRole('button', { name: 'Previous' })).toBeEnabled();
  await expect(page.getByRole('heading', { name: 'Summer Smith' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Beth Smith' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toHaveCount(0);
});
