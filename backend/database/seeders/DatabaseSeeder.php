<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Création de l'Administrateur
        User::create([
            'name' => 'Admin Boss',
            'email' => 'admin@maboutique.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Création d'un Vendeur
        $seller = User::create([
            'name' => 'Vendeur Pro',
            'email' => 'vendeur@maboutique.com',
            'password' => Hash::make('password'),
            'wants_to_be_seller' => true,
            'is_seller_approved' => true,
        ]);

        // Création d'un Acheteur simple
        User::create([
            'name' => 'Acheteur lambda',
            'email' => 'acheteur@maboutique.com',
            'password' => Hash::make('password'),
        ]);

        // Génération de 15 produits associés au vendeur
        Product::factory(15)->create([
            'seller_id' => $seller->id,
        ]);
    }
}
