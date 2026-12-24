import { NavLink } from 'react-router';
import styles from './Header.module.css';
import { CartWidget } from '../cart/CartWidget/CartWidget';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>
          MINI SHOP
        </NavLink>

        <nav className={styles.navigation} aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : '')}>
            Catalog
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? styles.active : '')}>
            About
          </NavLink>
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconButton} type="button" aria-label="Toggle theme">
            ☾
          </button>

          <CartWidget />
        </div>
      </div>
    </header>
  );
}
