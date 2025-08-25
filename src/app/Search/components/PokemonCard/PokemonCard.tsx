import StartIcon from "../../../../components/StartIcon";
import type {
  PokemonFavorite,
  PokemonType,
} from "../../../../types/pokemon.type";
import styles from "./PokemonCard.module.css";

const colors: Record<PokemonType, string> = {
  normal: "#aaa67f",
  fighting: "#c12239",
  flying: "#a891ec",
  ground: "#dec16b",
  poison: "#a43e9e",
  rock: "#b69e31",
  bug: "#a7b723",
  ghost: "#70559b",
  steel: "#b7b9d0",
  fire: "#f57d31",
  water: "#6493eb",
  grass: "#74cb48",
  electric: "#f9cf30",
  psychic: "#fb5584",
  ice: "#9ad6df",
  dragon: "#7037ff",
  dark: "#75574c",
  fairy: "#e69eac",
};
export default function PokemonCard({ pokemon }: { pokemon: PokemonFavorite }) {
  return (
    <div
      style={{ border: `1px solid ${colors[pokemon.pokemon_type]}` }}
      className={`${styles["box-card"]} d-flex d-flex-column d-align-center`}
    >
      <div className={`w-100 d-flex d-space-between ${styles["top-card"]}`}>
        <StartIcon isFavorite={true} />
        <span style={{color:colors[pokemon.pokemon_type]}} >#{pokemon.pokemon_id.padStart(3, "0")}</span>
      </div>

      <img
        src={pokemon.pokemon_avatar_url}
        alt={pokemon.pokemon_name}
        width={72}
        height={72}
      />
      <div
        style={{ backgroundColor: colors[pokemon.pokemon_type] }}
        className={styles["bottom-card"]}
      >
        {pokemon.pokemon_name}
      </div>
    </div>
  );
}
