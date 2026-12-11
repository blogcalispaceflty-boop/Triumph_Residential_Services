<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BlogImage extends Model
{
    use HasFactory;

    protected $fillable = [
        'blog_id',
        'image_path',
        'alt_text',
        'order',
        'is_featured'
    ];

    // Relationships
    public function blog()
    {
        return $this->belongsTo(Blog::class);
    }

    // Accessor
    public function getImageUrlAttribute()
    {
        return asset('storage/' . $this->image_path);
    }
}