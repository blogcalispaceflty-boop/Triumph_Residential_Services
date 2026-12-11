<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('theme_colors')) {
            return;
        }

        $updated = DB::table('theme_colors')
            ->where('status', 0)
            ->update([
                'primary' => '#2C3951',
                'secondary' => '#E33D4F',
                'updated_at' => now(),
            ]);

        if ($updated === 0) {
            DB::table('theme_colors')->insert([
                ...config('theme.colors', []),
                'name' => 'Default',
                'primary' => '#2C3951',
                'secondary' => '#E33D4F',
                'status' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        if (! Schema::hasTable('theme_colors')) {
            return;
        }

        DB::table('theme_colors')
            ->where('status', 0)
            ->update([
                'primary' => '#143A52',
                'secondary' => '#E03A4A',
                'updated_at' => now(),
            ]);
    }
};
