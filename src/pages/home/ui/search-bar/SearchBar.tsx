import styles from './SearchBar.module.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <search className={styles.form}>
      <label className={styles.label} htmlFor="repository-search">
        Search GitHub repositories
      </label>

      <input
        className={styles.input}
        id="repository-search"
        name="search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Enter repository name..."
      />
    </search>
  );
}
