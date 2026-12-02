export interface Pokemon {
  name: string;
  url: string;
}

export async function loadPokemons(): Promise<Pokemon[]> {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon");
  if (!response.ok) throw new Error("Error al cargar los pokemons");
  const data = await response.json();
  return data.results;
}
