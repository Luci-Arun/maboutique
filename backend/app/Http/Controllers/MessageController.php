<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\Product;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function getMessages(Request $request, $productId)
    {
        $user_id = $request->user()->id;
        $product = Product::findOrFail($productId);
        
        // Logique : soit on est l'acheteur et on contacte le vendeur, soit on est le vendeur
        $other_user_id = ($user_id === $product->seller_id) ? $request->query('buyer_id') : $product->seller_id;

        $messages = Message::where('product_id', $productId)
            ->where(function ($query) use ($user_id, $other_user_id) {
                $query->where('sender_id', $user_id)->where('receiver_id', $other_user_id)
                      ->orWhere('sender_id', $other_user_id)->where('receiver_id', $user_id);
            })
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json($messages);
    }

    public function sendMessage(Request $request, $productId)
    {
        $request->validate([
            'content' => 'required|string',
            'receiver_id' => 'required|exists:users,id'
        ]);

        $message = Message::create([
            'product_id' => $productId,
            'sender_id' => $request->user()->id,
            'receiver_id' => $request->receiver_id,
            'content' => $request->content
        ]);

        return response()->json($message, 201);
    }
}
