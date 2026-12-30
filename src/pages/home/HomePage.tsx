import { useState } from 'react';
import { SearchBar } from './ui/search-bar/SearchBar';
import { useDebounce } from '../../shared/lib/use-debounce';
import { useRepositorySearch } from '../../entities/repository/api/use-repository-search';
import styles from './HomePage.module.css';
import { RepositorySearchResults } from './ui/repository-search-results/RepositorySearchResults';

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm);

  const {
    data: repositories,
    isLoading,
    isError,
    error,
  } = useRepositorySearch(debouncedSearchTerm, 1);

  return (
    <section className={styles.page}>
      <h1 className="visually-hidden">github explorer</h1>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <div className={styles.results}>
        <RepositorySearchResults
          searchTerm={searchTerm}
          repositories={repositories}
          isLoading={isLoading}
          isError={isError}
          error={error}
        />
      </div>
    </section>
  );
}
