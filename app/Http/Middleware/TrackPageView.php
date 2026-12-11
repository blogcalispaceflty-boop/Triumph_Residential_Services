<?php

namespace App\Http\Middleware;

use App\Models\PageView;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Jenssegers\Agent\Agent;
use Stevebauman\Location\Facades\Location;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

use function Illuminate\Support\defer;

class TrackPageView
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);
        $route = $request->route();

        if (
            ! $route ||
            ! $request->isMethod('GET') ||
            $request->is('admin', 'admin/*', 'api', 'api/*') ||
            ! $response->isSuccessful()
        ) {
            return $response;
        }

        $isInertia = $request->header('X-Inertia') === 'true';
        $purpose = strtolower($request->header('Purpose', '').' '.$request->header('Sec-Purpose', ''));

        if (
            str_contains($purpose, 'prefetch') ||
            $request->headers->has('X-Inertia-Partial-Component') ||
            ($request->ajax() && ! $isInertia)
        ) {
            return $response;
        }

        $isHtml = str_starts_with((string) $response->headers->get('Content-Type'), 'text/html');

        if (! $isHtml && (! $isInertia || $response->headers->get('X-Inertia') !== 'true')) {
            return $response;
        }

        $routeName = $route->getName() ?? $request->path();
        defer(fn () => $this->record($request, $routeName));

        return $response;
    }

    private function record(Request $request, string $routeName): void
    {
        try {
            $agent = new Agent;
            $userAgent = $request->userAgent() ?? '';
            $agent->setUserAgent($userAgent);

            if ($agent->isRobot()) {
                return;
            }

            $ip = $request->ip();
            $location = $this->getLocation($ip);

            PageView::create([
                'route_name' => $routeName,
                'ip_address' => $ip.'_'.$userAgent,
                'url' => $request->fullUrl(),
                'page_title' => $routeName,
                'user_id' => $request->user()?->getAuthIdentifier(),
                'browser_name' => $agent->browser(),
                'device' => $agent->device() ?: 'Desktop',
                'country' => $location['country'] ?? null,
                'state' => $location['state'] ?? null,
                'city' => $location['city'] ?? null,
                'zip' => $location['zip'] ?? null,
            ]);
        } catch (Throwable $exception) {
            Log::error('Page view tracking failed.', [
                'route' => $routeName,
                'exception' => $exception,
            ]);
        }
    }

    private function getLocation(?string $ip): array
    {
        if (! filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return [];
        }

        try {
            return Cache::remember('page-view:geo:'.$ip, now()->addDays(7), function () use ($ip) {
                $position = Location::get($ip);

                if (! $position) {
                    return [];
                }

                return [
                    'country' => $position->countryName,
                    'state' => $position->regionName,
                    'city' => $position->cityName,
                    'zip' => $position->zipCode,
                ];
            });
        } catch (Throwable $exception) {
            Log::warning('Page view location lookup failed.', [
                'exception_type' => $exception::class,
            ]);

            return [];
        }
    }
}
