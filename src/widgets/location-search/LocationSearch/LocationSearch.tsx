import { useState } from 'react';
import styles from './LocationSearch.module.css';

interface LocationSearchProps {
  onSearch: (query: string) => void;
}

export function LocationSearch({ onSearch }: LocationSearchProps) {
  const [query, setQuery] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    onSearch(trimmedQuery);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="search"
        name="location"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search for a city..."
      />
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
}
