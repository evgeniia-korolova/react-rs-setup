import { NavLink } from 'react-router';
import styles from './Header.module.css';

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

          <button className={styles.iconButton} type="button" aria-label="Open shopping cart">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="18" cy="21" r="1" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
