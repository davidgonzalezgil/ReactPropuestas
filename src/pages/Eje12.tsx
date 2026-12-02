import { useEffect, useState } from "react";
import { loadPokemons, type Pokemon } from "../services/pokemonService";

export default function Eje12() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [estado, setEstado] = useState<"cargando" | "error" | "listo">("cargando");

 useEffect(() => {
    const controller = new AbortController();
    loadPokemons()
      .then((data) => {
        setPokemons(data);
        setEstado("listo");
      })
      .catch(() => {
        setEstado("error");
      })
      .finally(() => {
        console.log("Intento de carga de pokémons finalizado");
      });

      return () => {
        controller.abort();
      }
      
  }, []);

  if (estado === "cargando") return <p>Cargando pokémons...</p>;
  if (estado === "error") return <p>Ocurrió un error al cargar los pokémons.</p>;

  return (
    <ul>
      {pokemons.map((pokemon) => (
        <li key={pokemon.name}>{pokemon.name}</li>
      ))}
    </ul>
  );
}