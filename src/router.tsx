import { createBrowserRouter, createMemoryRouter, redirect, useLoaderData } from 'react-router';
import AboutPage from './pages/about/AboutPage';
import { getCharacters } from './entities/character-list/api/get-characters';
import type { CharactersList } from './entities/character-list/model/types/characters-list';
import { HomePage } from './pages/home/HomePage';
import CharacterDetails from './widgets/character-details/CharacterDetails';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import { RootLayout } from './widgets/root-layout/RootLayout';

function HomeRoute() {
  const characterListData = useLoaderData() as CharactersList;

  return <HomePage characterListData={characterListData} />;
}

function loadCharacterList({ request }: { request: Request }) {
  const url = new URL(request.url);
  const pageParam = url.searchParams.get('page');
  const page = Number(pageParam);

  if (pageParam === null || !Number.isInteger(page) || page < 1) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }

  const search = url.searchParams.get('search') ?? '';

  return getCharacters({ page, search });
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
