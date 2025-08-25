// src/context/HeaderContext.jsx
import { type ReactNode, useEffect, useState } from "react";
import { PokemonContext } from "./PokemonContext";
import { type PokemonFavorite } from "../../types/pokemon.type";
import { BASE_URI } from "../../config";
import { useNavigate } from "react-router-dom";
import { authProvider } from "../../auth";
const tokenKey = "authToken";
export const PokemonProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<PokemonFavorite[]>([]);
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await fetch(`${BASE_URI}/favorites`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem(tokenKey)}`,
          },
        });
        if (res.status === 401) {
          authProvider.logout()
          navigate("/auth/login");
          return;
        }
        if (res.ok) {
          const data = await res.json();
          setFavorites(data);
        }
      } catch (err) {
        console.error("Error cargando favoritos", err);
      }
    };

    fetchFavorites();
  }, [navigate]);
  return (
    <PokemonContext.Provider value={{ favorites, setFavorites }}>
      {children}
    </PokemonContext.Provider>
  );
};
