<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Client\Pool;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Validation\ValidationException;
use Throwable;

class PokemonController extends Controller
{
    public function index(): JsonResponse
    {
        $page = request()->integer('page', 1);
        $limit = request()->integer('limit', 12);

        if ($page < 1 || $limit < 1 || $limit > 100) {
            throw ValidationException::withMessages([
                'page' => ['Page must be at least 1 and limit must be between 1 and 100.'],
            ]);
        }

        try {
            $pokemons = Cache::store('file')->remember("pokemons:{$page}:{$limit}", now()->addHour(), function () use ($page, $limit): array {
                $baseUrl = rtrim(config('services.pokeapi.base_url'), '/');
                $offset = ($page - 1) * $limit;

                $pokemonList = Http::connectTimeout(3)
                    ->timeout(10)
                    ->get("{$baseUrl}/pokemon", ['limit' => $limit, 'offset' => $offset])
                    ->throw()
                    ->json('results', []);

                $details = Http::pool(fn(Pool $pool) => collect($pokemonList)
                    ->map(fn(array $pokemon, int $index) => $pool->as((string) $index)
                        ->connectTimeout(3)
                        ->timeout(10)
                        ->get($pokemon['url']))
                    ->all());

                return collect($pokemonList)
                    ->map(function (array $pokemon, int $index) use ($details): array {
                        $detail = $details[$index]->throw()->json();

                        return [
                            'name' => $detail['name'],
                            'image' => $detail['sprites']['other']['official-artwork']['front_default']
                                ?? $detail['sprites']['front_default']
                                ?? null,
                            'types' => collect($detail['types'])->pluck('type.name')->all(),
                            'height' => $detail['height'],
                            'weight' => $detail['weight'],
                        ];
                    })
                    ->all();
            });
        } catch (Throwable $exception) {
            report($exception);

            return response()->json(['message' => 'Pokémon data is temporarily unavailable. Please try again.'], 502);
        }

        return response()->json($pokemons);
    }
}
