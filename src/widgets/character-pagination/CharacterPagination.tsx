import { useSearchParams } from 'react-router';
import styles from './CharacterPagination.module.css';

type CharacterPaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function CharacterPagination({ currentPage, totalPages }: CharacterPaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const changePage = (page: number) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(page));
    setSearchParams(nextParams);
  };
  return (
    <nav aria-label="Character pagination" className={styles.pagination}>
      <button
        className={styles['pagination__button']}
        type="button"
        onClick={() => changePage(currentPage - 1)}
        disabled={currentPage <= 1}
      >
        Previous
      </button>

      <span className={styles['pagination__current']}>
        {currentPage} of {totalPages}
      </span>

      <button
        className={styles['pagination__button']}
        type="button"
        onClick={() => changePage(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next
      </button>
    </nav>
  );
}
