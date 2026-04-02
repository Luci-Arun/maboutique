<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Like;
use App\Models\Comment;
use Illuminate\Http\Request;

class SocialController extends Controller
{
    public function toggleLike(Request $request, $productId)
    {
        $user_id = $request->user()->id;
        
        $existingLike = Like::where('user_id', $user_id)
                            ->where('product_id', $productId)
                            ->first();

        if ($existingLike) {
            $existingLike->delete();
            return response()->json(['message' => 'Like retiré']);
        } else {
            Like::create([
                'user_id' => $user_id,
                'product_id' => $productId
            ]);
            return response()->json(['message' => 'Produit liké']);
        }
    }

    public function addComment(Request $request, $productId)
    {
        $request->validate([
            'content' => 'required|string|max:1000'
        ]);

        $comment = Comment::create([
            'user_id' => $request->user()->id,
            'product_id' => $productId,
            'content' => $request->content
        ]);

        return response()->json($comment, 201);
    }
}
