import { IPokemon } from "@/types/pokemon";
import Image from "next/image";

interface IPokemonCardProps {
    pokemon: IPokemon;
}

export default function PokemonCard({ pokemon }: IPokemonCardProps) {
    return (
        <article
            className="
            flex min-w-0 items-center gap-2 rounded-md border border-gray-200
            p-2 transition-all duration-200
            hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md
        "
        >
            <div className="relative h-12 w-12 shrink-0">
                {pokemon.image ? (
                    <Image
                        src={pokemon.image}
                        alt={pokemon.name}
                        fill
                        sizes="48px"
                        className="object-contain"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-xl text-gray-400">
                        ?
                    </div>
                )}
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="mb-1 truncate text-xs font-semibold capitalize text-gray-800">
                    {pokemon.name}
                </h3>

                <div className="flex flex-wrap gap-1">
                    {pokemon.types.map((type) => (
                        <span
                            key={type}
                            className={`
                                rounded-sm px-1.5 py-0.5 text-[9px]
                                font-medium capitalize
                                ${getTypeColor(type)}
                            `}
                        >
                            {type}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
}

function getTypeColor(type: string) {
    const colors: Record<string, string> = {
        grass: "bg-green-100 text-green-700",
        fire: "bg-red-100 text-red-700",
        water: "bg-blue-100 text-blue-700",
        electric: "bg-yellow-100 text-yellow-700",
        poison: "bg-purple-100 text-purple-700",
        flying: "bg-indigo-100 text-indigo-700",
        bug: "bg-lime-100 text-lime-700",
        normal: "bg-gray-100 text-gray-700",
        ground: "bg-orange-100 text-orange-700",
        fairy: "bg-pink-100 text-pink-700",
        fighting: "bg-rose-100 text-rose-700",
        psychic: "bg-fuchsia-100 text-fuchsia-700",
        rock: "bg-stone-200 text-stone-700",
        ghost: "bg-violet-100 text-violet-700",
        ice: "bg-cyan-100 text-cyan-700",
        dragon: "bg-indigo-200 text-indigo-800",
        dark: "bg-slate-200 text-slate-700",
        steel: "bg-slate-100 text-slate-600",
    };

    return colors[type] ?? "bg-gray-100 text-gray-700";
}
