<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\Contact;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index()
    {
        $stats = [
            'totalUsers' => User::count(),
            'totalBlogs' => Blog::count(),
            'totalContacts' => Contact::count(),
            'totalComments' => class_exists(\App\Models\BlogComment::class)
                ? \App\Models\BlogComment::count()
                : 0,
        ];

        $recentContacts = Contact::query()
            ->latest()
            ->take(5)
            ->get([
                'id',
                'name',
                'email',
                'phone',
                'subject',
                'created_at',
            ]);

        $recentBlogs = Blog::query()
            ->latest()
            ->take(5)
            ->get([
                'id',
                'title',
                'slug',
                'status',
                'views',
                'created_at',
            ]);

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentContacts' => $recentContacts,
            'recentBlogs' => $recentBlogs,
        ]);
    }
}