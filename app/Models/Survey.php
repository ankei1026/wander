<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Survey extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'travelerType',
        'ageGroup',
        'destinationCategory',
        'visitedSurigao',
        'entryPoint',
        'travelFrequency',
        'usedRecommender',
        'recommenderDetails',
        'responses',
        'functional_responses',
        'compatibility_responses',
        'performance_responses',
        'portability_responses',
        'reliability_responses',
        'security_responses',
        'usability_responses',
        'comments',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
