<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mail_settings', function (Blueprint $table) {
            $table->id();
            $table->boolean('status')->default(1);          // 0 = off, 1 = on
            $table->json('send_mails')->nullable();         // array of admin emails
            $table->timestamps();
        });

        // Seed default row
        DB::table('mail_settings')->insert([
            'status'     => 1,
            'send_mails' => json_encode([]),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('mail_settings');
    }
};