<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\WishlistController;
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

    Route::get('destinations/natures/enchanted-river', function () {
        return Inertia::render('Destinations/Natures/Enchanted');
    });

    Route::get('destinations/natures/rock-island', function () {
        return Inertia::render('Destinations/Natures/Rock-Island');
    });

    Route::get('/destinations/natures/japanese-rock-formation', function () {
        return Inertia::render('Destinations/Natures/Japanese-Rock');
    });

    Route::get('/destinations/natures/britania-group-of-islets', function () {
        return Inertia::render('Destinations/Natures/Britania-Island');
    });

    Route::get('destinations/natures/vanishing-island', function () {
        return Inertia::render('Destinations/Natures/Vanishing-Island');
    });

    Route::get('/destinations/natures/cagwait-white-sand-beach', function () {
        return Inertia::render('Destinations/Natures/Cagwait-White-Sand-Beach');
    });

    Route::get('/destinations/natures/tinuy-an-falls', function () {
        return Inertia::render('Destinations/Natures/Tinuyan-Falls');
    });

    Route::get('/destinations/natures/green-falls', function () {
        return Inertia::render('Destinations/Natures/Green-Falls');
    });

    Route::get('/destinations/natures/lubcon-falls', function () {
        return Inertia::render('Destinations/Natures/Lubcon-Falls');
    });

    Route::get('/destinations/natures/laswitan-lagoon', function () {
        return Inertia::render('Destinations/Natures/Laswitan-Lagoon');
    });

    Route::get('/destinations/natures/magkawas-falls-and-green-paradise', function () {
        return Inertia::render('Destinations/Natures/Magkawas-Falls');
    });

    Route::get('/destinations/natures/lanuza-marine-park-and-sanctuary', function () {
        return Inertia::render('Destinations/Natures/Lanuza-Marine-Park-and-Sanctuary');
    });

    Route::get('/destinations/natures/libtong-cove', function () {
        return Inertia::render('Destinations/Natures/Libtong-Cove');
    });

    Route::get('destinations/industrial-tourism', function () {
        return Inertia::render('Destinations/Industrial-Tourism/Index');
    });

    Route::get('/destinations/industrial-tourism/amparitas-integrated-nature-park', function () {
        return Inertia::render('Destinations/Industrial-Tourism/Amparitas-Intergrated-Nature-Park');
    });

    Route::get('destinations/customs-and-traditions', function () {
        return Inertia::render('Destinations/Customs-And-Traditions/Index');
    });

    Route::get('destinations/health-and-wellness/kubo-kafe', function () {
        return Inertia::render('Destinations/Customs-And-Traditions/Kubo-Cafe');
    });

    Route::get('destinations/health-and-wellness', function () {
        return Inertia::render('Destinations/Health-And-Wellness/Index');
    });

    Route::get('destinations/health-and-wellness/malinawa-cool-spring', function () {
        return Inertia::render('Destinations/Health-And-Wellness/Malinawa-Cool-Spring');
    });

    Route::get('destinations/recreational-facilities', function () {
        return Inertia::render('Destinations/Recreational-Facilities/Index');
    });

    Route::get('destinations/recreational-facilities/harip-ocean-side-beach', function () {
        return Inertia::render('Destinations/Recreational-Facilities/Harip-Ocean-Beach');
    });

    Route::get('survey', function () {
        return Inertia::render('Survey/Survey');
    });

    Route::resource('wishlists', WishlistController::class);
    Route::resource('comments', CommentController::class)->except('index');

    Route::get('maps', function () {
        return Inertia::render('Maps/Index');
    });

    Route::get('/comments/{destination_name}', [CommentController::class, 'index']);
    Route::get('/comments/fetch/{destinationName}', [CommentController::class, 'fetchComments']);
});


require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
