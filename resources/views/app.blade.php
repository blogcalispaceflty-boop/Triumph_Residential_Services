<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        @include('public-head')
        <meta name="csrf-token" content="{{ csrf_token() }}">

        @if (request()->routeIs('home'))
            @php($hero = config('seo.home_hero'))
            <link rel="preload" as="image" type="image/avif" media="(max-width: 639px)" imagesrcset="{{ $hero['mobileAvifSrcSet'] }}" imagesizes="100vw" fetchpriority="high">
            <link rel="preload" as="image" type="image/webp" media="(min-width: 640px)" imagesrcset="{{ $hero['srcSet'] }}" imagesizes="100vw" fetchpriority="high">
        @endif
        <style>
            :root {
                --color-primary: {{ $themeColors['primary'] }};
                --color-secondary: {{ $themeColors['secondary'] }};
                --color-accent: {{ $themeColors['accent'] }};
                --color-background: {{ $themeColors['background'] }};
                --color-heading: {{ $themeColors['heading'] }};
                --color-text: {{ $themeColors['text'] }};
            }
        </style>
        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])

    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>

