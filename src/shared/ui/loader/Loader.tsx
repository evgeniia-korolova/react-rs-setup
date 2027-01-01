import styles from './Loader.module.css';

interface LoaderProps {
  size?: 'large' | 'small';
  overlay?: boolean;
}

export function Loader({ size = 'large', overlay = false }: LoaderProps) {
  return (
    <output className={overlay ? styles.overlay : undefined} aria-label="Loading">
      <div className={`${styles.loader} ${styles[size]}`} aria-hidden="true" />
    </output>
  );
}
