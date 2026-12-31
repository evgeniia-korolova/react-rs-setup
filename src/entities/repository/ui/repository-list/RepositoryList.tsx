import type { Repository } from '../../model/repository';
import { RepositoryCard } from '../repository-card/RepositoryCard';
import styles from './RepositoryList.module.css';

interface RepositoryListProps {
  repositories: Repository[];
}

export function RepositoryList({ repositories }: RepositoryListProps) {
  return (
    <ul className={styles.list}>
      {repositories.map((repository) => (
        <li key={repository.id}>
          <RepositoryCard repository={repository} />
        </li>
      ))}
    </ul>
  );
}
