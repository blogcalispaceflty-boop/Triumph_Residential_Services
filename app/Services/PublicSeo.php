<?php

namespace App\Services;

use Illuminate\Support\Str;

class PublicSeo
{
    /** @return array{title: string, description: string, keywords: string, canonical: string, image: string, type: string, robots: string} */
    public static function metadata(string $title, string $description, string $path, ?string $image = null, string $type = 'website', bool $index = true, ?string $keywords = null): array
    {
        $site = config('seo.name');
        $image = trim($image ?? '');
        if ($image !== '' && ! Str::startsWith($image, ['https://', 'http://', '/', 'images/', 'storage/'])) {
            $image = 'storage/'.$image;
        }

        $description = html_entity_decode(strip_tags($description), ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return [
            'title' => Str::contains($title, 'Triumph Residential') ? $title : $title.' | '.$site,
            'description' => Str::limit(Str::squish($description), 160),
            'keywords' => trim($keywords ?: (string) config('seo.default_keywords', '')),
            'canonical' => self::url($path),
            'image' => Str::startsWith($image, ['https://', 'http://']) ? $image : self::url($image ?: config('seo.image')),
            'type' => $type,
            'robots' => $index ? 'index, follow' : 'noindex, follow',
        ];
    }

    public static function url(string $path): string
    {
        return rtrim(config('seo.origin'), '/').'/'.ltrim($path, '/');
    }
}
