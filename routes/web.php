<?php

use App\Http\Controllers\WishlistController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('destinations/', function() {
    return Inertia::render('Destinations/Index');
});

Route::get('destinations/natures/lodestone', function() {
    return Inertia::render('Destinations/Natures/Lodestone');
});

Route::get('destinations/natures', function() {
    return Inertia::render('Destinations/Natures/Index');
});

Route::resource('wishlist', WishlistController::class);

Route::get('maps', function() {
    return Inertia::render('Maps/Index');
});

Route::middleware([
    'auth',
    ValidateSessionWithWorkOS::class,
])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
