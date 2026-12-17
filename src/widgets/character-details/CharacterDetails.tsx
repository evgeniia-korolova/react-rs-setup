import { useLoaderData } from 'react-router';
import type { Character } from '../../entities/character/model/types/character';

export const CharacterDetails = () => {
  const character = useLoaderData<Character>();

  return <div>{character.name}</div>;
};
