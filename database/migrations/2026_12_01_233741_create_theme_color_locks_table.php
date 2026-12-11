<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    public function up(): void
    {
        Schema::create('theme_color_locks', function (Blueprint $table) {
            $table->unsignedTinyInteger('id')->primary();
        });

        DB::transaction(function () {

            DB::table('theme_color_locks')->insert(['id' => 1]);

            $defaultColors = config('theme.colors', []);

            $keep = DB::table('theme_colors')
                ->where('status', 0)
                ->orderByDesc('id')
                ->first()
                ?? DB::table('theme_colors')
                    ->orderByDesc('id')
                    ->first();

            if (!$keep) {

                DB::table('theme_colors')->insert([
                    ...$defaultColors,
                    'status' => 0,
                    'name'=>'Default',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

            } else {

                DB::table('theme_colors')
                    ->where('id', '!=', $keep->id)
                    ->update(['status' => 1]);

                DB::table('theme_colors')
                    ->where('id', $keep->id)
                    ->update(['status' => 0]);
            }
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('theme_color_locks');
    }
};
