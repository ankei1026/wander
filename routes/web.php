<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\WishlistController;
use App\Http\Controllers\SurveyController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

Route::middleware([
    'auth',
    ValidateSessionWithWorkOS::class,
])->group(function () {
    Route::get('/', function () {
        return Inertia::render('welcome');
    })->name('authenticated');

    Route::get('/wander/dashboard', function () {
        return Inertia::render('dashboard');
    });

    Route::get('destinations/', function () {
        return Inertia::render('Destinations/Index');
    });

    Route::get('destinations/natures', function () {
        return Inertia::render('Destinations/Natures/Index');
    });

    Route::get('destinations/natures/lodestone', function () {
        return Inertia::render('Destinations/Natures/Lodestone');
    });

    Route::get('destinations/natures/enchanted', function () {
        return Inertia::render('Destinations/Natures/Enchanted');
    });

    Route::get('destinations/industrial-tourism', function () {
        return Inertia::render('Destinations/Industrial-Tourism/Index');
    });

    Route::get('destinations/industrial-tourism/amparitas-integrated-nature-park', function () {
        return Inertia::render('Destinations/Industrial-Tourism/Amparitas-Integrated-Nature-Park');
    });

    Route::get('destinations/customs-and-traditions', function () {
        return Inertia::render('Destinations/Customs-And-Traditions/Index');
    });

    Route::get('destinations/health-and-wellness', function () {
        return Inertia::render('Destinations/Health-And-Wellness/Index');
    });

    Route::get('destinations/recreational-facilities', function () {
        return Inertia::render('Destinations/Recreational-Facilities/Index');
    });

    Route::get('survey', function() {
        return Inertia::render('Survey/Survey');
    });

    Route::resource('wishlists', WishlistController::class);
    Route::resource('comments', CommentController::class)->except('index');
    Route::resource('surveys', SurveyController::class)->except('index');

    Route::get('maps', function () {
        return Inertia::render('Maps/Index');
    });

    Route::get('/comments/{destination_name}', [CommentController::class, 'index']);
    Route::get('/comments/fetch/{destinationName}', [CommentController::class, 'fetchComments']);
});


require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
