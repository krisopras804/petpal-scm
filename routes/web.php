<?php

use App\Http\Controllers\AdoptionApplicationController;
use Illuminate\Support\Facades\Route;

Route::get('/', [AdoptionApplicationController::class, 'index'])->name('home');
Route::post('/adoptions', [AdoptionApplicationController::class, 'store'])->name('adoptions.store');
Route::delete('/adoptions/{adoptionApplication}', [AdoptionApplicationController::class, 'destroy'])->name('adoptions.destroy');