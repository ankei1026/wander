<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Destination extends Model
{
    protected $table = 'destinations';
    
    protected $fillable = [
        'types_of_attraction',
        'name',
        'municipality',
        'reviews',
        'description',
        'image_source',
        'latitude',
        'longitude',
        'image',
    ];

    /**
     * Get the full URL for the uploaded image from storage
     */
    public function getImageUrlAttribute(): ?string
    {
        if ($this->image) {
            // Generate full URL to the storage
            return asset('storage/' . $this->image);
        }
        return null;
    }

    /**
     * Get the display image (prioritize uploaded image over external source)
     */
    public function getDisplayImageAttribute(): ?string
    {
        return $this->image_url ?? $this->image_source;
    }

    /**
     * The accessors to append to the model's array form
     */
    protected $appends = ['image_url', 'display_image'];
}