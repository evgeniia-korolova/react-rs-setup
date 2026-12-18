import type { Page } from '@playwright/test';
import {
  characterListPage1,
  characterListPage2,
  rickSearchResponse,
  rickSanchez,
  mortySmith,
  summerSmith,
  bethSmith,
} from './character-responses';

export async function mockCharacterApi(page: Page) {
  await page.route(
    /^https:\/\/rickandmortyapi\.com\/api\/character(?:\/\d+)?(?:\?.*)?$/u,
    async (route) => {
      const url = new URL(route.request().url());
      const path = url.pathname;
      const characterId = path.match(/\/character\/(\d+)$/u)?.[1];

      if (characterId) {
        const characters = [rickSanchez, mortySmith, summerSmith, bethSmith];
        const character = characters.find((item) => item.id === Number(characterId));

        if (!character) {
          await route.fulfill({
            status: 404,
            json: { error: 'Character not found' },
          });
          return;
        }

        await route.fulfill({ json: character });
        return;
      }

      const search = url.searchParams.get('name')?.toLowerCase() ?? '';
      const pageNumber = Number(url.searchParams.get('page') ?? 1);

      if (search === 'rick') {
        await route.fulfill({ json: rickSearchResponse });
        return;
      }

      if (search) {
        await route.fulfill({
          json: {
            info: { count: 0, pages: 0, next: null, prev: null },
            results: [],
          },
        });
        return;
      }

      await route.fulfill({
        json: pageNumber === 2 ? characterListPage2 : characterListPage1,
      });
    },
  );
}
