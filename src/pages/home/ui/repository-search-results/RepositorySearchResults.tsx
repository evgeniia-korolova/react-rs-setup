import type { RepositoriesResponse } from '../../../../entities/repository/model/repositories-response';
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
    return <div className={styles.container}>Loading repositories...</div>;
  }

  if (isError) {
    return (
      <p role="alert" className={styles.container}>
        {error instanceof Error ? error.message : 'Something went wrong'}
      </p>
    );
  }

  if (repositories) {
    return <p>Found repositories: {repositories.totalCount}</p>;
  }

  return null;
}
