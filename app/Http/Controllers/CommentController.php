<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\Comment;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index($destination_name)
    {
        $user = Auth::user();

        $comments = Comment::where('user_id', $user->id)->get(['id', 'content', 'destination_name']);
        // Get authenticated user

        $comments = Comment::where('user_id', $user->id)->get();;

        return inertia('Destinations/Natures/Lodestone', [
            'comments' => $comments,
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
            'destination_name' => 'required|string',
            'content' => 'required|string',
        ]);

        $fields['user_id'] = auth()->id();

        $comments = Comment::create($fields);

        return redirect()->back()->with('success', 'Comment added successfully.');
    }


    /**
     * Display the specified resource.
     */
    public function show(Comment $comment)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Comment $comment)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Comment $comment)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Comment $comment)
    {
        //
    }
}
