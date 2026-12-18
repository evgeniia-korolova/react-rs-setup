import { isRouteErrorResponse, Link, useRevalidator, useRouteError } from 'react-router';
import { ErrorMessage } from '../../../shared/ui/error-message/ErrorMessage';
import styles from './RouteErrorPage.module.css';

export function RouteErrorPage() {
  const error = useRouteError();
  const revalidator = useRevalidator();

  const status = isRouteErrorResponse(error) ? error.status : 500;

  const isNotFound = status === 404;
  const isTooManyRequests = status === 429;

  const message = isNotFound
    ? "The page you're looking for doesn't exist or may have been moved."
    : isTooManyRequests
      ? 'Too many requests. Please try again later.'
      : 'Something went wrong. Please try again.';

  const handleRetry = () => {
    revalidator.revalidate();
  };

  return (
    <section className={styles.page}>
      <h1>{isNotFound ? '404 — Page Not Found' : 'Something went wrong'}</h1>

      <ErrorMessage message={message} />

      {isNotFound ? (
        <Link to="/" className="button button-primary">
          Back to Home
        </Link>
      ) : (
        <>
          <button type="button" className="button button-primary" onClick={handleRetry}>
            Try Again
          </button>

          {isTooManyRequests && (
            <Link to="/" className="button button-outlined">
              Back to Home
            </Link>
          )}
        </>
      )}
    </section>
  );
}
