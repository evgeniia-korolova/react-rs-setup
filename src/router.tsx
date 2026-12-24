import { createBrowserRouter, createMemoryRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';
import AboutPage from './pages/AboutPage/AboutPage';
import CatalogPage from './pages/CatalogPage/CatalogPage';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import RouteErrorPage from './pages/RouteErrorPage/RouteErrorPage';
import type { RouteObject } from 'react-router';
import { loadProducts } from './entities/product/model/load-products';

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
        path: 'about',
        Component: AboutPage,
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

export const createTestRouter = () =>
  createMemoryRouter(routes, {
    initialEntries: ['/'],
  });
