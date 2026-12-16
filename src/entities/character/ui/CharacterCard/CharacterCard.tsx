import type { Character } from '../../model/types/character';
import styles from './CharacterCard.module.css';

type CharacterCardProps = {
  character: Character;
};

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article className={styles['character-card']}>
      <img src={character.image} alt={character.name} className={styles['character-card__image']} />
      <div className={styles['character-card__info']}>
        <h2 className={styles['character-card__name']}>{character.name}</h2>
        <p>{character.status}</p>
        <p>{character.species}</p>
        <p>{character.gender}</p>
      </div>
    </article>
  );
}
