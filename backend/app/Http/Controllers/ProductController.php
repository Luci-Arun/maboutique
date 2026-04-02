<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with(['seller', 'likes', 'comments'])->get();
        return response()->json($products);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
        ]);

        $user = $request->user();

        if (!$user->is_seller || !$user->is_seller_approved) {
            return response()->json(['message' => 'Non autorisé. Vous devez être un vendeur validé.'], 403);
        }

        $product = Product::create([
            'seller_id' => $user->id,
            'title' => $request->title,
            'description' => $request->description,
            'price' => $request->price,
        ]);

        return response()->json($product, 201);
    }

    public function show($id)
    {
        $product = Product::with(['seller', 'comments.user'])->findOrFail($id);
        $likesCount = $product->likes()->count();
        
        return response()->json([
            'product' => $product,
            'likes' => $likesCount
        ]);
    }
}
