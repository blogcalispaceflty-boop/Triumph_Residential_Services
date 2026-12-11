<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->enum('status', ['Available', 'Unavailable', 'Maintenance'])->default('Available');
            $table->decimal('starting_rent', 10, 2)->nullable();
            $table->string('neighborhood')->nullable();
            $table->string('leasing_contact');
            $table->string('street_address');
            $table->text('description');
            $table->text('amenities')->nullable(); // comma separated
            $table->string('website_url')->nullable(); //  NEW optional field
            $table->string('cover_photo')->nullable();
            $table->json('gallery_photos')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};