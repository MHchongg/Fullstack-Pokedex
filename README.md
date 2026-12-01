# Fieldnotes Pokédex

A small full stack Pokédex built with a Laravel JSON API and a Next.js frontend. Laravel fetches and combines Pokémon data from PokeAPI; the browser only calls the Laravel API.

## Requirements

- PHP 8.3 or newer and Composer
- Node.js 20.9 or newer and npm

## Backend setup

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

The API is available at `http://localhost:8000`. No database setup is needed. The backend uses Laravel's file cache to keep PokeAPI responses for one hour. `FRONTEND_URL` controls the allowed browser origin (default `http://localhost:3000`); `POKEAPI_BASE_URL` defaults to `https://pokeapi.co/api/v2`.

## Frontend setup

In another terminal:

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Set `NEXT_PUBLIC_API_URL` in `frontend/.env.local` if the Laravel API is hosted at a different address.

## API

### `GET /api/pokemons`

Returns a JSON array of Pokémon for the requested page. Each item contains `name`, `image` (official artwork, with the default sprite as a fallback), `types`, `height`, and `weight`.

| Query parameter | Default | Rules |
| --- | ---: | --- |
| `page` | `1` | Positive integer; pages are one-based |
| `limit` | `12` | Integer from 1 through 100 |

Laravel calculates PokeAPI's offset as `(page - 1) * limit`, retrieves the page, and fetches the detail records concurrently. Successful responses are cached for one hour. Invalid values return `422`; PokeAPI failures return `502` with a JSON error message.

Example:

```bash
curl 'http://localhost:8000/api/pokemons?page=1&limit=2'
```

```json
[
  {
    "name": "bulbasaur",
    "image": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    "types": ["grass", "poison"],
    "height": 7,
    "weight": 69
  }
]
```

The frontend searches the Pokémon loaded so far by name and loads additional pages with the button below the list.
