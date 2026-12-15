import type { Character, CharacterGender, CharacterStatus } from '../types/character';
import type { CharacterDTO } from '../types/character-dto';

function mapStatus(status: string): CharacterStatus {
  if (status === 'Alive' || status === 'Dead') {
    return status;
  }

  return 'unknown';
}

function mapGender(gender: string): CharacterGender {
  if (gender === 'Female' || gender === 'Male' || gender === 'Genderless') {
    return gender;
  }

  return 'unknown';
}

export function mapCharacter(dto: CharacterDTO): Character {
  return {
    id: dto.id,
    name: dto.name,
    status: mapStatus(dto.status),
    species: dto.species,
    type: dto.type || null,
    gender: mapGender(dto.gender),
    origin: {
      name: dto.origin.name,
      url: dto.origin.url || null,
    },
    location: {
      name: dto.location.name,
      url: dto.location.url || null,
    },
    image: dto.image,
    episodes: dto.episode,
  };
}
