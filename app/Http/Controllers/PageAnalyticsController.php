<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PageAnalyticsController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/PageAnalytics', $this->buildData() + [
            'IsModal'   => false,
            'routeName' => null,
        ]);
    }

    public function single($routeName)
    {
        return Inertia::render('Admin/PageAnalytics', $this->buildData($routeName) + [
            'IsModal'   => true,
            'routeName' => $routeName,
        ]);
    }

    private function buildData(?string $routeName = null): array
    {
        $q = fn() => tap(DB::table('page_views'), function ($query) use ($routeName) {
            if ($routeName) $query->where('route_name', $routeName);
        });

        $totalViews = $q()
            ->selectRaw('COUNT(DISTINCT CONCAT(route_name, "-", ip_address)) as total')
            ->value('total');

        $uniqueVisitors = $q()->distinct('ip_address')->count('ip_address');
        $loggedInUsers  = $q()->whereNotNull('user_id')->distinct('user_id')->count('user_id');

        $avgViewsPerDay = $q()
            ->selectRaw('COUNT(DISTINCT CONCAT(route_name, "-", ip_address, "-", DATE(created_at))) / COUNT(DISTINCT DATE(created_at)) as avg_views')
            ->value('avg_views');

        $viewsOverTime = $q()
            ->selectRaw('DATE(created_at) as date, COUNT(DISTINCT CONCAT(route_name, "-", ip_address)) as views')
            ->where('created_at', '>=', now()->subDays(30))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        $viewsByDevice = $q()
            ->selectRaw('device, COUNT(DISTINCT CONCAT(route_name, "-", ip_address)) as count')
            ->groupBy('device')
            ->get();

        $viewsByBrowser = $q()
            ->selectRaw('browser_name, COUNT(DISTINCT CONCAT(route_name, "-", ip_address)) as count')
            ->groupBy('browser_name')
            ->get();

        $topCountries = $q()
            ->selectRaw('country, COUNT(DISTINCT CONCAT(route_name, "-", ip_address)) as views')
            ->whereNotNull('country')
            ->groupBy('country')
            ->orderByDesc('views')
            ->limit(5)
            ->get();

        // $topPages = $q()
        //     ->selectRaw('route_name, COUNT(DISTINCT CONCAT(route_name, "-", ip_address)) as views')
        //     ->whereNotNull('route_name')
        //     ->groupBy('route_name')
        //     ->orderByDesc('views')
        //     ->get();            // no limit
        $topPages = $q()
            ->selectRaw('route_name, COUNT(DISTINCT CONCAT(route_name, "-", ip_address)) as views')
            ->whereNotNull('route_name')
            ->groupBy('route_name')
            ->orderByDesc('views')
            ->get()
            ->map(function ($p) {
                // route_name ORIGINAL rahega (properties.index)
                // display_name naya hoga (Properties)
                $p->display_name = ucfirst(explode('.', $p->route_name)[0]);
                return $p;
            });

        return [
            'totalViews'     => $totalViews ?? 0,
            'uniqueVisitors' => $uniqueVisitors,
            'loggedInUsers'  => $loggedInUsers,
            'avgViewsPerDay' => round($avgViewsPerDay ?? 0, 2),
            'viewsOverTime'  => $viewsOverTime,
            'viewsByDevice'  => $viewsByDevice,
            'viewsByBrowser' => $viewsByBrowser,
            'topCountries'   => $topCountries,
            'topPages'       => $topPages,
            'allTopPages'   => $topPages,
        ];
    }
}
