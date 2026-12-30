import { createBrowserRouter, createMemoryRouter, type RouteObject } from 'react-router';
import RootLayout from './layouts/root-layout/RootLayout';

import HomePage from './pages/home/HomePage';
import RepositoryDetailsPage from './pages/repository-details/RepositoryDetailsPage';
import { NotFoundPage } from './pages/not-found/NotFoundPage';

const routes = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: 'repositories/:owner/:repo',
        Component: RepositoryDetailsPage,
      },
    ],
  },
  {
    path: '*',
    Component: NotFoundPage,
  },
] satisfies RouteObject[];

export const createAppRouter = () => createBrowserRouter(routes);

export const router = createAppRouter();

export const createTestRouter = (initialEntries: string[] = ['/']) =>
  createMemoryRouter(routes, {
    initialEntries,
  });
