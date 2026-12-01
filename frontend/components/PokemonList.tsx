import { IPokemon } from "@/types/pokemon";
import PokemonCard from "./PokemonCard";

interface IPokemonListProps {
    pokemons: IPokemon[];
    isLoading: boolean;
    hasMore: boolean;
    onLoadMore: () => void;
}

export default function PokemonList({
    pokemons,
    isLoading,
    hasMore,
    onLoadMore,
}: IPokemonListProps) {
    return (
        <div className="flex flex-col gap-4">
            <div
                className="
                grid grid-cols-3 gap-3
                max-lg:grid-cols-2
                max-sm:grid-cols-1
            "
            >
                {pokemons.map((pokemon, index) => (
                    <PokemonCard
                        key={`${pokemon.name}-${index}`}
                        pokemon={pokemon}
                    />
                ))}
            </div>

            {pokemons.length === 0 && !isLoading && (
                <p className="py-8 text-center text-sm text-gray-500">
                    No Pokémon found.
                </p>
            )}

            {isLoading && (
                <p className="py-4 text-center text-sm text-gray-500">
                    Loading Pokémon...
                </p>
            )}

            {hasMore && !isLoading && (
                <button
                    onClick={onLoadMore}
                    className="
                        mx-auto my-2 rounded-md bg-amber-400
                        px-6 py-2.5 text-sm font-semibold text-white
                        transition-colors duration-200
                        hover:bg-amber-500
                        active:scale-95
                    "
                >
                    Load More
                </button>
            )}

            {!hasMore && pokemons.length > 0 && !isLoading && (
                <p className="py-4 text-center text-xs text-gray-400">
                    You have reached the end!
                </p>
            )}
        </div>
    );
}
