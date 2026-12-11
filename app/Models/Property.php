<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    use HasFactory;

    protected $guarded = [];
    protected $casts = [
        'gallery_photos' => 'array',
        'starting_rent'  => 'decimal:2',
        'virtual_tours'  => 'array',
    ];

    // Helper: amenities as array
    public function getAmenitiesArrayAttribute(): array
    {
        return $this->amenities
            ? array_map('trim', explode(',', $this->amenities))
            : [];
    }
}