@php
    $seo = $page['props']['seo'] ?? null;
    $origin = rtrim(config('seo.origin', 'https://triumphresidential.com'), '/');
    $siteName = config('seo.name', 'Triumph Residential Services');
    $legalName = config('seo.legal_name', 'Triumph Residential Services, Inc.');
@endphp
<title inertia="title">{{ $seo['title'] ?? $siteName }}</title>
<meta name="author" content="{{ $legalName }}">
<meta name="theme-color" content="#2C3951">
<meta inertia="robots" name="robots" content="{{ $seo['robots'] ?? 'noindex, follow' }}">
@if ($seo)
    <meta inertia="description" name="description" content="{{ $seo['description'] }}">
    @if (! empty($seo['keywords']))
        <meta inertia="keywords" name="keywords" content="{{ $seo['keywords'] }}">
    @endif
    <link inertia="canonical" rel="canonical" href="{{ $seo['canonical'] }}">
    <meta property="og:locale" content="en_US">
    <meta inertia="og:title" property="og:title" content="{{ $seo['title'] }}">
    <meta inertia="og:description" property="og:description" content="{{ $seo['description'] }}">
    <meta inertia="og:type" property="og:type" content="{{ $seo['type'] }}">
    <meta inertia="og:url" property="og:url" content="{{ $seo['canonical'] }}">
    <meta inertia="og:image" property="og:image" content="{{ $seo['image'] }}">
    <meta inertia="og:site_name" property="og:site_name" content="{{ $siteName }}">
    <meta inertia="twitter:card" name="twitter:card" content="summary_large_image">
    <meta inertia="twitter:title" name="twitter:title" content="{{ $seo['title'] }}">
    <meta inertia="twitter:description" name="twitter:description" content="{{ $seo['description'] }}">
    <meta inertia="twitter:image" name="twitter:image" content="{{ $seo['image'] }}">
@endif
@if (request()->routeIs('home'))
    <script type="application/ld+json">{!! json_encode([
        '@context' => 'https://schema.org',
        '@graph' => [
            [
                '@type' => ['Organization', 'RealEstateAgent'],
                '@id' => $origin.'/#organization',
                'name' => $siteName,
                'legalName' => $legalName,
                'url' => $origin.'/',
                'logo' => $origin.'/triumph-logo.png',
                'image' => $origin.config('seo.image', '/images/hero/Home1.webp'),
                'description' => 'Affordable apartment communities, resident portal services, property operations, and affordable housing regulatory compliance (LIHTC, Section 8, HOME Funds) in Los Angeles, California.',
                'telephone' => '+1-213-252-4444',
                'email' => 'info@triumphresidential.com',
                'address' => [
                    '@type' => 'PostalAddress',
                    'streetAddress' => '631 S Olive St Suite 600',
                    'addressLocality' => 'Los Angeles',
                    'addressRegion' => 'CA',
                    'postalCode' => '90014',
                    'addressCountry' => 'US',
                ],
                'areaServed' => [
                    '@type' => 'City',
                    'name' => 'Los Angeles',
                ],
                'openingHoursSpecification' => [
                    '@type' => 'OpeningHoursSpecification',
                    'dayOfWeek' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    'opens' => '09:00',
                    'closes' => '17:00',
                ],
            ],
            [
                '@type' => 'WebSite',
                '@id' => $origin.'/#website',
                'url' => $origin.'/',
                'name' => $siteName,
                'publisher' => ['@id' => $origin.'/#organization'],
                'inLanguage' => 'en-US',
            ],
        ],
    ], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES) !!}</script>
@endif
<link rel="icon" type="image/png" sizes="48x48" href="{{ asset('favicon-48.png') }}">
<link rel="apple-touch-icon" href="{{ asset('favicon.png') }}?v=5">
