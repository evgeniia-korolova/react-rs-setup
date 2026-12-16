import { NavLink, Outlet, useNavigation } from 'react-router';
import styles from './RootLayout.module.css';
import { Loader } from '../../shared/ui/loader/Loader';

export function RootLayout() {
  const navigation = useNavigation();
  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : '')}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? styles.active : '')}>
            About
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        {navigation.state === 'loading' && <Loader size="small" />}
        <Outlet />
      </main>
    </>
  );
}
