export interface CharacterReferenceDTO {
  name: string;
  url: string;
}

export interface CharacterDTO {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: CharacterReferenceDTO;
  location: CharacterReferenceDTO;
  image: string;
  episode: string[];
  url: string;
  created: string;
}
