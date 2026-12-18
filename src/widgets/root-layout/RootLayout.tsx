import { NavLink, Outlet, useLocation, useNavigation } from 'react-router';
import styles from './RootLayout.module.css';
import { Loader } from '../../shared/ui/loader/Loader';

export function RootLayout() {
  const navigation = useNavigation();
  const location = useLocation();
  const isListLoading =
    navigation.state === 'loading' && navigation.location?.search !== location.search;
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
        {isListLoading && <Loader overlay size="large" />}
        <Outlet />
      </main>
    </>
  );
}
