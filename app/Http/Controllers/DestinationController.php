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
        $destinations = Destination::all()->map(function ($destination) {
            // Ensure all needed attributes are present
            return [
                'id' => $destination->id,
                'types_of_attraction' => $destination->types_of_attraction,
                'name' => $destination->name,
                'municipality' => $destination->municipality,
                'description' => $destination->description,
                'image' => $destination->image,
                'image_url' => $destination->image_url, // From accessor
                'display_image' => $destination->display_image, // From accessor
                'image_source' => $destination->image_source,
                'latitude' => $destination->latitude,
                'longitude' => $destination->longitude,
                'reviews' => $destination->reviews,
            ];
        });
        
        return inertia('Maps/Index', ['destinations' => $destinations]);
    }

    public function destinationIndex()
    {
        $destinations = Destination::all()->map(function ($destination) {
            return [
                'id' => $destination->id,
                'types_of_attraction' => $destination->types_of_attraction,
                'name' => $destination->name,
                'municipality' => $destination->municipality,
                'description' => $destination->description,
                'image' => $destination->image,
                'image_url' => $destination->image_url,
                'display_image' => $destination->display_image,
                'image_source' => $destination->image_source,
                'latitude' => $destination->latitude,
                'longitude' => $destination->longitude,
                'reviews' => $destination->reviews,
            ];
        });

        $mostWishlistedData = Wishlist::select('destination_name', DB::raw('COUNT(*) as wish_count'))
            ->groupBy('destination_name')
            ->orderByDesc('wish_count')
            ->orderBy(DB::raw('MAX(updated_at)'), 'desc')
            ->take(4)
            ->get();

        $mostWishlistedNames = $mostWishlistedData->pluck('destination_name')->toArray();

        $mostWishlisted = Destination::whereIn('name', $mostWishlistedNames)->get()
            ->sortBy(function ($dest) use ($mostWishlistedNames) {
                return array_search($dest->name, $mostWishlistedNames);
            })
            ->map(function ($destination) {
                return [
                    'id' => $destination->id,
                    'types_of_attraction' => $destination->types_of_attraction,
                    'name' => $destination->name,
                    'municipality' => $destination->municipality,
                    'description' => $destination->description,
                    'image' => $destination->image,
                    'image_url' => $destination->image_url,
                    'display_image' => $destination->display_image,
                    'image_source' => $destination->image_source,
                    'latitude' => $destination->latitude,
                    'longitude' => $destination->longitude,
                    'reviews' => $destination->reviews,
                ];
            })
            ->values();

        return inertia('Destinations/Index', [
            'destinations' => $destinations,
            'mostWishlisted' => $mostWishlisted,
        ]);
    }
}