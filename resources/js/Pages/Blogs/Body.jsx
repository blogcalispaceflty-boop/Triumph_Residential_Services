import React, { useEffect, useState } from "react";
import { router, usePage } from "@inertiajs/react";
import { Search, X, Calendar, MessageCircle, Heart, Loader2, SlidersHorizontal, Plus, RotateCcw, Lock, ArrowUpRight, ChevronRight, BookOpen } from "lucide-react";
import BlogCard from "@/Components/Blog/BlogCard";
import CommentBox from "@/Components/Blog/Comment";
import { createPortal } from "react-dom";

function LeafCorner() {
    return (
        <svg aria-hidden="true" viewBox="0 0 180 120" className="bottom-0 right-0 w-32 pointer-events-none absolute -z-10">
            <path className="fill-secondary/40" d="M0 120C65 115 105 65 180 0V120Z" />
            <path className="fill-accent/30" d="M60 120C105 100 145 85 180 45V120Z" />
            <path className="stroke-primary/50" fill="none" strokeWidth="1.5" d="M105 112Q135 75 166 30" />
            <path className="fill-primary/40" d="M131 82Q105 46 142 30Q153 63 131 82ZM144 65Q158 35 178 40Q174 67 144 65Z" />
        </svg>
    );
}

function DiamondLine() {
    return (
        <svg aria-hidden="true" viewBox="0 0 320 16" className="mt-3 h-4 max-w-xs text-primary/50 w-full" fill="none" stroke="currentColor">
            <path d="M0 8H154M166 8H320M160 2L166 8L160 14L154 8Z" />
        </svg>
    );
}

export const LoginPromptModal = ({ isOpen, onClose, onLogin }) => {
    if (!isOpen || typeof document === "undefined") return null;

    return createPortal(
        <div
            className="inset-0 bg-heading/65 p-4 backdrop-blur-md fixed z-[999999] flex items-center justify-center"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}>
            <div className="max-w-md border-heading/10 bg-background p-7 shadow-2xl relative isolate w-full overflow-hidden rounded-[28px] border text-center">
                <LeafCorner />
                <div className="mb-5 h-14 w-14 bg-primary/10 mx-auto flex items-center justify-center rounded-full">
                    <Lock className="h-6 w-6 text-primary" />
                </div>
                <p className="mb-2 text-xs font-semibold text-primary tracking-[0.2em] uppercase">Member Access</p>
                <h3 className="font-serif text-2xl font-bold text-heading">Login Required</h3>
                <p className="mb-7 mt-3 max-w-sm text-sm leading-6 text-text mx-auto">Please login to like or comment on articles.</p>
                <div className="gap-3 sm:flex-row flex flex-col justify-center">
                    <button
                        type="button"
                        onClick={onLogin}
                        className="h-11 gap-2 bg-primary px-6 text-xs font-semibold tracking-wider text-background hover:bg-heading inline-flex items-center justify-center rounded-full uppercase transition">
                        <ArrowUpRight className="h-4 w-4" />
                        Go to Login
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="h-11 border-heading/15 px-6 text-xs font-semibold tracking-wider text-text hover:border-primary hover:text-primary rounded-full border uppercase transition">
                        Cancel
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    );
};
const CommentModal = ({ isOpen, onClose, blog, onAddComment, isLoggedIn }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [comments, setComments] = useState([]);

    useEffect(() => {
        if (isOpen) {
            setComments(Array.isArray(blog?.comments) ? blog.comments : []);
        }
    }, [isOpen, blog]);

    const handleSubmitComment = async (event, commentText) => {
        if (event?.preventDefault) event.preventDefault();
        if (!commentText?.trim() || !isLoggedIn) return;

        setIsSubmitting(true);

        try {
            const newComment = {
                id: Date.now(),
                user: { name: "You", avatar: null },
                content: commentText.trim(),
                created_at: new Date().toISOString(),
                likes: 0,
            };

            await onAddComment?.(blog.id, commentText.trim());
            setComments((current) => [newComment, ...current]);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLikeComment = (commentId) => {
        if (!isLoggedIn) return;

        setComments((current) => current.map((comment) => (comment.id === commentId ? { ...comment, likes: (comment.likes || 0) + 1 } : comment)));
    };

    if (!isOpen || !blog) return null;

    return createPortal(
        <div className="inset-0 bg-heading/60 p-3 backdrop-blur-sm fixed z-[70] flex items-center justify-center">
            <div className="max-w-2xl border-heading/10 bg-white shadow-2xl flex max-h-[88vh] w-full flex-col overflow-hidden rounded-[28px] border">
                <div className="border-heading/10 bg-background px-5 py-4 flex items-center justify-between border-b">
                    <div className="min-w-0">
                        <p className="mb-1 font-semibold text-primary text-[10px] tracking-[0.2em] uppercase">Discussion</p>
                        <h3 className="font-serif text-xl font-bold text-heading">Comments</h3>
                        <p className="mt-1 text-xs text-text truncate">{blog.title}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close comments"
                        className="h-9 w-9 border-heading/10 text-text hover:border-primary hover:text-primary flex items-center justify-center rounded-full border transition">
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="p-5 overflow-y-auto">
                    <CommentBox postId={blog.id} onSubmit={handleSubmitComment} isSubmitting={isSubmitting} />

                    {comments.length > 0 && (
                        <div className="mt-5 space-y-3">
                            {comments.map((comment) => (
                                <div key={comment.id} className="rounded-xl border-heading/10 bg-accent/10 p-4 border">
                                    <div className="gap-4 flex items-start justify-between">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-heading">{comment.user?.name || comment.user_name || "User"}</p>
                                            <p className="mt-2 text-sm leading-6 text-text break-words">{comment.content || comment.comment}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleLikeComment(comment.id)}
                                            aria-label="Like comment"
                                            className="gap-1.5 border-heading/10 px-2.5 py-1.5 text-xs text-text hover:border-primary hover:text-primary flex shrink-0 items-center rounded-full border transition">
                                            <Heart className="h-3 w-3" />
                                            {comment.likes || 0}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {comments.length === 0 && <p className="py-8 text-sm text-text text-center">No comments yet. Start the conversation.</p>}
                </div>

                <div className="border-heading/10 bg-background px-5 py-3 flex items-center justify-between border-t">
                    <span className="gap-2 text-xs text-text flex items-center">
                        <MessageCircle className="h-4 w-4" />
                        {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
                    </span>
                    <button
                        type="button"
                        onClick={onClose}
                        className="h-9 border-heading/15 px-5 text-xs font-semibold tracking-wider text-text hover:border-primary hover:text-primary rounded-full border uppercase transition">
                        Close
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    );
};

export default function Body() {
    const { props } = usePage();
    const auth = props.auth;
    const isLoggedIn = Boolean(auth?.user);

    const blogs = props.blogs || [];
    const categories = props.categories || [];
    const filters = props.filters || { search: "", category: "all" };
    const pagination = props.pagination || {
        current_page: 1,
        has_more_pages: false,
    };

    const [searchQuery, setSearchQuery] = useState(filters.search || "");
    const [selectedCategory, setSelectedCategory] = useState(filters.category || "all");
    const [filteredBlogs, setFilteredBlogs] = useState(blogs);
    const [currentPage, setCurrentPage] = useState(pagination.current_page || 1);
    const [hasMore, setHasMore] = useState(Boolean(pagination.has_more_pages));
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [selectedBlog, setSelectedBlog] = useState(null);
    const [showCommentModal, setShowCommentModal] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);

        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        setFilteredBlogs(blogs);
        setSearchQuery(filters.search || "");
        setSelectedCategory(filters.category || "all");
        setCurrentPage(pagination.current_page || 1);
        setHasMore(Boolean(pagination.has_more_pages));
    }, [blogs, filters, pagination]);

    const applyFilters = (search, category) => {
        router.get(
            route("blogs.index"),
            {
                search: search || null,
                category: category !== "all" ? category : null,
                page: 1,
            },
            {
                preserveScroll: true,
                preserveState: true,
                replace: true,
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
            },
        );
    };

    useEffect(() => {
        if (searchQuery === (filters.search || "")) return;

        const timeout = setTimeout(() => {
            applyFilters(searchQuery, selectedCategory);
        }, 500);

        return () => clearTimeout(timeout);
    }, [searchQuery]);

    const handleCategoryFilter = (categoryId) => {
        setSelectedCategory(categoryId);
        applyFilters(searchQuery, categoryId);
        setShowAllCategories(false);
    };

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedCategory("all");
        setShowAllCategories(false);
        applyFilters("", "all");
    };

    const handleLoadMore = async () => {
        if (!hasMore || isLoadingMore) return;

        setIsLoadingMore(true);

        try {
            const nextPage = currentPage + 1;
            const params = new URLSearchParams({
                page: String(nextPage),
                search: searchQuery,
                category: selectedCategory !== "all" ? selectedCategory : "",
            });

            const response = await fetch(`${route("blogs.load-more")}?${params.toString()}`, {
                headers: {
                    Accept: "application/json",
                    "X-Requested-With": "XMLHttpRequest",
                },
            });

            if (!response.ok) {
                throw new Error("Unable to load more articles.");
            }

            const data = await response.json();
            const newBlogs = Array.isArray(data.blogs) ? data.blogs : [];

            setFilteredBlogs((current) => {
                const existingIds = new Set(current.map((blog) => blog.id));
                return [...current, ...newBlogs.filter((blog) => !existingIds.has(blog.id))];
            });

            setCurrentPage(nextPage);
            setHasMore(Boolean(data.has_more));
        } catch (error) {
            console.error("Error loading more articles:", error);
        } finally {
            setIsLoadingMore(false);
        }
    };

    const handleLogin = () => router.get(route("login"));

    const openComments = (blog) => {
        if (!isLoggedIn) {
            setShowLoginModal(true);
            return;
        }

        setSelectedBlog(blog);
        setShowCommentModal(true);
    };

    const handleAddComment = async (blogId, commentText) => {
        setFilteredBlogs((current) =>
            current.map((blog) =>
                blog.id === blogId
                    ? {
                          ...blog,
                          comments: [
                              ...(Array.isArray(blog.comments) ? blog.comments : []),
                              {
                                  id: Date.now(),
                                  user: { name: auth?.user?.name || "You" },
                                  content: commentText,
                                  created_at: new Date().toISOString(),
                              },
                          ],
                      }
                    : blog,
            ),
        );
    };

    const allCategories = [
        { id: "all", name: "All Articles" },
        ...categories.map((category) => ({
            id: String(category.id),
            name: category.name,
        })),
    ];

    const visibleCategories = !isMobile || showAllCategories ? allCategories : [...allCategories.slice(0, 4), { id: "more", name: "More" }];

    return (
        <section className="bg-background px-4 py-14 sm:px-6 lg:px-8 lg:py-20 relative isolate">
            <LoginPromptModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={handleLogin} />

            <CommentModal
                isOpen={showCommentModal}
                onClose={() => {
                    setShowCommentModal(false);
                    setSelectedBlog(null);
                }}
                blog={selectedBlog}
                isLoggedIn={isLoggedIn}
                onAddComment={handleAddComment}
            />

            <div className="max-w-7xl mx-auto">
                <div className="mb-10 gap-4 md:flex-row md:items-end md:justify-between flex flex-col">
                    <div>
                        <div className="mb-3 gap-3 flex items-center">
                            <span className="w-10 bg-primary h-px" />
                            <span className="text-xs font-semibold text-primary tracking-[0.2em] uppercase">Parkglen Journal</span>
                        </div>
                        <h2 className="font-serif text-3xl font-bold text-heading sm:text-4xl lg:text-5xl italic">Stories & Inspiration</h2>
                        <DiamondLine />
                        <p className="mt-3 max-w-xl text-sm leading-7 text-text sm:text-base">
                            Discover useful information, expert advice, property trends, and stories that inspire better living.
                        </p>
                    </div>

                    <span className="gap-2 text-xs font-semibold tracking-wider text-text flex items-center uppercase">
                        <BookOpen className="h-4 w-4 text-primary" />
                        Latest Updates
                    </span>
                </div>

                <div className="mb-5 border-primary/10 bg-white p-3 sm:p-4 rounded-[24px] border">
                    <div className="group relative">
                        <Search className="left-5 h-5 w-5 text-text/60 group-focus-within:text-primary absolute top-1/2 -translate-y-1/2 transition" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Search articles, topics or keywords..."
                            className="h-14 border-heading/10 bg-background pl-14 pr-14 text-sm text-heading shadow-sm placeholder:text-text/50 focus:border-primary/50 focus:ring-primary/10 w-full rounded-full border transition outline-none focus:ring-4"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                                className="right-5 h-8 w-8 text-text hover:bg-primary/10 hover:text-primary absolute top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full transition">
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </div>

                <div className="mb-10 gap-4 md:flex-row md:items-center md:justify-between flex flex-col">
                    <div className="scrollbar-hide w-full overflow-x-auto">
                        <div className="gap-2 pb-1 flex">
                            {visibleCategories.map((category) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    onClick={() => (category.id === "more" ? setShowAllCategories(true) : handleCategoryFilter(category.id))}
                                    className={`h-10 gap-2 px-5 text-xs font-semibold tracking-wide inline-flex shrink-0 items-center rounded-full uppercase transition duration-300 ${
                                        selectedCategory === category.id
                                            ? "bg-primary text-background shadow-md"
                                            : "border-heading/15 bg-background text-text hover:border-primary hover:text-primary border"
                                    }`}>
                                    {category.name}
                                    {category.id === "more" && <ChevronRight className="h-3.5 w-3.5" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="gap-3 md:justify-end flex shrink-0 items-center justify-between">
                        <span className="gap-2 border-heading/10 bg-background px-4 py-2 text-xs font-semibold text-text inline-flex items-center rounded-full border">
                            <SlidersHorizontal className="h-3.5 w-3.5" />
                            {filteredBlogs.length} Results
                        </span>
                        {(searchQuery || selectedCategory !== "all") && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="gap-2 border-heading/15 px-4 py-2 text-xs font-semibold text-text hover:border-primary hover:text-primary inline-flex items-center rounded-full border transition">
                                <X className="h-3.5 w-3.5" />
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                {isMobile && showAllCategories && (
                    <div className="inset-0 bg-heading/60 p-4 backdrop-blur-sm fixed z-[65] flex items-center justify-center">
                        <div className="max-w-md rounded-2xl bg-background shadow-2xl w-full overflow-hidden">
                            <div className="border-heading/10 bg-secondary/15 px-5 py-4 flex items-center justify-between border-b">
                                <h3 className="font-serif text-2xl font-bold text-heading">Explore Categories</h3>
                                <button
                                    type="button"
                                    onClick={() => setShowAllCategories(false)}
                                    aria-label="Close categories"
                                    className="h-9 w-9 border-heading/10 text-text flex items-center justify-center rounded-full border">
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                            <div className="gap-3 p-5 grid max-h-[60vh] grid-cols-2 overflow-y-auto">
                                {allCategories.map((category) => (
                                    <button
                                        key={category.id}
                                        type="button"
                                        onClick={() => handleCategoryFilter(category.id)}
                                        className={`rounded-xl p-4 text-sm font-semibold border transition ${
                                            selectedCategory === category.id
                                                ? "border-primary bg-primary text-background"
                                                : "border-heading/10 bg-background text-heading hover:border-primary"
                                        }`}>
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                <div className="mb-7 flex items-center justify-between">
                    <div>
                        <h3 className="font-serif text-2xl font-bold text-heading sm:text-3xl">Latest Articles</h3>
                        <p className="mt-1 text-xs text-text">Discover our latest stories and updates.</p>
                    </div>
                    <span className="text-xs font-semibold tracking-wider text-text sm:block hidden uppercase">{filteredBlogs.length} Articles</span>
                </div>

                {isLoading ? (
                    <div className="gap-3 text-primary flex min-h-[250px] items-center justify-center">
                        <Loader2 className="h-6 w-6 animate-spin" />
                        <span className="text-sm font-semibold">Loading articles...</span>
                    </div>
                ) : filteredBlogs.length === 0 ? (
                    <div className="border-heading/10 bg-white px-5 py-20 shadow-sm relative isolate overflow-hidden rounded-[28px] border text-center">
                        <LeafCorner />
                        <div className="h-16 w-16 bg-primary/10 mx-auto flex items-center justify-center rounded-full">
                            <Search className="h-7 w-7 text-primary" />
                        </div>
                        <h3 className="mt-5 font-serif text-2xl font-bold text-heading">No Articles Found</h3>
                        <p className="mt-2 max-w-md text-sm leading-6 text-text mx-auto">
                            We couldn't find any articles matching your search. Try different keywords or change your selected category.
                        </p>
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-6 h-11 gap-2 bg-primary px-6 text-xs font-semibold tracking-wide text-background hover:bg-heading inline-flex items-center rounded-full uppercase transition">
                            <RotateCcw className="h-4 w-4" />
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="gap-7 sm:grid-cols-2 lg:grid-cols-3 grid grid-cols-1">
                        {filteredBlogs.map((blog) => (
                            <BlogCard
                                key={blog.id}
                                blog={blog}
                                onAddComment={handleAddComment}
                                setShowLoginModal={setShowLoginModal}
                                setSelectedBlogForComment={setSelectedBlog}
                                setShowCommentModal={setShowCommentModal}
                            />
                        ))}
                    </div>
                )}

                {hasMore && filteredBlogs.length > 0 && (
                    <div className="mt-14 flex justify-center">
                        <button
                            type="button"
                            onClick={handleLoadMore}
                            disabled={isLoadingMore}
                            className="group h-12 gap-3 border-heading/20 bg-background px-8 text-xs font-bold text-heading shadow-sm hover:border-primary hover:bg-primary hover:text-background inline-flex items-center rounded-full border tracking-[0.12em] uppercase transition duration-300 disabled:cursor-not-allowed disabled:opacity-50">
                            {isLoadingMore ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Loading...
                                </>
                            ) : (
                                <>
                                    <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
                                    Load More Articles
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
