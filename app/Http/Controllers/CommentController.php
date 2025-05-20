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
    public function index()
    {
        $comments = Comment::with('user')->get(['id', 'destination_name', 'content', 'created_at', 'user_id']);
        return inertia('Maps/Commentsection', ['comments' => $comments]);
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
        $validated = $request->validate([
            'destination_name' => 'required|string',
            'content' => 'required|string|max:1000',
        ]);
        $comment = Comment::create([
            'destination_name' => $validated['destination_name'],
            'content' => $validated['content'],
            'user_id' => Auth::id(),
        ]);
        $comment->load('user');
        return response()->json(['comment' => $comment], 201);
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
        if (Auth::id() !== $comment->user_id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }
        $comment->delete();
        return response()->json(['success' => true]);
    }

    /**
     * Fetch comments for a specific destination.
     */
    public function fetchComments($destinationName)
    {
        $comments = Comment::with('user')
            ->where('destination_name', $destinationName)
            ->orderBy('created_at', 'desc')
            ->get(['id', 'destination_name', 'content', 'created_at', 'user_id']);
        return response()->json(['comments' => $comments]);
    }
}
