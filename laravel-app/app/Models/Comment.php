<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    // Añadimos los campos que permitimos guardar de golpe
    protected $fillable = ['body', 'user_id', 'game_id'];

    // Relación con el usuario para saber quién escribió el comentario
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relación con el juego
    public function game()
    {
        return $this->belongsTo(Game::class);
    }
}