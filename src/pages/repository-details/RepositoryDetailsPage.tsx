import { useParams } from 'react-router';
import { useRepository } from '../../entities/repository/api/use-repository';
import styles from './RepositoryDetailsPage.module.css';
import { RepositoryDetailsCard } from '../../entities/repository/ui/repository-details-card/RepositoryDetailsCard';
import { Loader } from '../../shared/ui/loader/Loader';

export default function RepositoryDetailsPage() {
  const { owner, repo } = useParams();
  const { data, isLoading, isError, error, refetch } = useRepository(owner ?? '', repo ?? '');

  if (isLoading) {
    return (
      <div className={styles.container}>
        <Loader size="large" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.container}>
        <p>{error.message}</p>
        <button onClick={() => refetch()}>Try again</button>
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
