import type { RepositoriesResponse } from '../../../../entities/repository/model/repositories-response';
import { RepositoryList } from '../../../../entities/repository/ui/repository-list/RepositoryList';
import { Loader } from '../../../../shared/ui/loader/Loader';
import { RequestError } from '../../../../shared/ui/request-error/RequestError';
import styles from './RepositorySearchResults.module.css';

interface RepositorySearchResultsProps {
  searchTerm: string;
  repositories: RepositoriesResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  isPaused: boolean;
}

export function RepositorySearchResults({
  searchTerm,
  repositories,
  isLoading,
  isError,
  error,
  isPaused,
}: RepositorySearchResultsProps) {
  if (searchTerm.trim().length === 0) {
    return (
      <div className={styles.container}>
        <p>Search GitHub repositories</p>
        <p>Enter a repository name to explore projects on GitHub.</p>
      </div>
    );
  }

  if (isPaused || isError) {
    return <RequestError error={error} isPaused={isPaused} />;
  }

  if (isLoading) {
    return (
      <div className={styles.container}>
        <Loader size="large" />
      </div>
    );
  }

  if (repositories) {
    if (repositories.totalCount === 0) {
      return <p className={styles.message}>No repositories found.</p>;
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
