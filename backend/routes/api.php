<?php

use App\Http\Controllers\Api\PokemonController;
use Illuminate\Support\Facades\Route;

Route::middleware('guest')->get('/pokemons', [PokemonController::class, 'index'])->name('pokemons.index');
