import React, { useState } from "react";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { ArrowLeft, CalendarDays, Clock3, Eye, MessageCircle } from "lucide-react";
import PublicLayout from "@/Layouts/PublicLayout";
import CommentBox from "@/Components/Blog/Comment";
import { LoginPromptModal } from "@/Pages/Blogs/Body";
import Header from "@/Pages/Blogs/Hero";
// import Footer from "@/Components/Footer";

export default function BlogShow({ blog, comments = 0, views = 0 }) {
    const { auth } = usePage().props;
    const [showLoginModal, setShowLoginModal] = useState(false);

    const isLoggedIn = Boolean(auth?.user);

    const bannerImage = blog.banner_image ? (blog.banner_image.startsWith("http") ? blog.banner_image : `/storage/${blog.banner_image.replace(/^\/+/, "")}`) : null;

    const handleCommentClick = () => {
        if (!isLoggedIn) {
            setShowLoginModal(true);
            return;
        }

        document.getElementById("comment-box")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    };

    const handleLoginRedirect = () => {
        router.get(route("login"));
    };

    return (
        <>
            <Head>
                <title>{blog.seo_title || blog.title}</title>
                <meta name="description" content={blog.seo_description || blog.excerpt || ""} />
                <meta name="keywords" content={blog.seo_keywords || ""} />
            </Head>
            <PublicLayout>
                <Header />

                <main className="bg-backgound/50 dark:bg-heading min-h-screen">
                    <div className="max-w-7xl px-5 pt-8 md:px-8 md:pt-10 mx-auto">
                        <Link
                            href="/blogs"
                            className="group gap-3 border-primary/30 bg-background p-1.5 pr-6 font-sans font-semibold text-heading shadow-sm hover:border-primary hover:text-background hover:shadow-lg focus-visible:outline-primary relative isolate inline-flex w-fit items-center overflow-hidden rounded-full border text-[11px] tracking-[0.12em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4">
                            <span
                                aria-hidden="true"
                                className="inset-0 bg-primary ease-out absolute -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 group-hover:scale-x-100"
                            />

                            <span className="h-9 w-9 bg-primary text-background group-hover:bg-background group-hover:text-primary flex shrink-0 items-center justify-center rounded-full transition-all duration-300">
                                <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform duration-300" />
                            </span>
                            <span>Back to Blog</span>
                        </Link>
                    </div>

                    <div className="max-w-7xl px-5 pb-16 pt-7 md:px-8 md:pt-8 mx-auto">
                        <div className="rounded-2xl border-primary/20 bg-white shadow-lg dark:border-background/10 dark:bg-heading overflow-hidden border">
                            <div className="bg-primary sm:h-[430px] md:h-[520px] relative h-[360px] overflow-hidden">
                                {bannerImage && <img src={bannerImage} alt={blog.title || "Blog banner"} className="h-full w-full object-cover" />}

                                <div className="inset-x-0 bottom-0 p-6 sm:p-8 md:p-10 lg:p-12 absolute">
                                    <div className="max-w-4xl border-background/60 bg-heading/60 p-5 backdrop-blur-md sm:p-7 rounded-[26px] border">
                                        <div className="mb-5">
                                            <span className="border-accent/30 bg-heading/40 px-3 py-1.5 font-sans font-semibold text-secondary backdrop-blur-md rounded-full border text-[9px] tracking-[0.15em] uppercase">
                                                Featured Insight
                                            </span>
                                        </div>

                                        <h1 className="font-serif text-3xl font-medium text-background sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05]">{blog.title}</h1>

                                        <div className="mt-6 gap-x-6 gap-y-4 text-background/75 flex flex-wrap items-center">
                                            <div className="gap-2 flex items-center">
                                                <CalendarDays className="h-4 w-4 text-secondary" />
                                                <span className="text-sm">{blog.formatted_date || ""}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 sm:p-7 md:p-10 lg:p-12 relative isolate overflow-hidden">
                                <div className="mb-9 gap-4 rounded-xl border-primary/20 bg-background p-3 dark:border-background/10 dark:bg-primary flex flex-wrap items-center justify-between border">
                                    <div className="gap-2 flex flex-wrap items-center">
                                        <div className="h-10 gap-2 border-primary/20 bg-background px-4 font-sans font-semibold text-text dark:border-background/10 dark:bg-background/5 dark:text-background/50 inline-flex items-center rounded-full border text-[10px] tracking-[0.08em] uppercase">
                                            <Eye className="h-4 w-4 text-primary" />
                                            {views}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleCommentClick}
                                            className="h-10 gap-2 border-primary/20 bg-background px-4 font-sans font-semibold text-text hover:border-accent/40 hover:text-primary dark:border-background/10 dark:bg-background/5 dark:text-background/50 dark:hover:text-secondary inline-flex items-center rounded-full border text-[10px] tracking-[0.08em] uppercase transition">
                                            <MessageCircle className="h-4 w-4" />
                                            {comments}
                                        </button>
                                    </div>

                                    <div className="font-sans font-semibold text-text dark:text-background/40 text-[9px] tracking-[0.12em] uppercase">View Post </div>
                                </div>

                                <article className="max-w-4xl mx-auto">
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 300 16"
                                        className="my-3 h-4 text-primary/50 mx-auto w-full max-w-[280px]"
                                        fill="none"
                                        stroke="currentColor">
                                        <path d="M0 8H144M156 8H300M150 2L156 8L150 14L144 8Z" />
                                    </svg>
                                    {(blog.summary || blog.excerpt) && (
                                        <p className="mb-9 border-accent pl-5 font-serif text-2xl text-heading sm:text-3xl md:text-4xl dark:text-background border-l-2 leading-[1.35]">
                                            {blog.summary || blog.excerpt}
                                        </p>
                                    )}

                                    <div
                                        className="prose prose-lg text-text prose-headings:font-serif prose-headings:font-medium prose-headings:text-heading prose-a:text-primary prose-strong:text-heading dark:text-background/65 dark:prose-headings:text-background dark:prose-strong:text-background dark:prose-invert md:prose-xl max-w-none"
                                        dangerouslySetInnerHTML={{
                                            __html: blog.content || "No content available",
                                        }}
                                    />

                                    <div id="comment-box" className="mt-12 border-primary/20 pt-10 dark:border-background/10 border-t">
                                        <div className="mb-6">
                                            <div className="mb-2 gap-3 flex items-center">
                                                <span className="w-8 bg-primary h-px" />
                                                <span className="font-sans font-semibold text-primary text-[9px] tracking-[0.18em] uppercase">Join the Conversation</span>
                                            </div>

                                            <h2 className="font-serif text-2xl text-heading dark:text-background">Share your thoughts</h2>
                                        </div>

                                        <CommentBox postId={blog.id} />
                                    </div>
                                </article>
                            </div>
                        </div>
                    </div>
                </main>

                <LoginPromptModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={handleLoginRedirect} />
            </PublicLayout>
        </>
    );
}
