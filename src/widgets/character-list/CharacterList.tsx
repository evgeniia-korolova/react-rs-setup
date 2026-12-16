import type { Character } from '../../entities/character/model/types/character';
import { CharacterCard } from '../../entities/character/ui/CharacterCard/CharacterCard';
import styles from './CharacterList.module.css';

type CharacterListProps = {
  characters: Character[];
};

export default function CharacterList({ characters }: CharacterListProps) {
  return (
    <div className={styles['character-list']}>
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}
