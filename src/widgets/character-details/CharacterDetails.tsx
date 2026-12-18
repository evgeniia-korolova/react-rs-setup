import { useLoaderData, useNavigate, useSearchParams } from 'react-router';
import type { Character } from '../../entities/character/model/types/character';
import styles from './CharacterDetails.module.css';

export const CharacterDetails = () => {
  const character = useLoaderData<Character>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleClose = () => {
    navigate({
      pathname: '/',
      search: searchParams.toString(),
    });
  };

  return (
    <article className={styles['character-details']}>
      <button
        type="button"
        className={styles['character-details__close']}
        onClick={handleClose}
        aria-label="Close character details"
      >
        ×
      </button>
      <img
        className={styles['character-details__image']}
        src={character.image}
        alt={character.name}
      />

      <div className={styles['character-details__info']}>
        <h2 className={styles['character-details__name']}>{character.name}</h2>
        <p>
          <span
            className={`${styles['character-details__status-indicator']} ${
              styles[`character-details__status-indicator--${character.status.toLowerCase()}`]
            }`}
            aria-hidden="true"
          />
          {character.status} · {character.species}
        </p>
        <p>Gender: {character.gender}</p>
        <p>Origin: {character.origin.name}</p>
        <p>Last known location: {character.location.name}</p>
        <p>Episodes: {character.episodes.length}</p>
      </div>
    </article>
  );
};
