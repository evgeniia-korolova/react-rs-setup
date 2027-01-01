import { useParams } from 'react-router';
import { useRepository } from '../../entities/repository/api/use-repository';
import styles from './RepositoryDetailsPage.module.css';
import { RepositoryDetailsCard } from '../../entities/repository/ui/repository-details-card/RepositoryDetailsCard';
import { Loader } from '../../shared/ui/loader/Loader';
import { RequestError } from '../../shared/ui/request-error/RequestError';
import { RefreshButton } from '../../shared/ui/refresh-button/RefreshButton';

export default function RepositoryDetailsPage() {
  const { owner, repo } = useParams();
  const { data, isLoading, isError, error, isPaused, isFetching, refresh } = useRepository(
    owner ?? '',
    repo ?? '',
  );

  if (!data && !isError && !isPaused && !isLoading) {
    return null;
  }

  return (
    <div className={styles.container}>
      {(data || isError) && (
        <RefreshButton
          onRefresh={refresh}
          isRefreshing={isFetching}
          label={isError ? 'Try again' : 'Refresh'}
        />
      )}

      {isPaused || isError ? (
        <RequestError error={error} isPaused={isPaused} />
      ) : isLoading ? (
        <Loader size="large" />
      ) : null}

      {data && <RepositoryDetailsCard repository={data} />}
    </div>
  );
}
