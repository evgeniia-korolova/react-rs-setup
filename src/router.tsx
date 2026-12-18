import { createBrowserRouter, createMemoryRouter, useLoaderData } from 'react-router';
import { AboutPage } from './pages/about/AboutPage';
import type { CharactersList } from './entities/character-list/model/types/characters-list';
import { HomePage } from './pages/home/HomePage';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import { RootLayout } from './widgets/root-layout/RootLayout';
import { loadCharacterList } from './entities/character-list/loaders/loadCharacterList';

import { loadCharacterDetails } from './entities/character/loaders/loadCharacterDetails';
import { CharacterDetails } from './widgets/character-details/CharacterDetails';
import { CharacterDetailsPlaceholder } from './widgets/CharacterDetailsPlaceholder/CharacterDetailsPlaceholder';
import { RouteErrorPage } from './pages/error-page/ui/RouteErrorPage';

function HomeRoute() {
  const characterListData = useLoaderData() as CharactersList;

  return <HomePage characterListData={characterListData} />;
}

const routes = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteErrorPage,
    children: [
      {
        Component: HomeRoute,
        loader: loadCharacterList,
        children: [
          {
            index: true,
            Component: CharacterDetailsPlaceholder,
          },
          {
            path: 'characters/:characterId',
            Component: CharacterDetails,
            loader: loadCharacterDetails,
          },
        ],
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
];

export const createAppRouter = () =>
  createBrowserRouter(routes, {
    basename: import.meta.env.BASE_URL,
  });

export const createTestRouter = () =>
  createMemoryRouter(routes, {
    initialEntries: ['/'],
  });

export const router = createAppRouter();
