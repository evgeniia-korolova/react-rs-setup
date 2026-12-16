import { useSearchParams } from 'react-router';
import styles from './CharacterSearch.module.css';
import { useEffect, useState } from 'react';

type CharacterSearchInputProps = {
  search: string;
};

function CharacterSearchInput({ search }: CharacterSearchInputProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState(search);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const value = inputValue.trim();

      if (value === search) return;

      const nextParams = new URLSearchParams(searchParams);

      if (value) {
        nextParams.set('search', value);
      } else {
        nextParams.delete('search');
      }

      nextParams.set('page', '1');
      setSearchParams(nextParams);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [inputValue, search, searchParams, setSearchParams]);

  return (
    <div className={styles['character-search']}>
      <label htmlFor="character-search">Search characters</label>
      <input
        id="character-search"
        type="search"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        placeholder="Search characters by name..."
      />
    </div>
  );
}

export default function CharacterSearch() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';

  return <CharacterSearchInput key={search} search={search} />;
}
