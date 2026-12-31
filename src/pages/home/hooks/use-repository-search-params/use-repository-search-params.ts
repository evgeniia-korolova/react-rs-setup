import { useSearchParams } from 'react-router';

function getPage(searchParams: URLSearchParams): number {
  const page = Number(searchParams.get('page') ?? 1);

  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function useRepositorySearchParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchTerm = searchParams.get('query') ?? '';
  const page = getPage(searchParams);

  function setSearchTerm(value: string) {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (value.trim()) {
          nextParams.set('query', value);
        } else {
          nextParams.delete('query');
        }

        nextParams.delete('page');

        return nextParams;
      },
      { replace: true },
    );
  }

  function setPage(nextPage: number) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);

      if (nextPage <= 1) {
        nextParams.delete('page');
      } else {
        nextParams.set('page', String(nextPage));
      }

      return nextParams;
    });
  }

  return { searchTerm, page, setSearchTerm, setPage };
}
