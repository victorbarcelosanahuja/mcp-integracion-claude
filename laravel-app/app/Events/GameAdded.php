<?php

namespace App\Events;

use App\Models\Game;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast; // Importante para que viaje por Reverb
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class GameAdded implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * El objeto del juego que queremos enviar a los usuarios.
     */
    public $game;

    /**
     * Create a new event instance.
     */
    public function __construct(Game $game)
    {
        $this->game = $game;
    }

    /**
     * Determinamos el canal de comunicación. 
     * Usamos un canal público para que todos los conectados reciban la noticia.
     */
    public function broadcastOn(): array
    {
        // Tal como indica tu informe, un canal público permite que cualquier 
        // usuario conectado escuche sin autenticación extra inicial.
        return [
            new Channel('lobby'),
        ];
    }

    /**
     * Opcional: Nombre del evento que escuchará el frontend (Echo).
     */
    public function broadcastAs(): string
    {
        return 'game.created';
    }
}