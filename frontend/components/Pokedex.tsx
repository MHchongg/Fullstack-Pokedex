"use client";

import { useEffect, useMemo, useState } from "react";

import { IPokemon } from "@/types/pokemon";
import { getPokemons } from "@/services/pokemonService";

import HeroBanner from "./HeroBanner";
import SideImage from "./SideImage";
import SearchBar from "./SearchBar";
import PokemonList from "./PokemonList";

const LIMIT = 12;

export default function Pokedex() {
    const [pokemons, setPokemons] = useState<IPokemon[]>([]);
    const [currentPage, setCurrentPage] = useState(1);

    const [search, setSearch] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState("");

    const fetchPokemons = async (page: number) => {
        if (isLoading) return;

        setIsLoading(true);
        setError("");

        try {
            const data = await getPokemons(page, LIMIT);

            setPokemons((previous) =>
                page === 1 ? data : [...previous, ...data],
            );

            setCurrentPage(page);
            setHasMore(data.length === LIMIT);
        } catch (err) {
            console.error(err);
            setError("Unable to load Pokémon. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // Initial API request
    useEffect(() => {
        const loadInitialPokemons = async () => {
            setIsLoading(true);
            setError("");

            try {
                const data = await getPokemons(1, LIMIT);

                setPokemons(data);
                setCurrentPage(1);
                setHasMore(data.length === LIMIT);
            } catch (err) {
                console.error(err);
                setError("Unable to load Pokémon. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };

        loadInitialPokemons();
    }, []);

    const handleLoadMore = () => {
        if (!isLoading && hasMore) {
            fetchPokemons(currentPage + 1);
        }
    };

    const filteredPokemons = useMemo(() => {
        return pokemons.filter((pokemon) =>
            pokemon.name.toLowerCase().includes(search.toLowerCase()),
        );
    }, [pokemons, search]);

    return (
        <main className="flex min-h-dvh flex-col gap-4 bg-white p-5">
            <HeroBanner />

            <section className="grid min-w-0 grid-cols-[minmax(110px,16%)_minmax(0,1fr)_minmax(110px,16%)] items-start gap-4 max-sm:grid-cols-1">
                <SideImage position="left" imgSrc="/image2.jpg" />

                <div className="flex min-w-0 flex-col gap-3">
                    <div className="sticky top-5 z-20 bg-white py-1">
                        <SearchBar search={search} onSearchChange={setSearch} />
                    </div>

                    <div>
                        {error ? (
                            <div className="flex flex-col items-center gap-3 p-5 text-center">
                                <p className="text-red-500">{error}</p>

                                <button
                                    onClick={() =>
                                        fetchPokemons(currentPage || 1)
                                    }
                                    className="rounded-md bg-amber-400 px-4 py-2 text-white hover:bg-amber-500"
                                >
                                    Retry
                                </button>
                            </div>
                        ) : (
                            <PokemonList
                                pokemons={filteredPokemons}
                                isLoading={isLoading}
                                hasMore={hasMore && search.trim() === ""}
                                onLoadMore={handleLoadMore}
                            />
                        )}
                    </div>
                </div>

                <SideImage position="right" imgSrc="/image1.jpg" />
            </section>
        </main>
    );
}
