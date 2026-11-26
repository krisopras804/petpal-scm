<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pets', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category');
            $table->string('breed');
            $table->string('gender');
            $table->string('age');
            $table->integer('matchPercentage')->default(90);
            $table->string('shelterLocation');
            $table->string('shelterName');
            $table->text('story');
            $table->boolean('isVaccinated')->default(false);
            $table->boolean('isSterilized')->default(false);
            $table->integer('stock')->default(1);
            $table->string('imageUrl');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pets');
    }
};