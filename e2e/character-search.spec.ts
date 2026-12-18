import { test, expect } from './fixtures/test';

test('user can search characters by name', async ({ page }) => {
  await page.goto('/?page=2');

  const searchInput = page.getByRole('searchbox', {
    name: 'Search characters',
  });

  await searchInput.fill('Rick');

  await expect(page).toHaveURL(/search=Rick/u);
  await expect(page).toHaveURL(/page=1/u);

  await expect(page.getByRole('heading', { name: 'Rick Sanchez' }).first()).toBeVisible();

  const characterList = page.getByRole('list');

  await expect(characterList.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await expect(characterList.getByRole('heading', { name: 'Morty Smith' })).toHaveCount(0);
});
