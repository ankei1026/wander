<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\Wishlist;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Check if user is authenticated
        if (!Auth::check()) {
            return inertia('Wishlists/Index', [
                'wishlists' => [],
                'message' => 'Sign in to view your wishlist.'
            ]);
        }

        // Get authenticated user
        $user = Auth::user();

        $wishlists = Wishlist::where('user_id', $user->id)->get(['id', 'destination_name', 'image', 'municipality', 'reviews']);

        // Retrieve wishlists for the user based on workos_id
        $wishlists = Wishlist::where('user_id', $user->id)->get();

        return inertia('Wishlists/Index', [
            'wishlists' => $wishlists,
            'message' => session('success') ?? null
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $fields = $request->validate([
            'destination_name' => ['required'],
            'reviews' => ['required'],
            'municipality' => ['required'],
            'image' => ['required'],
        ]);

        $fields['user_id'] = auth()->id();

        // Prevent duplicate wishlist entries for the same user and destination
        $exists = Wishlist::where('user_id', $fields['user_id'])
            ->where('destination_name', $fields['destination_name'])
            ->exists();

        if ($exists) {
            return redirect()->route('wishlists.index')->with('success', 'Already in your wishlist.');
        }

        $wishlist = Wishlist::create($fields);

        return redirect()->route('wishlists.index')->with('success', 'Added to wishlist!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Wishlist $wishlist)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Wishlist $wishlist)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Wishlist $wishlist)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Wishlist $wishlist)
    {
        $wishlist->delete();

        return redirect()->route('wishlists.index')->with('success', 'Wishlist item removed successfully.');
    }
}
