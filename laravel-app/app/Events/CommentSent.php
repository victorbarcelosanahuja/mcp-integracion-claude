<?php
namespace App\Events;

use App\Models\Comment;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class CommentSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $comment;

    public function __construct(Comment $comment)
    {
        // Cargamos la relación del usuario para saber quién escribe
        $this->comment = $comment->load('user');
    }

    public function broadcastOn(): array
    {
        // Usamos el mismo canal 'lobby' que para los juegos
        return [new Channel('lobby')];
    }
}