import { createBrowserRouter, createMemoryRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';
import CatalogPage from './pages/CatalogPage/CatalogPage';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import RouteErrorPage from './pages/RouteErrorPage/RouteErrorPage';
import type { RouteObject } from 'react-router';
import { loadProducts } from './entities/product/model/load-products';
import ProductDetailsPage from './pages/ProductDetailsPage/ProductDetailsPage';
import { loadProduct } from './entities/product/model/load-product';

const routes = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteErrorPage,
    children: [
      {
        index: true,
        loader: loadProducts,
        Component: CatalogPage,
      },
      {
        path: 'products/:productId',
        loader: loadProduct,
        Component: ProductDetailsPage,
      },
    ],
  },
  {
    path: '*',
    Component: NotFoundPage,
  },
] satisfies RouteObject[];

export const createAppRouter = () =>
  createBrowserRouter(routes, {
    basename: import.meta.env.BASE_URL,
  });

export const router = createAppRouter();

export const createTestRouter = (initialEntries: string[] = ['/']) =>
  createMemoryRouter(routes, {
    initialEntries,
  });
