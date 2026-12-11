<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            // SEO fields
            $table->string('meta_title')->nullable()->after('website_url');
            $table->text('meta_description')->nullable()->after('meta_title');
            $table->string('meta_keywords')->nullable()->after('meta_description');

            // Virtual tour fields
            $table->json('virtual_tours')->nullable()->after('meta_keywords');
            $table->string('virtual_link')->nullable()->after('virtual_tours');
            $table->string('button_text')->nullable()->after('virtual_link');
        });
    }

    public function down(): void
    {
        Schema::table('properties', function (Blueprint $table) {
            $table->dropColumn([
                'meta_title',
                'meta_description',
                'meta_keywords',
                'virtual_tours',
                'virtual_link',
                'button_text',
            ]);
        });
    }
};