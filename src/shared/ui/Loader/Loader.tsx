import './Loader.css';

interface LoaderProps {
  size?: 'large' | 'small';
}
export const Loader = ({ size = 'large' }: LoaderProps) => {
  return <div className={`loader loader--${size}`} aria-hidden="true"></div>;
};
