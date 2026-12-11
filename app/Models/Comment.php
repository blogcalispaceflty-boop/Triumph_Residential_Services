<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class Comment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'blog_id',
        'parent_id',
        'content',
        'is_approved'
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function blog()
    {
        return $this->belongsTo(Blog::class);
    }

    public function parent()
    {
        return $this->belongsTo(Comment::class, 'parent_id');
    }

    public function replies()
    {
        return $this->hasMany(Comment::class, 'parent_id')->with('replies');
    }

    public function likes()
    {
        return $this->morphMany(Like::class, 'likeable');
    }

    // // Check if user liked this comment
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
}