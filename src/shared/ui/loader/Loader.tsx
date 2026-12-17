import './Loader.css';

interface LoaderProps {
  size?: 'large' | 'small';
  overlay?: boolean;
}
export const Loader = ({ size = 'large', overlay = false }: LoaderProps) => {
  return (
    <div className={overlay ? 'loader-overlay' : undefined}>
      <div className={`loader loader--${size}`} aria-hidden="true" />
    </div>
  );
};
