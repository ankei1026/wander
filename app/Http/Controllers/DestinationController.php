<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use Illuminate\Http\Request;
use Inertia\Inertia;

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
        return inertia('Destinations/Index', ['destinations' => $destinations]);
    }
}
