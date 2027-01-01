import { SearchBar } from './ui/search-bar/SearchBar';
import { useDebounce } from '../../shared/lib/use-debounce';
import { useRepositorySearch } from '../../entities/repository/api/use-repository-search';
import styles from './HomePage.module.css';
import { RepositorySearchResults } from './ui/repository-search-results/RepositorySearchResults';

import { useRepositorySearchParams } from './hooks/use-repository-search-params/use-repository-search-params';
import { Pagination } from '../../features/repository-pagination/Pagination';
import { getTotalPages } from '../../entities/repository/lib/get-total-pages';

export default function HomePage() {
  const { searchTerm, page, setSearchTerm, setPage } = useRepositorySearchParams();
  const debouncedSearchTerm = useDebounce(searchTerm);

  const {
    data: repositories,
    isLoading,
    isError,
    error,
    isPaused,
  } = useRepositorySearch(debouncedSearchTerm, page);

  const isDebouncing = searchTerm !== debouncedSearchTerm;

  return (
    <section className={styles.page}>
      <h1 className="visually-hidden">github explorer</h1>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <div className={styles.results}>
        <RepositorySearchResults
          searchTerm={searchTerm}
          repositories={repositories}
          isLoading={isLoading || isDebouncing}
          isError={isError}
          error={error}
          isPaused={isPaused}
        />
        {repositories && !isDebouncing && (
          <Pagination
            currentPage={page}
            totalPages={getTotalPages(repositories.totalCount)}
            onPageChange={setPage}
          />
        )}
      </div>
    </section>
  );
}
