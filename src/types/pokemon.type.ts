export type PokemonBasicData = {
  name: string;
  id: number;
  height: number;
  weight: number;
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
  sprites: {
    front_default: string;
  };
};
export type PokemonType =
  | "normal" | "fighting" | "flying" | "ground" | "poison" | "rock" | "bug" | "ghost"
  | "steel" | "fire" | "water" | "grass" | "electric" | "psychic" | "ice" | "dragon" | "dark" | "fairy";

export type PokemonFavorite = {
  id:number,
  pokemon_id: string;
  pokemon_name: string;
  pokemon_type: PokemonType;
  pokemon_avatar_url: string;
};
