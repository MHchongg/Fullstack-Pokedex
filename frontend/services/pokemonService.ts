import { IPokemon } from "@/types/pokemon";

const API_URL = process.env.NEXT_PUBLIC_LARAVEL_API_URL || "http://127.0.0.1:8000";

export async function getPokemons(
    page: number,
    limit: number = 12,
): Promise<IPokemon[]> {
    const response = await fetch(
        `${API_URL}/api/pokemons?page=${page}&limit=${limit}`,
        {
            cache: "no-store",
        },
    );

    if (!response.ok) {
        throw new Error("Failed to fetch Pokémon data");
    }

    const data: IPokemon[] = await response.json();

    return data;
}
