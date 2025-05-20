<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Wishlist extends Model
{
    /** @use HasFactory<\Database\Factories\WishlistFactory> */
    use HasFactory;

    protected $fillable = [
        'id',
        'destination_name',
        'image',
        'municipality',
        'reviews',
        'user_id',
    ];

    // Define the relationship as a method
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
