<?php // <--- ESTO ES IMPRESCINDIBLE

namespace App\Http\Controllers;

use App\Models\Game;
use App\Events\GameAdded; 
use Illuminate\Http\Request;
use Inertia\Inertia;

class GameController extends Controller
{
    public function index() 
    {
        return Inertia::render('Admin/Games');
    }

public function store(Request $request) {
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'url' => 'required|url',
        'description' => 'required',
    ]);

    $game = Game::create($validated);

    // Como dice tu informe, Reverb reduce la latencia enviando esto por WebSocket [cite: 22]
    broadcast(new \App\Events\GameAdded($game))->toOthers();

    return back()->with('message', 'Juego añadido');
}
}