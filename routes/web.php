<?php

use App\Http\Controllers\Admin\MailLogController;
use App\Http\Controllers\Admin\MailSettingController;
use App\Http\Controllers\Admin\ThemeColorController;
use App\Http\Controllers\BlogAnalyticsController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PageAnalyticsController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PropertyController;
use App\Http\Controllers\PublicLinkController;
use App\Http\Controllers\SitemapController;
use App\Http\Controllers\UserController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home/Index');
})->name('home');

Route::get('/about', fn () => Inertia::render('About/Index'))->name('about');
Route::get('/amenities', fn () => Inertia::render('Amenities/Index'))->name('amenities');
Route::get('/gallery', fn () => Inertia::render('Gallery/Index'))->name('gallery');
Route::get('/contact', fn () => Inertia::render('Contact/Index'))->name('contact');
Route::get('/rental-application', fn () => redirect()->away('https://ersila.com/rental-application'))->name('rental-application');
Route::get('/rental-application', fn() => redirect()->away('https://ersila.com/rental-application'))->name('rental-application');
// Route::get('/blogs', fn () => Inertia::render('Blogs/Index'))->name('blogs');
// ── Public property pages ────────────────────────────
Route::get('/properties', [PropertyController::class, 'publicIndex'])
    ->name('properties.index');
Route::get('/properties/{id}/virtual-tour', [PropertyController::class, 'virtualTour'])
    ->name('properties.virtual-tour');

Route::get('/properties/{property}', [PropertyController::class, 'publicShow'])->name('properties.show');

Route::get('/candidate-screening-guide', function () {
    return Inertia::render('CandidateScreeningGuide');
})->name('candidate.screening.guide');

Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/admin/page-analytics', [PageAnalyticsController::class, 'index'])
        ->name('admin.pagesanalytics');
    Route::get('/admin/page-analytics/{routeName}', [PageAnalyticsController::class, 'single'])
        ->name('admin.page.SingleAnaylisis');
});
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('properties', PropertyController::class);
    Route::resource('public-links', PublicLinkController::class);
    // Route search endpoint - ADD THIS NEW ROUTE
    Route::get('/search-routes', [PublicLinkController::class, 'searchRoute'])
        ->name('public-links.search-routes');
});
Route::middleware('auth')->group(function () {

    Route::post(
        '/admin/public-links/bulk-status',
        [PublicLinkController::class, 'bulkStatus']
    )->name('admin.public-route.bulk-status');
    Route::get('/admin/routes', [PublicLinkController::class, 'listView'])->name('adminroutelist');
    Route::get('/all-routes', [PublicLinkController::class, 'routeList'])->name('routesInformation');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    // Theme Colors CRUD
    Route::resource('theme-colors', ThemeColorController::class)
        ->parameters([
            'theme-colors' => 'themeColor',
        ])
        ->only([
            'index',
            'store',
            'update',
            'destroy',
        ]);

    // Activate Theme
    Route::patch('/theme-colors/{themeColor}/activate', [
        ThemeColorController::class,
        'activate',
    ])->name('theme-colors.activate');
});

Route::post('/contact', [ContactController::class, 'store']);
Route::get('/contacts', [ContactController::class, 'index'])->name('admin.contacts.index');
Route::get('/contacts/{contact}', [ContactController::class, 'show'])->middleware('auth:sanctum');
Route::patch('/contacts/{contact}/status', [ContactController::class, 'updateStatus'])->middleware('auth:sanctum');
Route::delete('/contacts/{contact}', [ContactController::class, 'destroy'])->name('admin.contacts.destroy')->middleware('auth:sanctum');

Route::get('/blogs', [BlogController::class, 'blogListing'])->name('blogs.index');
Route::get('/blog/{id}/showDetail/{slug?}', [BlogController::class, 'showOne'])
    ->name('blog.show');
Route::get('/blogs/load-more', [BlogController::class, 'loadMoreBlogs'])->name('blogs.load-more');

Route::get('/comments/{postId}', [CommentController::class, 'fetch']);
Route::post('/comment', [CommentController::class, 'store'])->name('comments.store');
Route::put('/comments/{id}', [CommentController::class, 'update']);
Route::delete('/comments/{id}', [CommentController::class, 'destroy']);
Route::post('/blog/like', [CommentController::class, 'likestore']);

Route::middleware(['auth'])->group(function () {
    Route::post('/blogs/{blog}/like', [BlogController::class, 'toggleLike'])->name('likes.toggle');
    Route::post('/blogs/{blog}/comments', [BlogController::class, 'storeComment'])->name('comments.store');
    Route::delete('/comments/{comment}', [BlogController::class, 'deleteComment'])->name('comments.destroy');
});

Route::prefix('admin')->name('admin.')->middleware(['auth', 'verified'])->group(function () {
    Route::resource('users', UserController::class);
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified', 'admin'])
    ->name('dashboard');
// web.php
Route::middleware(['auth', 'admin'])->group(function () {

    Route::get('/admin/single-blog-analytics/{blogid}', [BlogAnalyticsController::class, 'SingleAnaylisis'])->name('admin.blog.SingleAnaylisis');
    Route::get('/admin/blog-analytics', [BlogAnalyticsController::class, 'index'])->name('admin.blogsanalytics');

    // blogs
    Route::get('/admin/blogs', [BlogController::class, 'index'])->name('admin.blogs.index');
    Route::get('/blogs/{id}/show/{slug?}', [BlogController::class, 'show'])
        ->name('admin.blog.show');

    Route::get('/blogs/{id}/edit/{slug?}', [BlogController::class, 'edit'])->name('admin.blog.edit');
    Route::put('/blogs/{id}', [BlogController::class, 'update'])->name('admin.blog.update');

    Route::delete('/blogs/{id}', [BlogController::class, 'destroy'])->name('admin.blog.destroy');
    Route::delete('/blog-images/{id}', [BlogController::class, 'deleteImage'])->name('admin.blog.image.delete');

    Route::get('/blogs/create', [BlogController::class, 'create'])->name('admin.blog.create');

    Route::post('/blogs', [BlogController::class, 'store'])->name('admin.blog.store');
    Route::get('/createPost', function () {
        // dd(Blog_category::all());
        return Inertia::render('Admin/Blog/create', [
            'categories' => null,
            'users' => User::select('id', 'name', 'email')->get(),
        ]);
        // return Inertia::render('Admin/Blog/create');
    })->name('createPost');
    // blogs
});

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    // …existing admin routes…

    Route::get('/mail-settings', [MailSettingController::class, 'index'])->name('mail-settings.index');
    Route::patch('/mail-settings', [MailSettingController::class, 'update'])->name('mail-settings.update');

    Route::get('/mail-logs', [MailLogController::class, 'index'])->name('mail-logs.index');
    Route::delete('/mail-logs/{mailLog}', [MailLogController::class, 'destroy'])->name('mail-logs.destroy');
});

// ── Property Operations (Parent + Sub pages) ────────────────────────
Route::prefix('property-operations')->name('property-operations.')->group(function () {
    // Parent landing page
    Route::get('/', fn () => Inertia::render('PropertyOperations/Index'))->name('index');

    // Sub pages
    Route::get('/marketing', fn () => Inertia::render('PropertyOperations/Marketing'))->name('marketing');
    Route::get('/tenant-screening', fn () => Inertia::render('PropertyOperations/TenantScreening'))->name('tenant-screening');
    Route::get('/leasing', fn () => Inertia::render('PropertyOperations/Leasing'))->name('leasing');
    Route::get('/rent-collection', fn () => Inertia::render('PropertyOperations/RentCollection'))->name('rent-collection');
    Route::get('/emergency-services', fn () => Inertia::render('PropertyOperations/EmergencyServices'))->name('emergency-services');
    Route::get('/maintenance', fn () => Inertia::render('PropertyOperations/Maintenance'))->name('maintenance');
});

// ── Regulatory Compliance (Parent + Sub pages) ──────────────────────
Route::prefix('regulatory-compliance')->name('regulatory-compliance.')->group(function () {
    // Parent landing page
    Route::get('/', fn () => Inertia::render('RegulatoryCompliance/Index'))->name('index');

    // Sub pages
    Route::get('/lihtc', fn () => Inertia::render('RegulatoryCompliance/LIHTC'))->name('lihtc');
    Route::get('/section-8', fn () => Inertia::render('RegulatoryCompliance/Section8'))->name('section-8');
    Route::get('/home-funds', fn () => Inertia::render('RegulatoryCompliance/HomeFunds'))->name('home-funds');
});

// ── Legal Pages ─────────────────────────────────────────────────────
Route::get('/PrivacyPolicy', fn () => Inertia::render('Legal/PrivacyPolicy'))->name('privacy.policy');
Route::get('/CCPACompliance', fn () => Inertia::render('Legal/CCPACompliance'))->name('ccpa.compliance');
Route::get('/terms', fn () => Inertia::render('Legal/Terms'))->name('terms');

foreach ([
    '/services-2' => '/services',
    '/contact-us' => '/contact',
    '/stay-in-touch' => '/contact',
    '/marketing' => '/property-operations/marketing',
    '/tenant-screening' => '/property-operations/tenant-screening',
    '/leasing' => '/property-operations/leasing',
    '/rent-collection' => '/property-operations/rent-collection',
    '/low-income-housing-tax-credit' => '/regulatory-compliance/lihtc',
    '/housing-choice-voucher-program-section-8' => '/regulatory-compliance/section-8',
    '/home-funds' => '/regulatory-compliance/home-funds',
] as $oldPath => $newPath) {
    Route::permanentRedirect($oldPath, $newPath);
}
Route::get('/services', function () {
    return Inertia::render('Services');
})->name('services');
Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');

require __DIR__.'/auth.php';
