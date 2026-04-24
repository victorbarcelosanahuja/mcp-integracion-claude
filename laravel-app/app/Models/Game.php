<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Game extends Model
{
    // Esto permite que el controlador use Game::create() con estos campos 
    protected $fillable = ['title', 'url', 'description'];
    public function comments()
{
    return $this->hasMany(Comment::class)->with('user')->latest();
}
}
