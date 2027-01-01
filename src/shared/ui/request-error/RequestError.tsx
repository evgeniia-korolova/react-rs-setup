import styles from './RequestError.module.css';

interface RequestErrorProps {
  error: unknown;
  isPaused: boolean;
}

export function RequestError({ error, isPaused }: RequestErrorProps) {
  const message = isPaused
    ? 'Please check your internet connection.'
    : error instanceof Error
      ? error.message
      : 'Something went wrong. Please try again.';

  return (
    <p role="alert" className={styles.message}>
      {message}
    </p>
  );
}
