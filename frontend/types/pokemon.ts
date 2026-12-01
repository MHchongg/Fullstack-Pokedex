export interface IPokemon {
    name: string;
    image: string | null;
    types: string[];
    height: number;
    weight: number;
}

export interface IPokemonResponse {
    data: IPokemon[];
}
