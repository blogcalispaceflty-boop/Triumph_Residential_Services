<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\Property;
use App\Services\PublicSeo;
use Illuminate\Http\Response;
use XMLWriter;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $xml = new XMLWriter;
        $xml->openMemory();
        $xml->startDocument('1.0', 'UTF-8');
        $xml->startElementNs(null, 'urlset', 'http://www.sitemaps.org/schemas/sitemap/0.9');

        $add = function (string $path, ?string $lastmod = null, string $changefreq = 'weekly', string $priority = '0.8') use ($xml): void {
            $xml->startElement('url');
            $xml->writeElement('loc', PublicSeo::url($path));
            if ($lastmod !== null) {
                $xml->writeElement('lastmod', $lastmod);
            }
            $xml->writeElement('changefreq', $changefreq);
            $xml->writeElement('priority', $priority);
            $xml->endElement();
        };

        $today = now()->toAtomString();

        foreach (array_keys(config('seo.pages')) as $name) {
            $priority = match (true) {
                $name === 'home' => '1.0',
                in_array($name, ['properties.index', 'services', 'about', 'contact'], true) => '0.9',
                in_array($name, ['privacy.policy', 'ccpa.compliance', 'terms'], true) => '0.3',
                default => '0.7',
            };
            $changefreq = in_array($name, ['privacy.policy', 'ccpa.compliance', 'terms'], true) ? 'yearly' : 'weekly';
            $add(route($name, [], false), $today, $changefreq, $priority);
        }

        foreach (Property::query()->where('status', 'Available')->lazyById() as $property) {
            $add(
                route('properties.show', $property, false),
                $property->updated_at?->toAtomString() ?? $today,
                'weekly',
                '0.9',
            );
        }

        foreach (Blog::query()->where('status', 'published')->lazyById() as $blog) {
            $add(
                route('blog.show', ['id' => $blog->id, 'slug' => $blog->slug], false),
                $blog->updated_at?->toAtomString() ?? $today,
                'monthly',
                '0.7',
            );
        }

        $xml->endDocument();

        return response($xml->outputMemory(), 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
