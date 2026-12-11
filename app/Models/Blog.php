<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Support\Facades\Auth;

class Blog extends Model
{
    use HasFactory, SoftDeletes;

    protected $guarded = [];

    protected $casts = [
        'tags' => 'array',
        'published_at' => 'datetime',
    ];

    protected $appends = ['featured_image_url', 'gallery_images'];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function images()
    {
        return $this->hasMany(BlogImage::class)->orderBy('order');
    }

    // Accessors
    protected function featuredImageUrl(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->featured_image
                ? asset('storage/' . $this->featured_image)
                : asset('images/default-blog.jpg'),
        );
    }

    protected function galleryImages(): Attribute
    {
        return Attribute::make(
            get: fn() => $this->images->map(function ($image) {
                return [
                    'id' => $image->id,
                    'url' => asset('storage/' . $image->image_path),
                    'path' => $image->image_path,
                    'alt_text' => $image->alt_text,
                    'order' => $image->order,
                    'is_featured' => $image->is_featured,
                ];
            }),
        );
    }

    // Methods
    public function incrementViews()
    {
        $this->increment('views');
    }

    public function getRelatedBlogs($limit = 3)
    {
        return self::where('category', $this->category)
            ->where('id', '!=', $this->id)
            ->where('status', 'published')
            ->limit($limit)
            ->get();
    }

    public function likes()
    {
        return $this->morphMany(Like::class, 'likeable');
    }

    public function comments()
    {
        return $this->hasMany(Comment::class)->whereNull('parent_id')->with('replies');
    }

    public function approvedComments()
    {
        return $this->hasMany(Comment::class)
            ->whereNull('parent_id')
            ->where('is_approved', true)
            ->with('replies');
    }

    // Check if user liked this blog
    public function isLikedByUser($userId = null)
    {
        if (!$userId) {
            $userId = Auth::id();
        }

        return $this->likes()->where('user_id', $userId)->exists();
    }

    // Get likes count
    public function likesCount()
    {
        return $this->likes()->count();
    }

    // Get comments count
    public function commentsCount()
    {
        return $this->approvedComments()->count();
    }
}
