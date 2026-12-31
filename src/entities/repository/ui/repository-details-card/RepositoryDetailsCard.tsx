import type { Repository } from '../../model/repository';
import styles from './RepositoryDetailsCard.module.css';

interface RepositoryDetailsProps {
  repository: Repository;
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

function getStatistics(repository: Repository) {
  return [
    { label: 'Stars', value: repository.stargazersCount },
    { label: 'Forks', value: repository.forksCount },
    { label: 'Open issues', value: repository.openIssuesCount },
    { label: 'Watchers', value: repository.watchersCount },
  ];
}

export function RepositoryDetailsCard({ repository }: RepositoryDetailsProps) {
  return (
    <section className={styles.container} aria-labelledby="repository-title">
      <h1 id="repository-title">{repository.fullName}</h1>

      <p>{repository.description}</p>

      <div className={styles.owner}>
        <img
          className={styles.avatar}
          src={repository.owner.avatarUrl}
          alt={`${repository.owner.login} avatar`}
        />
        <a href={repository.owner.htmlUrl} target="_blank" rel="noreferrer">
          {repository.owner.login}
        </a>
      </div>

      <ul className={styles.statistics}>
        {getStatistics(repository).map(({ label, value }) => (
          <li key={label}>
            <span>{label}:</span> {value.toLocaleString('en')}
          </li>
        ))}
      </ul>

      <dl className={styles.metadata}>
        <dt>Language</dt>
        <dd>{repository.language}</dd>

        <dt>Visibility</dt>
        <dd>{repository.visibility}</dd>

        <dt>Created</dt>
        <dd>
          <time dateTime={repository.createdAt}>{formatDate(repository.createdAt)}</time>
        </dd>

        <dt>Last updated</dt>
        <dd>
          <time dateTime={repository.updatedAt}>{formatDate(repository.updatedAt)}</time>
        </dd>
      </dl>

      <a href={repository.htmlUrl} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
    </section>
  );
}
