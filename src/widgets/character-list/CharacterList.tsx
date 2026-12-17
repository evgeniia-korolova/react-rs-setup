import type { Character } from '../../entities/character/model/types/character';
import { CharacterCard } from '../../entities/character/ui/CharacterCard/CharacterCard';
import styles from './CharacterList.module.css';

type CharacterListProps = {
  characters: Character[];
};

export default function CharacterList({ characters }: CharacterListProps) {
  return (
    <ul className={styles['character-list']}>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard character={character} />
        </li>
      ))}
    </ul>
  );
}
