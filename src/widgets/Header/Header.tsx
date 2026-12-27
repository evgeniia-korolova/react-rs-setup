import { NavLink, useLocation } from 'react-router';
import styles from './Header.module.css';
import { CartWidget } from '../cart/CartWidget/CartWidget';
import { ThemeToggle } from '../../features/theme-toggle/ThemeToggle';

export default function Header() {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {isHomePage ? (
          <span className={styles.logo}>MINI SHOP</span>
        ) : (
          <NavLink to="/" className={styles.logo}>
            MINI SHOP
          </NavLink>
        )}

        <div className={styles.actions}>
          <ThemeToggle />
          <CartWidget />
        </div>
      </div>
    </header>
  );
}
