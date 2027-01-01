import type { RepositoriesResponse } from '../../../../entities/repository/model/repositories-response';
import { RepositoryList } from '../../../../entities/repository/ui/repository-list/RepositoryList';
import { Loader } from '../../../../shared/ui/loader/Loader';
import styles from './RepositorySearchResults.module.css';

interface RepositorySearchResultsProps {
  searchTerm: string;
  repositories: RepositoriesResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
}

export function RepositorySearchResults({
  searchTerm,
  repositories,
  isLoading,
  isError,
  error,
}: RepositorySearchResultsProps) {
  if (searchTerm.trim().length === 0) {
    return (
      <div className={styles.container}>
        <p>Search GitHub repositories</p>
        <p>Enter a repository name to explore projects on GitHub.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={styles.container}>
        <Loader size="large" />
      </div>
    );
  }

  if (isError) {
    return (
      <p role="alert" className={styles.container}>
        {error instanceof Error ? error.message : 'Something went wrong'}
      </p>
    );
  }

  if (repositories) {
    if (repositories.totalCount === 0) {
      return <p>No repositories found.</p>;
    }

    return (
      <>
        <p>Found repositories: {repositories.totalCount}</p>
        <RepositoryList repositories={repositories.items} />
      </>
    );
  }

  return null;
}
