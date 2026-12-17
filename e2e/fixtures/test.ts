import { test as base, expect } from '@playwright/test';
import { mockCharacterApi } from './api-mocks';

export const test = base.extend({
  page: async ({ page }, runFixture) => {
    await mockCharacterApi(page);
    await runFixture(page);
  },
});

export { expect };
