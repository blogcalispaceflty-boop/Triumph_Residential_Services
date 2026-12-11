<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\Comment;
use App\Models\Like;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class PublicBlogController extends Controller
{
    // Show all published blogs
    public function index()
    {
        $blogs = Blog::with(['user', 'images'])
            ->where('status', 'published')
            ->orderBy('published_at', 'desc')
            ->paginate(12);
        
        return Inertia::render('Blogs/Public/Index', [
            'blogs' => $blogs,
            'categories' => Blog::distinct()->pluck('category')
        ]);
    }

    // Show single blog with comments
    public function show($slug)
    {
        $user = Auth::user();

        $blog = Blog::with(['user', 'images', 'approvedComments.user'])
            ->where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();
        
        // Increment views
        $blog->incrementViews();
        
        $relatedBlogs = Blog::where('category', $blog->category)
            ->where('id', '!=', $blog->id)
            ->where('status', 'published')
            ->limit(3)
            ->get();
        
        $userLiked = $user ? $blog->isLikedByUser($user->id) : false;

        return Inertia::render('Blogs/Public/Show', [
            'blog' => $blog,
            'relatedBlogs' => $relatedBlogs,
            'userLiked' => $userLiked,
            'likesCount' => $blog->likesCount(),
            'commentsCount' => $blog->commentsCount(),
            'auth' => ['user' => $user] // Make sure auth user is passed
        ]);
    }

    // Handle like/unlike - FIXED for Inertia
    public function toggleLike(Request $request, Blog $blog)
    {
        $user = $request->user();
        
        if (!$user) {
            return redirect()->route('login');
        }
        
        $liked = $blog->isLikedByUser($user->id);
        
        if ($liked) {
            $blog->likes()->where('user_id', $user->id)->delete();
            $liked = false;
        } else {
            $blog->likes()->create(['user_id' => $user->id]);
            $liked = true;
        }
        
        // For Inertia, you need to return props
        return back()->with([
            'likeUpdate' => [
                'liked' => $liked,
                'likes_count' => $blog->likesCount()
            ]
        ]);
    }

    // Store comment - FIXED for Inertia
    public function storeComment(Request $request, Blog $blog)
    {
      
        $request->validate([
            'content' => 'required|string|min:3|max:1000',
            'parent_id' => 'nullable|exists:comments,id'
        ]);
        
        $user = $request->user();
        
        if (!$user) {
            return redirect()->route('login');
        }
        
        $comment = Comment::create([
            'user_id' => $user->id,
            'blog_id' => $blog->id,
            'parent_id' => $request->parent_id,
            'content' => $request->content,
            'is_approved' => true
        ]);
        
        // Load the comment with user relationship
        $comment->load('user');
        
        // Return updated blog with comments
        return back()->with([
            'message' => 'Comment added successfully',
            'commentAdded' => true
        ]);
    }

    // Delete comment - FIXED for Inertia
    public function deleteComment(Request $request, Comment $comment)
    {
        $user = Auth::user();
        
        if (!$user) {
            return redirect()->route('login');
        }
        
        // Check if user owns the comment or is admin
        if ($comment->user_id !== $user->id && !$user->is_admin) {
            abort(403, 'Unauthorized');
        }
        
        $comment->delete();
        
        return back()->with([
            'message' => 'Comment deleted successfully',
            'commentDeleted' => true
        ]);
    }

    // Toggle comment like - FIXED for Inertia
    public function toggleCommentLike(Request $request, Comment $comment)
    {
        $user = $request->user();
        
        if (!$user) {
            return redirect()->route('login');
        }
        
        $liked = $comment->isLikedByUser($user->id);
        
        if ($liked) {
            $comment->likes()->where('user_id', $user->id)->delete();
            $liked = false;
        } else {
            $comment->likes()->create(['user_id' => $user->id]);
            $liked = true;
        }
        
        return back()->with([
            'commentLikeUpdate' => [
                'liked' => $liked,
                'likes_count' => $comment->likesCount()
            ]
        ]);
    }

    // Search blogs
    public function search(Request $request)
    {
        $query = $request->input('q');
        
        $blogs = Blog::with(['user', 'images'])
            ->where('status', 'published')
            ->where(function($q) use ($query) {
                $q->where('title', 'LIKE', "%{$query}%")
                  ->orWhere('content', 'LIKE', "%{$query}%")
                  ->orWhere('excerpt', 'LIKE', "%{$query}%")
                  ->orWhere('category', 'LIKE', "%{$query}%");
            })
            ->orderBy('published_at', 'desc')
            ->paginate(12);
        
        return Inertia::render('Blogs/Public/Index', [
            'blogs' => $blogs,
            'searchQuery' => $query,
            'categories' => Blog::distinct()->pluck('category')
        ]);
    }

    // Blogs by category
    public function category($category)
    {
        $blogs = Blog::with(['user', 'images'])
            ->where('status', 'published')
            ->where('category', $category)
            ->orderBy('published_at', 'desc')
            ->paginate(12);
        
        return Inertia::render('Blogs/Public/Category', [
            'blogs' => $blogs,
            'category' => $category
        ]);
    }
}