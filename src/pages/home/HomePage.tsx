import { Outlet } from 'react-router';
import type { CharactersList } from '../../entities/character-list/model/types/characters-list';
import CharacterList from '../../widgets/character-list/CharacterList';
import styles from './HomePage.module.css';

type HomePageProps = {
  characterListData: CharactersList;
};

export const HomePage = ({ characterListData }: HomePageProps) => {
  return (
    <div className={styles['home-page']}>
      <section className={styles['home-page__list']}>
        <h1>Rick and Morty Character Catalog</h1>
        <CharacterList characters={characterListData.characters} />
      </section>
      <section className={styles['home-page__details']}>
        <Outlet />
      </section>
    </div>
  );
};
