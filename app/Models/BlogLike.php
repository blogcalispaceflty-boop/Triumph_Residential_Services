<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BlogLike extends Model
{
    protected $guarded = [];

    /**
     * Blog associated with this like.
     */
    public function blog(): BelongsTo
    {
        return $this->belongsTo(Blog::class);
    }

    /**
     * User who liked the blog.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}