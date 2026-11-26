<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdoptionApplication extends Model
{
    protected $fillable = [
        'petName',
        'applicantName',
        'housingType',
        'date',
        'status',
        'instruction',
    ];

    protected $casts = [
        'id' => 'string',
    ];
}