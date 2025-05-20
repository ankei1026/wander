<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use App\Models\Wishlist;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DestinationController extends Controller
{

    public function mapsIndex()
    {
        $destinations = Destination::all();
        return inertia('Maps/Index', ['destinations' => $destinations]);
    }

    public function destinationIndex()
    {
        $destinations = Destination::all();

        $mostWishlistedData = Wishlist::select('destination_name', DB::raw('COUNT(*) as wish_count'))
            ->groupBy('destination_name')
            ->orderByDesc('wish_count')
            ->orderBy(DB::raw('MAX(updated_at)'), 'desc')
            ->take(4)
            ->get();

        // Extract just the names
        $mostWishlistedNames = $mostWishlistedData->pluck('destination_name')->toArray();

        // Fetch the Destination models and map them in the correct order
        $mostWishlisted = Destination::whereIn('name', $mostWishlistedNames)->get()
            ->sortBy(function ($dest) use ($mostWishlistedNames) {
                return array_search($dest->name, $mostWishlistedNames);
            })
            ->values(); // Reset keys for JSON serialization

        return inertia('Destinations/Index', [
            'destinations' => $destinations,
            'mostWishlisted' => $mostWishlisted,
        ]);
    }
}
