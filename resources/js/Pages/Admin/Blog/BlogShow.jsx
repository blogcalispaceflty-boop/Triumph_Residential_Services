import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { ArrowLeft } from 'lucide-react';
import {
    Clock,
    Calendar,
    User,
    Eye,
    Heart,
    MessageCircle,
    ArrowRight,
} from "lucide-react";

export default function BlogShow({ blog, category, related, likes, comments, views }) {
    // Parse tags from JSON string
    const tags = typeof blog.tags === 'string' ? JSON.parse(blog.tags) : blog.tags || [];

    // Handle null/empty author data
    const authorName = blog.author_name && blog.author_name !== "No" ? blog.author_name : "Anonymous";
    const authorBio = blog.author_bio || "No biography available";

    // Ensure banner image has full URL
    const bannerImage = blog.banner_image?.startsWith('http')
        ? blog.banner_image
        : `/storage/${blog.banner_image}`;

    return (
        <>
            <AdminLayout>
                <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6">
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center text-text hover:text-heading transition-colors group mb-6"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 19l-7-7m0 0l7-7m-7 7h18"
                            />
                        </svg>
                        Back to Blog
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto p-4 md:p-8">
                    <div className="lg:w-2/3">
                        <div className="bg-white/80 rounded-2xl shadow-2xl overflow-hidden border border-primary/20 ">

                            <div className="relative h-64 md:h-96">
                                <img
                                    src={bannerImage}
                                    alt={blog.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="px-4 py-2 bg-primary text-white font-semibold rounded-full">
                                            {category?.category_name || "Uncategorized"}
                                        </span>
                                    </div>
                                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{blog.title}</h1>
                                    <div className="flex flex-wrap items-center gap-4 text-white/90">
                                        <div className="flex items-center">
                                            <img
                                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${authorName}`}
                                                alt={authorName}
                                                className="w-8 h-8 rounded-full mr-2 border-2 border-white/30"
                                            />
                                            <span>{authorName}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                                strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-1">
                                                <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                                                <path d="M3 10h18"></path>
                                            </svg>
                                            <span>{blog.formatted_date ?? "-"}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                                strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-1">
                                                <path d="M12 6v6l4 2"></path>
                                                <circle cx="12" cy="12" r="10"></circle>
                                            </svg>
                                            <span>{blog.time_ago || '5 min'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-primary/5 rounded-xl">
                                    <div className="flex items-center space-x-4">
                                        <button className="flex items-center px-4 py-2 bg-white text-text rounded-lg hover:bg-primary/5 transition-colors">
                                            {/* <i className="fa-solid fa-eye mr-2"></i> */}
                                            <Eye size={16} className="mr-1" />
                                            {views || 0}
                                        </button>
                                        {/* <button className="flex items-center px-4 py-2 rounded-lg transition-colors bg-white text-text hover:bg-primary/5 ">
                                            <i className="fa-solid fa-heart mr-2"></i> 
                                            {likes || 0}
                                        </button> */}
                                        <button className="flex items-center px-4 py-2 bg-white text-text rounded-lg hover:bg-primary/5 transition-colors">
                                            <MessageCircle size={16} className="mr-1" />   {comments || 0}
                                        </button>
                                        <button className="flex items-center px-4 py-2 bg-white text-text rounded-lg hover:bg-primary/5 transition-colors">
                                            <i className="fa-solid fa-share-nodes mr-2"></i> Share
                                        </button>
                                    </div>
                                    <button className="flex items-center px-4 py-2 rounded-lg transition-colors bg-white text-text hover:bg-primary/5 ">
                                        <i className="fa-solid fa-book-open mr-2"></i> Bookmark
                                    </button>
                                </div>

                                <article className="prose prose-lg max-w-none">
                                    <p className="lead text-xl text-text mb-8">{blog.summary || blog.excerpt}</p>
                                    <div
                                        className="mb-8 text-text "
                                        dangerouslySetInnerHTML={{ __html: blog.content || 'No content available' }}
                                    />
                                    
                                </article>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/3 space-y-8">
                        <div className="sticky top-8 space-y-8">
                            <div className="bg-gradient-to-br from-primary/5 to-white rounded-2xl p-6 border border-primary/20 ">
                                <div className="text-center">
                                    <img
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${authorName}`}
                                        alt={authorName}
                                        className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
                                    />
                                    <h3 className="font-bold text-heading text-xl mb-2">{authorName}</h3>
                                    <p className="text-text text-sm mb-4 font-medium">{blog.author_title || "Blog Author"}</p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-primary/20 ">
                                    <h4 className="font-semibold text-heading mb-2">About the Author</h4>
                                    <p className="text-text text-sm leading-relaxed">{authorBio}</p>
                                </div>
                            </div>

                            {/* Related Articles */}
                            {related && related.length > 0 && (
                                <div className="bg-white border border-primary/20 rounded-2xl p-6 shadow-sm">
                                    <h3 className="font-bold text-text text-lg mb-6 pb-2 border-b border-primary/20 ">Related Articles</h3>
                                    <div className="space-y-6">
                                        {related.map(item => {
                                            const relatedImage = item.banner_image?.startsWith('http')
                                                ? item.banner_image
                                                : `/storage/${item.banner_image}`;

                                            return (
                                                <a
                                                    key={item.id}
                                                    href={`/blogs/${item.id}/show/${item.slug}`}
                                                    className="group flex items-start space-x-4 hover:no-underline"
                                                >
                                                    <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border border-primary/20 ">
                                                        <img
                                                            src={relatedImage}
                                                            alt={item.title}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-semibold text-primary text-sm group-hover:text-primary line-clamp-2 mb-1">
                                                            {item.title}
                                                        </h4>
                                                        <p className="text-xs text-text/70 ">
                                                            {item.formatted_date}
                                                        </p>
                                                        <div className="flex items-center mt-1">
                                                            <span className="text-xs text-primary font-medium">
                                                                Read more →
                                                            </span>
                                                        </div>
                                                    </div>
                                                </a>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}