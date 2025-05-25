<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\WishlistController;
use App\Http\Controllers\DestinationController;
use App\Models\Wishlist;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

// Route::middleware([
//     'auth',
//     ValidateSessionWithWorkOS::class,
// ])->group(function () {
    Route::get('/', function () {
        return Inertia::render('welcome');
    })->name('authenticated');

    Route::get('/wander/dashboard', function () {
        return Inertia::render('dashboard');
    });

    Route::get('/history', function () {
        return Inertia::render('history');
    });

    Route::get('/geography', function () {
        return Inertia::render('geography');
    });

    Route::get('/entry/davaocity', function () {
        return Inertia::render('davaocity');
    });

    Route::get('/entry/agusandelnorte', function () {
        return Inertia::render('agusandelnorte');
    });

    Route::get('/entry/surigaodelnorte', function () {
        return Inertia::render('surigaodelnorte');
    });

    Route::get('/destinations',[DestinationController::class, 'destinationIndex']);

    Route::get('survey', function () {
        return Inertia::render('Survey/Survey');
    });

    Route::resource('wishlists', WishlistController::class);
    Route::resource('comments', CommentController::class)->except('index');

    Route::get('/maps', [DestinationController::class, 'mapsIndex']);

    Route::get('/comments/{destination_name}', [CommentController::class, 'index']);
    Route::get('/comments/fetch/{destinationName}', [CommentController::class, 'fetchComments']);
// });


require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
