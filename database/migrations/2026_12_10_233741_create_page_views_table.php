<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('page_views', function (Blueprint $table) {
            $table->id();

            $table->string('route_name')->nullable();
            $table->string('url');
            $table->string('page_title')->nullable();

            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();

            $table->string('ip_address')->nullable();
            $table->string('browser_name')->nullable();
            $table->string('device')->nullable();

            $table->string('country')->nullable();
            $table->string('state')->nullable();
            $table->string('city')->nullable();
            $table->string('zip')->nullable();

            $table->timestamps();

            $table->index('route_name');
            $table->index('created_at');
            $table->unique(['route_name', 'ip_address'], 'page_views_unique');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('page_views');
    }
};
