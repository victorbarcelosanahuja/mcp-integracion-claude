<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\CommentController; // <--- Importamos el nuevo controlador
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Support\Facades\Http;
use App\Models\Game;
use Illuminate\Http\Request;

// --- RUTA PÚBLICA ---
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// --- RUTAS PROTEGIDAS (USUARIO NORMAL) ---
Route::middleware(['auth', 'verified', 'facial.verified'])->group(function () {
    
    /**
     * El Dashboard ahora carga los juegos CON sus comentarios y usuarios.
     * Usamos 'with' para evitar que la base de datos trabaje de más (Eager Loading).
     */
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard', [
            'initialGames' => Game::with(['comments.user'])->latest()->get() 
        ]);
    })->name('dashboard');

    /**
     * Ruta para guardar nuevos comentarios.
     * Se dispara desde el formulario de cada juego en el Dashboard.
     */
    Route::post('/comments', [CommentController::class, 'store'])->name('comments.store');

    /**
     * Proxy para la IA de emociones.
     */
    Route::post('/analyze-emotion-proxy', function (Request $request) {
        $response = Http::post('http://ai-service:5000/analyze-emotion', [
            'image' => $request->image
        ]);
        return $response->json();
    });
});

// --- RUTAS DE PERFIL ---
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// --- RUTAS DE ADMINISTRACIÓN ---
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/admin/games', [GameController::class, 'index'])->name('games.index');
    Route::post('/admin/games', [GameController::class, 'store'])->name('games.store');
});

require __DIR__.'/auth.php';