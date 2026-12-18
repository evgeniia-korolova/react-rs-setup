import { Outlet, useNavigation } from 'react-router';
import { useSearchParams } from 'react-router';
import type { CharactersList } from '../../entities/character-list/model/types/characters-list';
import CharacterList from '../../widgets/character-list/CharacterList';
import styles from './HomePage.module.css';
import CharacterPagination from '../../widgets/character-pagination/CharacterPagination';
import CharacterSearch from '../../widgets/character-search/CharacterSearch';
import { Loader } from '../../shared/ui/loader/Loader';

type HomePageProps = {
  characterListData: CharactersList;
};

export const HomePage = ({ characterListData }: HomePageProps) => {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page') ?? 1);
  const navigation = useNavigation();

  const isCharacterLoading =
    navigation.state === 'loading' &&
    navigation.location?.pathname !== undefined &&
    /^\/characters\/\d+$/u.test(navigation.location.pathname);

  return (
    <div className={styles['home-page']}>
      <section className={styles['home-page__list']}>
        <h1 className={styles['home-page__title']}>Rick and Morty Character Catalog</h1>
        <CharacterList characters={characterListData.characters} />
        <CharacterPagination currentPage={currentPage} totalPages={characterListData.pages} />
      </section>
      <section className={styles['home-page__details']}>
        <CharacterSearch />
        {isCharacterLoading ? (
          <div className={styles['home-page__loader']}>
            <Loader size="small" />
          </div>
        ) : (
          <Outlet />
        )}
      </section>
    </div>
  );
};
