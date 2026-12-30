import { NavLink, useLocation } from 'react-router';
import styles from './Header.module.css';

export default function Header() {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {isHomePage ? (
          <span className={styles.logo}>GitHub Explorer</span>
        ) : (
          <NavLink to="/" className={styles.logo}>
            GitHub Explorer
          </NavLink>
        )}
      </div>
    </header>
  );
}
