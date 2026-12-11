<?php

namespace Database\Seeders;

use App\Models\User;
use Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\ThemeColor;
use Illuminate\Support\Facades\DB;


class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'admin@gmail.com',
            'password'=>Hash::make('12345678'),
            'role'=>'admin'
        ]);
   
        /*
        |--------------------------------------------------------------------------
        | Default Color Themes
        |--------------------------------------------------------------------------
        |
        | 0 = Active
        | 1 = Inactive
        |
        */

        $themes = [
            // 01 — Royal Blue & Cool Gray
            [
                'name'       => 'Royal Blue & Cool Gray',
                'primary'    => '#325F82',
                'secondary'  => '#4A8AB5',
                'accent'     => '#D6A36A',
                'background' => '#F4F8FB',
                'heading'    => '#1A1A2E',
                'text'       => '#64748B',
                'status'     => 1,
            ],
            // 02 — Forest Green & Ivory
            [
                'name'       => 'Forest Green & Ivory',
                'primary'    => '#284D3C',
                'secondary'  => '#718C65',
                'accent'     => '#D5BD86',
                'background' => '#F7F6EF',
                'heading'    => '#20382C',
                'text'       => '#59665D',
                'status'     => 1,
            ],
            // 03 — Butter Yellow & Ivory
            [
                'name'       => 'Butter Yellow & Ivory',
                'primary'    => '#92721E',
                'secondary'  => '#B89B50',
                'accent'     => '#F5D76E',
                'background' => '#FFFBEF',
                'heading'    => '#393422',
                'text'       => '#6D6550',
                'status'     => 1,
            ],
            // 04 — Warm Charcoal & Copper Amber

            [
                'name'       => 'Warm Charcoal & Copper Amber',
                'primary'    => '#34352F',
                'secondary'  => '#A69A5C',
                'accent'     => '#E9C36C',
                'background' => '#FCF7F0',
                'heading'    => '#292B25',
                'text'       => '#696A60',
                'status'     => 1,
            ],
            // 05 — Indigo Slate
            [
                'name'       => 'Indigo Slate',
                'primary'    => '#4338CA',
                'secondary'  => '#64748B',
                'accent'     => '#A5B4FC',
                'background' => '#F5F7FC',
                'heading'    => '#1E1B4B',
                'text'       => '#475569',
                'status'     => 1,
            ],
            // 06 — Refined Navy & Cyan Teal
            [
                'name'       => 'Refined Navy & Cyan Teal',
                'primary'    => '#16324F',
                'secondary'  => '#0F766E',
                'accent'     => '#22D3EE',
                'background' => '#F0F8FA',
                'heading'    => '#102A43',
                'text'       => '#486581',
                'status'     => 1,
            ],
        ];

        /*
        |--------------------------------------------------------------------------
        | Insert Themes With Transaction & Row Lock
        |--------------------------------------------------------------------------
        */

        DB::transaction(function () use ($themes) {

            $lock = DB::table('theme_color_locks')
                ->where('id', 1)
                ->lockForUpdate()
                ->first();

            if (!$lock) {
                throw new \RuntimeException(
                    'Theme lock row is missing. Run migrations first.'
                );
            }

            foreach ($themes as $theme) {

                ThemeColor::firstOrCreate(
                    [
                        'name' => $theme['name'],
                    ],
                    $theme
                );
            }

            /*
            |--------------------------------------------------------------------------
            | Ensure At Least One Active Theme
            |--------------------------------------------------------------------------
            */

            $hasActiveTheme = ThemeColor::where('status', 0)
                ->exists();

            if (!$hasActiveTheme) {

                $defaultTheme = ThemeColor::firstOrCreate(
                    [
                        'name' => 'Default',
                    ],
                    [
                        'primary'    => '#325F82',
                        'secondary'  => '#4A8AB5',
                        'accent'     => '#D6A36A',
                        'background' => '#F4F8FB',
                        'heading'    => '#1A1A2E',
                        'text'       => '#64748B',
                        'status'     => 0,
                    ]
                );

                $defaultTheme->update([
                    'status' => 0,
                ]);
            }

        }, 3);

        $this->command->info(
            'Admin user and 6 predefined color themes seeded successfully.'
        );
    }
}

