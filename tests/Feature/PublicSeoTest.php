<?php

use App\Models\Blog;
use App\Models\Property;
use App\Models\User;

it('renders branded metadata in the initial public HTML', function () {
    $this->get('/about?utm_source=example')
        ->assertOk()
        ->assertSee('<title inertia="title">About Us | Los Angeles Affordable Housing &amp; Property Management | Triumph Residential Services</title>', false)
        ->assertSee('rel="canonical" href="https://triumphresidential.com/about"', false)
        ->assertSee('property="og:image" content="https://triumphresidential.com/images/hero/Home1.webp"', false);
});

it('preserves the canonical page number on paginated listings', function () {
    $this->get('/properties?page=2&utm_source=example')
        ->assertOk()
        ->assertSee('rel="canonical" href="https://triumphresidential.com/properties?page=2"', false);
});

it('uses the sitemap to announce canonical and published public URLs', function () {
    $user = User::factory()->create();
    $published = Blog::query()->create([
        'user_id' => $user->id,
        'title' => 'Leasing Guide',
        'slug' => 'leasing-guide',
        'content' => 'Article content.',
        'status' => 'published',
    ]);
    $draft = Blog::query()->create([
        'user_id' => $user->id,
        'title' => 'Private Draft',
        'slug' => 'private-draft',
        'content' => 'Draft content.',
        'status' => 'draft',
    ]);
    $fields = [
        'name' => 'Test Apartments',
        'leasing_contact' => '(213) 252-4444',
        'street_address' => 'Test Street',
        'description' => 'Test apartment description.',
    ];
    $available = Property::query()->create([...$fields, 'status' => 'Available']);
    $unavailable = Property::query()->create([...$fields, 'status' => 'Unavailable']);

    $response = $this->get('/sitemap.xml');

    $response->assertOk()
        ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
        ->assertSee('<loc>https://triumphresidential.com/services</loc>', false)
        ->assertSee("<loc>https://triumphresidential.com/properties/{$available->id}</loc>", false)
        ->assertSee("<loc>https://triumphresidential.com/blog/{$published->id}/showDetail/leasing-guide</loc>", false)
        ->assertDontSee("/properties/{$unavailable->id}</loc>", false)
        ->assertDontSee("/blog/{$draft->id}/showDetail/", false)
        ->assertDontSee('/login</loc>', false);
});

it('permanently redirects old public URLs to their replacements', function (string $old, string $new) {
    $this->get($old)
        ->assertStatus(301)
        ->assertRedirect($new);
})->with([
    ['/services-2', '/services'],
    ['/contact-us/', '/contact'],
    ['/marketing/', '/property-operations/marketing'],
]);

it('returns a not found response for an unpublished article', function () {
    $user = User::factory()->create();
    $draft = Blog::query()->create([
        'user_id' => $user->id,
        'title' => 'Private Draft',
        'slug' => 'private-draft',
        'content' => 'Draft content.',
        'status' => 'draft',
    ]);

    $this->get("/blog/{$draft->id}/showDetail/private-draft")->assertNotFound();
});

it('preloads the matching responsive hero on the homepage', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('media="(max-width: 639px)" imagesrcset="/images/hero/properties/gateway-city-lights-360p.avif 360w', false)
        ->assertSee('media="(min-width: 640px)" imagesrcset="/images/hero/properties/gateway-city-lights-640.webp 640w', false);
});
