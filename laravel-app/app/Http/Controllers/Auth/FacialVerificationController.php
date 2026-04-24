<?php
namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class FacialVerificationController extends Controller
{
    public function show() {
        return Inertia::render('Auth/FacialVerify');
    }

    public function verify(Request $request) {
        $request->validate([
            'live_image' => 'required|string',
            'document_image' => 'required|string',
        ]);

        try {
            $response = Http::timeout(120)->post(env('FACIAL_SERVICE_URL'), [
                'img1' => $request->document_image,
                'img2' => $request->live_image,
            ]);

            if ($response->successful() && $response->json('verified') === true) {
                session(['facial_verified' => true]);
                return redirect()->intended('/dashboard');
            }
            return back()->withErrors(['facial' => 'Los rostros no coinciden.']);
        } catch (\Exception $e) {
            return back()->withErrors(['facial' => 'La IA no responde.']);
        }
    }
}