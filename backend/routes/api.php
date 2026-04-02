<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\SocialController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\AuthController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/logout', [AuthController::class, 'logout']);

    // Admin
    Route::get('/admin/sellers/pending', [AdminController::class, 'getPendingSellers']);
    Route::post('/admin/sellers/{id}/approve', [AdminController::class, 'approveSeller']);
    Route::post('/admin/sellers/{id}/reject', [AdminController::class, 'rejectSeller']);


    // Produits & Vendeurs
    Route::post('/products', [ProductController::class, 'store']);

    // Social
    Route::post('/products/{id}/like', [SocialController::class, 'toggleLike']);
    Route::post('/products/{id}/comments', [SocialController::class, 'addComment']);

    // Messagerie
    Route::get('/messages/{productId}', [MessageController::class, 'getMessages']);
    Route::post('/messages/{productId}', [MessageController::class, 'sendMessage']);
});

// Routes publiques
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
