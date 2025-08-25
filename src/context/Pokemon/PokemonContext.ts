import { createContext } from "react";
import { type PokemonFavorite } from "../../types/pokemon.type";

export const PokemonContext = createContext<{
  favorites: PokemonFavorite[];
  setFavorites: (el: PokemonFavorite[]) => void;
}>({
  favorites: [],
  setFavorites: () => {},
});
