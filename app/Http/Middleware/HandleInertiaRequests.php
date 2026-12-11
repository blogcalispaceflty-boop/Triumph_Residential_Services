<?php

namespace App\Http\Middleware;

use App\Models\PublicLink;
use App\Services\PublicSeo;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'seo' => function () use ($request): ?array {
                $name = $request->route()?->getName();
                $page = config('seo.pages')[$name] ?? null;
                if ($page === null) {
                    return null;
                }

                $pageNumber = filter_var($request->query('page'), FILTER_VALIDATE_INT);
                $pagination = in_array($name, ['properties.index', 'blogs.index'], true) && $pageNumber > 1
                    ? ['page' => $pageNumber]
                    : [];

                return PublicSeo::metadata($page[0], $page[1], route($name, $pagination, false), null, 'website', true, $page[2] ?? null);
            },
            'auth' => [
                'user' => $request->user(),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'message' => fn () => $request->session()->get('message'),
            ],

            // Public Navigation Links
            'publicLinks' => fn () => PublicLink::query()
                ->where('status', 1)
                ->orderBy('id', 'asc')
                ->get([
                    'id',
                    'label',
                    'url',
                    'route_name',
                ])
                ->map(function ($link) {

                    $url = $link->url;

                    if (empty($url) && $link->route_name) {
                        try {
                            $url = route($link->route_name, [], false);
                        } catch (\Exception $e) {
                            return null;
                        }
                    }

                    // Allow only internal website URLs
                    if (
                        ! is_string($url) ||
                        ! str_starts_with($url, '/') ||
                        str_starts_with($url, '//') ||
                        str_contains($url, '\\') ||
                        preg_match('/[\x00-\x1F\x7F]/', $url)
                    ) {
                        return null;
                    }

                    return [
                        'id' => $link->id,
                        'label' => $link->label,
                        'url' => $url,
                        'route_name' => $link->route_name,
                    ];
                })
                ->filter()
                ->values()
                ->toArray(),

        ];
    }
}
