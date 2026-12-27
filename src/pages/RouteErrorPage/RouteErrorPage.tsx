import { isRouteErrorResponse, Link, useRevalidator, useRouteError } from 'react-router';
import styles from './RouteErrorPage.module.css';

export default function RouteErrorPage() {
  const error = useRouteError();
  const revalidator = useRevalidator();

  const isNotFound = isRouteErrorResponse(error) && error.status === 404;
  const status = isRouteErrorResponse(error) ? error.status : null;

  const title = isNotFound ? 'Page not found' : 'Something went wrong';

  const message = isNotFound
    ? 'The page you are looking for does not exist.'
    : status
      ? `The request failed with status ${status}.`
      : 'An unexpected error occurred. Please try again.';

  return (
    <main>
      <section aria-labelledby="error-title" className={styles.container}>
        <h1 id="error-title">{title}</h1>
        <p>{message}</p>

        {!isNotFound && (
          <button
            type="button"
            className={styles.button}
            onClick={() => revalidator.revalidate()}
            disabled={revalidator.state !== 'idle'}
          >
            Try again
          </button>
        )}

        <Link to="/">Back to catalog</Link>
      </section>
    </main>
  );
}
