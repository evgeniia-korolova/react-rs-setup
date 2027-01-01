import { useParams } from 'react-router';
import { useRepository } from '../../entities/repository/api/use-repository';
import styles from './RepositoryDetailsPage.module.css';
import { RepositoryDetailsCard } from '../../entities/repository/ui/repository-details-card/RepositoryDetailsCard';
import { Loader } from '../../shared/ui/loader/Loader';
import { RequestError } from '../../shared/ui/request-error/RequestError';

export default function RepositoryDetailsPage() {
  const { owner, repo } = useParams();
  const { data, isLoading, isError, error, isPaused } = useRepository(owner ?? '', repo ?? '');

  if (isPaused || isError) {
    return (
      <div className={styles.container}>
        <RequestError error={error} isPaused={isPaused} />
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

  if (!data) {
    return null;
  }

  return (
    <div className={styles.container}>
      <RepositoryDetailsCard repository={data} />
    </div>
  );
}
