<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pet extends Model
{
    protected $fillable = [
        'name',
        'category',
        'breed',
        'gender',
        'age',
        'matchPercentage',
        'shelterLocation',
        'shelterName',
        'story',
        'isVaccinated',
        'isSterilized',
        'stock',
        'imageUrl',
    ];

    protected $casts = [
        'id' => 'string',
        'matchPercentage' => 'integer',
        'isVaccinated' => 'boolean',
        'isSterilized' => 'boolean',
        'stock' => 'integer',
    ];
}