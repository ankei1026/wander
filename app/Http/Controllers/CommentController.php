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
        return inertia('Destinations/commentsection', ['comments' => $comments]);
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
        $request->validate([
            'destination_name' => 'required|string',
            'content' => 'required|string',
        ]);

        Comment::create([
            'destination_name' => $request->destination_name,
            'content' => $request->content,
            'user_id' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Comment added successfully.')->withInput();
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
        if ($comment->user_id === auth()->id()) {
            $comment->delete();
            return redirect()->back()->with('success', 'Comment deleted successfully.')->withInput();
        }

        return redirect()->back()->withErrors(['error' => 'You are not authorized to delete this comment.'])->withInput();
    }

    /**
     * Fetch comments for a specific destination.
     */
    public function fetchComments($destinationName)
    {
        $comments = Comment::with('user')
            ->where('destination_name', $destinationName)
            ->get(['id', 'destination_name', 'content', 'created_at', 'user_id']);

        return response()->json($comments);
    }
}
