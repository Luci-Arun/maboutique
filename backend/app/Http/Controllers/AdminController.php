<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function getPendingSellers(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Accès refusé'], 403);
        }

        $pending = User::where('wants_to_be_seller', true)
                       ->where('is_seller_approved', false)
                       ->get();

        return response()->json($pending);
    }

    public function approveSeller(Request $request, $id)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Accès refusé'], 403);
        }

        $user = User::findOrFail($id);
        $user->is_seller = true;
        $user->is_seller_approved = true;
        $user->save();

        return response()->json(['message' => 'Vendeur approuvé avec succès', 'user' => $user]);
    }
}
