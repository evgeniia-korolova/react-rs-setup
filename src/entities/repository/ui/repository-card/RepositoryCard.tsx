import { Link } from 'react-router';
import type { Repository } from '../../model/repository';
import styles from './RepositoryCard.module.css';

interface RepositoryCardProps {
  repository: Repository;
}

export function RepositoryCard({ repository }: RepositoryCardProps) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{repository.name}</h2>

      <p className={styles.description}>{repository.description}</p>

      <ul className={styles.statistics} aria-label="Repository statistics">
        <li>Stars: {repository.stargazersCount}</li>
        <li>Forks: {repository.forksCount}</li>
        <li>Language: {repository.language}</li>
      </ul>

      <Link
        className={styles.detailsLink}
        to={`/repositories/${repository.owner.login}/${repository.name}`}
      >
        View details
      </Link>
    </article>
  );
}
