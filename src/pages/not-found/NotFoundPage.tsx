import { Link } from '@tanstack/react-router';
import { ErrorMessage } from '../../shared/ui/error-message/ErrorMessage';
import styles from './NotFoundPage.module.css';

export const NotFoundPage = () => {
  return (
    <main className={styles.page}>
      <h1>404 — Page Not Found</h1>
      <ErrorMessage message="The page you're looking for doesn't exist or may have been moved." />
      <Link to="/" className="button button-primary">
        Back to Home
      </Link>
    </main>
  );
};
