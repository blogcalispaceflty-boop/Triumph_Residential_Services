<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mail_logs', function (Blueprint $table) {
            $table->id();
            $table->string('mail_type')->nullable();        // ContactFormMail, UserConfirmation, etc.
            $table->string('status');                       // success | error | disabled
            $table->text('message')->nullable();            // error msg / success note
            $table->string('from')->nullable();
            $table->string('to')->nullable();
            $table->string('subject')->nullable();
            $table->string('contact_id')->nullable();       // optional link to contacts
            $table->timestamps();

            $table->index(['status', 'created_at']);
            $table->index('mail_type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('mail_logs');
    }
};