<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Events\CommentSent;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'game_id' => 'required|exists:games,id',
            'body' => 'required|string|max:1000',
        ]);

        $comment = Comment::create([
            'body' => $validated['body'],
            'game_id' => $validated['game_id'],
            'user_id' => auth()->id(),
        ]);

        // Disparamos el evento para Reverb
        broadcast(new CommentSent($comment))->toOthers();

        return back();
    }
}