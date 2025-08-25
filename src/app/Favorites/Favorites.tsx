import { useContext } from "react"
import { PokemonContext } from "../../context/Pokemon"
import PokemonCard from "../Search/components/PokemonCard"
import styles from "./Favorites.module.css"
export default function Favorites(){
    const { favorites } = useContext(PokemonContext)
    return <div className="d-flex d-flex-column">
        <h3>Favorites</h3>
        <div className={styles["favorites-container"]}>
  {favorites.map((el, idx) => (
    <PokemonCard pokemon={el} key={idx} />
  ))}
</div>

    </div>
}