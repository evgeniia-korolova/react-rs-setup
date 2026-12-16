import { createBrowserRouter, createMemoryRouter, useLoaderData } from 'react-router';
import AboutPage from './pages/about/AboutPage';
import type { CharactersList } from './entities/character-list/model/types/characters-list';
import { HomePage } from './pages/home/HomePage';
import CharacterDetails from './widgets/character-details/CharacterDetails';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import { RootLayout } from './widgets/root-layout/RootLayout';
import { loadCharacterList } from './entities/character-list/loaders/loadCharacterList';

function HomeRoute() {
  const characterListData = useLoaderData() as CharactersList;

  return <HomePage characterListData={characterListData} />;
}

const routes = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        Component: HomeRoute,
        loader: loadCharacterList,
        children: [
          {
            index: true,
            Component: CharacterDetails,
          },
          {
            path: 'characters/:characterId',
            Component: CharacterDetails,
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

export const createAppRouter = () => createBrowserRouter(routes);

export const createTestRouter = () =>
  createMemoryRouter(routes, {
    initialEntries: ['/'],
  });

export const router = createAppRouter();
