<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth;

class EnsureFacialVerified
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Si el usuario está logueado, pero NO ha pasado la cara, y NO está ya en la página de la cara...
        if (Auth::check() && !session('facial_verified') && !$request->routeIs('facial.*')) {
            return redirect()->route('facial.verify');
        }

        return $next($request);
    }
}