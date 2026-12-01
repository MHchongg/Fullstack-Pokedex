interface ISearchBarProps {
    search: string;
    onSearchChange: (value: string) => void;
}

export default function SearchBar({ search, onSearchChange }: ISearchBarProps) {
    return (
        <div className="flex h-9 shrink-0 gap-2">
            <input
                type="text"
                placeholder="Pokémon Name"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                className="
                    min-w-0 flex-1 rounded-full border border-gray-200
                    px-4 text-sm outline-none text-black
                    focus:border-amber-400 focus:ring-1 focus:ring-amber-400
                "
            />

            <button
                type="button"
                className="
                    rounded-md bg-amber-400 px-4 text-xs text-white
                    hover:bg-amber-500 transition-colors
                "
            >
                Search
            </button>
        </div>
    );
}
