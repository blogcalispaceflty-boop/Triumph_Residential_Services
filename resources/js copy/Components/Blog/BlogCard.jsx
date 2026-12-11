import React, { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import { Clock, Calendar, Eye, MessageCircle, ArrowUpRight, Leaf } from "lucide-react";

function CornerArtwork() {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 130" preserveAspectRatio="none" className="bottom-0 right-0 h-32 w-44 pointer-events-none absolute -z-10">
            <path className="fill-secondary/30" d="M0 130C90 120 105 65 160 68S220 25 240 0V130Z" />
            <path className="fill-accent/20" d="M65 130C125 95 155 115 195 70S225 48 240 30V130Z" />
            <path className="stroke-background" strokeWidth="2" fill="none" d="M0 130C90 120 105 65 160 68S220 25 240 0" />
        </svg>
    );
}
function JournalLeaf() {
    return (
        <span className="min-h-9 gap-2 px-5 py-2 font-semibold text-background relative isolate inline-flex items-center text-[11px]">
            <svg aria-hidden="true" viewBox="0 0 220 50" preserveAspectRatio="none" className="inset-0 drop-shadow-sm absolute -z-10 h-full w-full">
                <path className="fill-primary" d="M0 50C12 20 22 0 65 0H220C205 33 195 50 155 50Z" />
                <path className="fill-secondary/30" d="M30 8Q40 0 65 0H220L215 7Z" />
            </svg>
            <Leaf size={15} />
            Blog
        </span>
    );
}
const BlogCard = ({ blog, setShowLoginModal, setSelectedBlogForComment, setShowCommentModal }) => {
    const { props } = usePage();
    const isLoggedIn = !!props.auth?.user;
    const [commentedBlogs, setCommentedBlogs] = useState(blog.is_comment == 1 ? new Set([blog.id]) : new Set());
    const [blogComments, setBlogComments] = useState({});
    const handleComment = (blogId, blogTitle, e) => {
        e.stopPropagation();
        if (!isLoggedIn) {
            setShowLoginModal(true);
            return;
        }
        setSelectedBlogForComment({ id: blogId, title: blogTitle, comments: blogComments[blogId] || [] });
        setShowCommentModal(true);
    };
    const handleBlogClick = (blog) => {
        try {
            router.get(route("blog.show", { id: blog.id, slug: blog.slug }));
        } catch (error) {
            console.error("Unable to open blog:", error);
        }
    };
    const hasCommented = commentedBlogs.has(blog.id);
    return (
        <article
            data-aos="fade-up"
            onClick={() => handleBlogClick(blog)}
            className="group min-w-0 border-primary/15 bg-white p-2.5 shadow-sm hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg relative isolate flex h-full cursor-pointer flex-col overflow-hidden rounded-[26px] border transition-all duration-500">
            <CornerArtwork />
            <div className="border-primary/15 relative aspect-[16/10] overflow-hidden rounded-[19px] border">
                <img
                    src={blog.image || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85"}
                    alt={blog.title || "Blog"}
                    className="ease-out h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="left-3 top-3 absolute">
                    <JournalLeaf />
                </div>
                <svg aria-hidden="true" viewBox="0 0 400 50" preserveAspectRatio="none" className="bottom-0 left-0 h-9 pointer-events-none absolute w-full">
                    <path className="fill-secondary/70" d="M0 35Q100 0 200 25T400 5V50H0Z" />
                    <path className="fill-background" d="M0 46Q100 15 200 37T400 20V50H0Z" />
                </svg>
                <div className="bottom-3 right-3 h-10 w-10 border-background bg-primary text-background shadow-sm absolute grid place-items-center rounded-full border-2">
                    <ArrowUpRight size={18} strokeWidth={1.7} />
                </div>
            </div>
            <div className="px-4 pb-5 pt-4 sm:px-5 flex flex-1 flex-col">
                <div className="mb-3 gap-x-3 gap-y-2 font-medium text-text flex flex-wrap items-center text-[11px]">
                    <span className="h-1 w-1 bg-accent rounded-full" />
                    <span className="gap-1.5 flex items-center">
                        <Calendar size={14} className="text-primary" />
                        {blog.date || "N/A"}
                    </span>
                </div>
                <h3 className="font-serif text-xl font-bold leading-tight text-heading group-hover:text-primary sm:text-2xl line-clamp-2 italic transition-colors">
                    {blog.title || "Untitled"}
                </h3>
                <svg aria-hidden="true" viewBox="0 0 240 16" className="my-3 h-4 text-primary/60 w-full max-w-[240px]" fill="none" stroke="currentColor">
                    <path d="M0 8H114M126 8H240M120 2L126 8L120 14L114 8Z" />
                </svg>
                <p className="mb-5 text-sm leading-relaxed text-text line-clamp-3">
                    {blog.excerpt || blog.summary || "Discover stories, ideas and inspiration from Parkglen Apartments."}
                </p>
                <div className="border-primary/15 pt-4 mt-auto border-t">
                    <div className="gap-3 flex flex-wrap items-center justify-between">
                        <div className="gap-4 flex items-center">
                            <button
                                type="button"
                                onClick={(e) => e.stopPropagation()}
                                className="gap-1.5 text-xs font-medium text-text hover:text-primary flex items-center"
                                title="Views">
                                <Eye size={15} strokeWidth={1.7} />
                                <span>{blog.views || 0}</span>
                            </button>
                            <button
                                type="button"
                                onClick={(e) => handleComment(blog.id, blog.title, e)}
                                className={`gap-1.5 text-xs font-medium flex items-center ${hasCommented ? "text-primary" : "text-text hover:text-primary"}`}
                                title={isLoggedIn ? "Comment on this article" : "Login to comment"}>
                                <MessageCircle size={15} strokeWidth={1.7} />
                                <span>{blog.comments || 0}</span>
                            </button>
                        </div>
                        <Link
                            href={route("blog.show", { id: blog.id, slug: blog.slug })}
                            onClick={(e) => e.stopPropagation()}
                            className="group/link min-h-10 gap-2 bg-primary px-4 py-2 text-xs font-semibold text-background hover:bg-heading inline-flex items-center rounded-full transition">
                            <span className="sm:inline hidden">Read Article</span>
                            <span className="sm:hidden">Read</span>
                            <ArrowUpRight size={14} className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
};
export default BlogCard;
