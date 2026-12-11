<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('theme_colors', function (Blueprint $table) {
            $table->id();

            $table->string('name');
            $table->string('primary', 7);
            $table->string('secondary', 7);
            $table->string('accent', 7);
            $table->string('background', 7);
            $table->string('heading', 7);
            $table->string('text', 7);

            // 0 = Active, 1 = Inactive
            $table->unsignedTinyInteger('status')
                ->default(0)
                ->index();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('theme_colors');
    }
};