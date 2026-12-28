import type { ProductDTO } from '../src/entities/product/model/product-dto';
import type { Page } from '@playwright/test';

export const mockProductDto: ProductDTO = {
  id: 1,
  title: 'Mock Product',
  price: 19.99,
  description: 'Product for E2E testing',
  category: 'electronics',
  image: '/images/product-placeholder.png',
  rating: {
    rate: 4.5,
    count: 10,
  },
};

export const mockProductsDto: ProductDTO[] = [mockProductDto];

export async function mockProductsApi(page: Page) {
  await page.route('https://fakestoreapi.com/products', (route) =>
    route.fulfill({
      status: 200,
      json: mockProductsDto,
    }),
  );
}
