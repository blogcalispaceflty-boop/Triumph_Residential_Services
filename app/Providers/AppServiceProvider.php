<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use App\Models\ThemeColor;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\View;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        View::composer('app', function ($view) {

            $theme = Schema::hasTable('theme_colors')
                ? ThemeColor::where('status', 0)
                    ->latest('id')
                    ->first()
                : null;

            // $defaultColors = [
            //     'primary'    => '#B85C3C',
            //     'secondary'  => '#3E4228',
            //     'accent'     => '#CD7A5B',
            //     'background' => '#FBF2E7',
            //     'heading'    => '#46291D',
            //     'text'       => '#312D29',
            // ];

            $defaultColors = config('theme.colors', []);
            $colors = [];

            foreach ($defaultColors as $key => $default) {

                $hex = $theme?->{$key} ?? $default;

                if (!preg_match('/^#[0-9A-Fa-f]{6}$/', $hex)) {
                    $hex = $default;
                }

                $hex = ltrim($hex, '#');

                $colors[$key] = implode(' ', [
                    hexdec(substr($hex, 0, 2)),
                    hexdec(substr($hex, 2, 2)),
                    hexdec(substr($hex, 4, 2)),
                ]);
            }

            $view->with('themeColors', $colors);
        });
    }
    // public function boot(): void
    // {
    //     Vite::prefetch(concurrency: 3);
    // }
}
