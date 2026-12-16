import { redirect } from 'react-router';
import { getCharacters } from '../api/get-characters';

export function loadCharacterList({ request }: { request: Request }) {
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
