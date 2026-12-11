<?php

it('records a public page view after handling the response', function () {
    $this->get('/?source=analytics-check')->assertOk();

    $this->assertDatabaseHas('page_views', [
        'route_name' => 'home',
        'url' => url('/').'/?source=analytics-check',
    ]);
});

it('skips analytics for speculative page requests', function () {
    $this->get('/', ['Sec-Purpose' => 'prefetch'])->assertOk();

    $this->assertDatabaseCount('page_views', 0);
});
