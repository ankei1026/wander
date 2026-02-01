<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Destination extends Model
{
    protected $fillable = [
        'types_of_attraction',
        'name',
        'municipality',
        'image',
        'image_source',
        'description',
        'latitude',
        'longitude',
        'reviews',
    ];
}
