import React, { useState } from "react";
import { Link, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Search, ChevronLeft, ChevronRight, Plus, Eye, Edit, Trash2, Filter, MoreVertical, ChartColumn, X } from "lucide-react";
import AdminConfirmModal from "@/Components/AdminConfirmModal";

const cellClass = "border-y border-heading/10 bg-background/60 px-4 py-4 transition-colors group-hover:bg-background";
const pillClass =
    "inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

const actionColors = {
    create: "border-emerald-200 bg-emerald-100 text-emerald-800 hover:bg-emerald-200",
    analytics: "border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100",
    view: "border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200",
    edit: "border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100",
    delete: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
};

function BlogActions({ blog, onDelete, onAnalytics }) {
    return (
        <div className="gap-1.5 md:justify-end flex flex-wrap items-center">
            <Link href={route("admin.blog.show", { id: blog.id, slug: blog.slug })} className={`${pillClass} ${actionColors.view}`} aria-label={`View ${blog.title}`}>
                <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                View
            </Link>
            <Link href={route("admin.blog.edit", blog.id)} className={`${pillClass} ${actionColors.edit}`} aria-label={`Edit ${blog.title}`}>
                <Edit aria-hidden="true" className="h-3.5 w-3.5" />
                Edit
            </Link>
            <button type="button" onClick={() => onDelete(blog)} className={`${pillClass} ${actionColors.delete}`} aria-label={`Delete ${blog.title}`}>
                <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                Delete
            </button>
            <button type="button" onClick={() => onAnalytics(blog)} className={`${pillClass} ${actionColors.analytics}`} aria-label={`View analytics for ${blog.title}`}>
                <ChartColumn aria-hidden="true" className="h-3.5 w-3.5" />
                Analytics
            </button>
        </div>
    );
}

const BlogIndex = ({ blogs, filters = {} }) => {
    const [analyticsModal, setAnalyticsModal] = useState({
        open: false,
        blogId: null,
        blogTitle: "",
    });

    const blogList = blogs?.data || [];
    const { props } = usePage();
    const flash = props.flash || {};

    const pagination = {
        total: blogs?.total || 0,
        per_page: blogs?.per_page || 10,
        current_page: blogs?.current_page || 1,
        last_page: blogs?.last_page || 1,
        from: blogs?.from || 0,
        to: blogs?.to || 0,
    };

    const {
        data,
        setData,
        get,
        delete: destroy,
    } = useForm({
        search: filters.search || "",
    });

    // Search blogs
    const submitSearch = (e) => {
        e.preventDefault();

        get(route("admin.blogs.index"), {
            preserveState: true,
            replace: true,
        });
    };

    // Change pagination page
    const changePage = (page) => {
        get(
            route("admin.blogs.index", {
                search: data.search,
                page,
            }),
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const [pendingDelete, setPendingDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [deleteNotice, setDeleteNotice] = useState("");

    const handleDelete = (blog) => {
        setDeleteError("");
        setDeleteNotice("");
        setPendingDelete(blog);
    };

    const confirmDelete = () => {
        if (!pendingDelete || isDeleting) return;

        setIsDeleting(true);
        setDeleteError("");
        destroy(route("admin.blog.destroy", pendingDelete.id), {
            preserveScroll: true,
            onSuccess: (page) => {
                if (page.props.flash?.error) {
                    setDeleteError(page.props.flash.error);
                    return;
                }
                if (!page.props.flash?.success) setDeleteNotice("Blog deleted successfully.");
                setPendingDelete(null);
            },
            onError: () => setDeleteError("The blog post could not be deleted. Please try again."),
            onFinish: () => setIsDeleting(false),
        });
    };

    const openAnalytics = (blog) => {
        setAnalyticsModal({ open: true, blogId: blog.id, blogTitle: blog.title });
    };

    // Status badge styles
    const getStatusClass = (status) => {
        if (status === "published") {
            return "bg-green-50 text-green-700";
        }

        if (status === "schedule") {
            return "bg-amber-50 text-amber-800";
        }

        return "bg-background text-text ";
    };

    return (
        <AdminLayout>
            {deleteNotice && (
                <p role="status" className="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">
                    {deleteNotice}
                </p>
            )}
            {/* Flash messages */}
            {flash.success && <div className="mb-5 rounded-lg border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 border">{flash.success}</div>}

            {flash.error && <div className="mb-5 rounded-lg border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 border">{flash.error}</div>}

            <div className="rounded-2xl border-heading/10 bg-white shadow-sm overflow-hidden border">
                {/* Page header */}
                <div className="gap-3 border-heading/10 px-4 py-4 sm:px-6 flex flex-wrap items-center justify-between border-b">
                    <div>
                        <h2 className="text-sm font-bold text-heading">Blog Posts</h2>
                        <p className="mt-1 text-xs text-text">Total {pagination.total} posts</p>
                    </div>

                    <Link href={route("createPost")} className={`${pillClass} ${actionColors.create}`}>
                        <Plus className="h-4 w-4" />
                        New Post
                    </Link>
                </div>

                {/* Search and filter */}
                <div className="gap-3 px-4 py-3 sm:px-6 flex flex-wrap">
                    <form onSubmit={submitSearch} className="flex-1">
                        <div className="relative">
                            <Search className="left-3 h-4 w-4 text-text/60 absolute top-1/2 -translate-y-1/2" />

                            <input
                                type="text"
                                value={data.search}
                                onChange={(e) => setData("search", e.target.value)}
                                placeholder="Search by title..."
                                className="h-11 rounded-lg border-primary/15 bg-white pl-10 pr-4 text-sm text-heading focus:border-primary/40 focus:ring-primary/10 w-full border transition outline-none focus:ring-2"
                            />
                        </div>
                    </form>

                    <button type="button" className={`${pillClass} ${actionColors.view}`}>
                        <Filter className="h-4 w-4" />
                        <span className="sm:inline hidden">Filter</span>
                    </button>
                </div>

                {/* Desktop table */}
                <div className="md:block hidden">
                    <div
                        role="region"
                        aria-label="Blog posts table"
                        tabIndex={0}
                        className="px-3 focus-visible:outline-primary sm:px-4 overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2">
                        <table className="border-spacing-x-0 border-spacing-y-2 text-sm text-text w-full min-w-[860px] border-separate text-left">
                            <thead>
                                <tr className="font-bold tracking-wide text-white text-[11px] uppercase">
                                    {["#", "Image", "Title", "Status", "Published", "Created", "Actions"].map((heading) => (
                                        <th key={heading} scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                            {heading}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {blogList.length ? (
                                    blogList.map((blog, index) => (
                                        <tr key={blog.id} className="group">
                                            <td className={`${cellClass} rounded-l-lg border-l-secondary font-semibold border-l-[3px] whitespace-nowrap`}>
                                                {pagination.from + index}
                                            </td>

                                            <td className={cellClass}>
                                                <img
                                                    src={`/storage/${blog.banner_image}`}
                                                    alt={blog.title}
                                                    className="rounded-lg border-primary/10 h-[60px] w-[60px] border object-cover"
                                                />
                                            </td>

                                            <td className={`${cellClass} max-w-[280px]`}>
                                                <p className="text-sm font-medium text-heading line-clamp-2">{blog.title}</p>
                                            </td>

                                            <td className={cellClass}>
                                                <span className={`px-2.5 py-1 text-xs font-medium inline-flex rounded-full ${getStatusClass(blog.status)}`}>
                                                    {blog.status ? blog.status.charAt(0).toUpperCase() + blog.status.slice(1) : "Draft"}
                                                </span>
                                            </td>

                                            <td className={cellClass}>
                                                {blog.publish_date ? (
                                                    <>
                                                        <div>{blog.publish_date.split(" ")[0]}</div>
                                                        <div className="text-xs text-text/60">{blog.publish_date.split(" ")[1]}</div>
                                                    </>
                                                ) : (
                                                    <span className="font-medium text-text">Not Published</span>
                                                )}
                                            </td>

                                            <td className={cellClass}>
                                                {blog.created_at && (
                                                    <>
                                                        <div>{blog.created_at.split(" ")[0]}</div>
                                                        <div className="text-xs text-text/60">{blog.created_at.split(" ")[1]}</div>
                                                    </>
                                                )}
                                            </td>

                                            <td className={`${cellClass} rounded-r-lg border-heading/10 border-r`}>
                                                <BlogActions blog={blog} onDelete={handleDelete} onAnalytics={openAnalytics} />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="rounded-lg border-heading/10 bg-background/60 px-4 py-10 border text-center">
                                            <Search className="mb-3 h-10 w-10 text-text/30 mx-auto" />
                                            <p className="font-medium text-heading">No blog posts found</p>
                                            <p className="mt-1 text-sm text-text">Try adjusting your search or create a new post.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Mobile cards */}
                <div className="space-y-3 px-4 pb-4 md:hidden">
                    {blogList.length ? (
                        blogList.map((blog, index) => (
                            <div key={blog.id} className="rounded-lg border-heading/10 border-l-secondary bg-background/60 p-4 border border-l-[3px]">
                                <div className="gap-3 flex items-start justify-between">
                                    <div className="min-w-0">
                                        <div className="mb-2 gap-2 flex flex-wrap items-center">
                                            <span className="text-xs text-text">#{pagination.from + index}</span>

                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusClass(blog.status)}`}>{blog.status || "draft"}</span>
                                        </div>

                                        <h3 className="text-sm font-semibold text-heading line-clamp-2">{blog.title}</h3>
                                    </div>

                                    <button type="button" className="text-text/60 shrink-0">
                                        <MoreVertical className="h-5 w-5" />
                                    </button>
                                </div>

                                <div className="mt-4 gap-3 flex items-center">
                                    <img src={`/storage/${blog.banner_image}`} alt={blog.title} className="rounded-lg border-primary/10 h-[70px] w-[70px] border object-cover" />

                                    <div className="min-w-0 flex-1">
                                        <span className="rounded-md bg-background px-2 py-1 text-xs text-primary inline-flex">{blog.category_name || "Uncategorized"}</span>

                                        <p className="mt-2 text-xs text-text">{blog.publish_date ? blog.publish_date.split(" ")[0] : "Not Published"}</p>
                                    </div>
                                </div>

                                <div className="mt-4 border-heading/10 pt-3 border-t">
                                    <BlogActions blog={blog} onDelete={handleDelete} onAnalytics={openAnalytics} />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="rounded-xl border-primary/10 bg-white/80 p-8 border text-center">
                            <Search className="mb-4 h-10 w-10 text-text/30 mx-auto" />

                            <p className="font-medium text-heading">No blog posts found</p>

                            <p className="mt-1 text-sm text-text">Try adjusting your search.</p>

                            <Link href={route("createPost")} className={`mt-4 ${pillClass} ${actionColors.create}`}>
                                Create New Post
                            </Link>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {pagination.last_page > 1 && (
                    <div className="gap-3 border-heading/10 px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between border-t">
                        <p className="text-sm text-text">
                            Showing <span className="font-medium text-heading">{pagination.from}</span> to <span className="font-medium text-heading">{pagination.to}</span> of{" "}
                            <span className="font-medium text-heading">{pagination.total}</span> results
                        </p>

                        <div className="gap-1 flex items-center justify-center">
                            <button
                                type="button"
                                disabled={pagination.current_page === 1}
                                onClick={() => changePage(pagination.current_page - 1)}
                                className="h-9 w-9 border-primary/15 bg-white text-primary hover:bg-primary/5 flex items-center justify-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-40"
                                aria-label="Previous page">
                                <ChevronLeft className="h-4 w-4" />
                            </button>

                            {Array.from(
                                {
                                    length: Math.min(5, pagination.last_page),
                                },
                                (_, i) => {
                                    let page;

                                    if (pagination.last_page <= 5) {
                                        page = i + 1;
                                    } else if (pagination.current_page <= 3) {
                                        page = i + 1;
                                    } else if (pagination.current_page >= pagination.last_page - 2) {
                                        page = pagination.last_page - 4 + i;
                                    } else {
                                        page = pagination.current_page - 2 + i;
                                    }

                                    const active = page === pagination.current_page;

                                    return (
                                        <button
                                            type="button"
                                            key={page}
                                            onClick={() => changePage(page)}
                                            aria-current={active ? "page" : undefined}
                                            className={`h-9 min-w-9 px-3 text-sm font-medium flex items-center justify-center rounded-full border transition ${
                                                active ? "border-primary/20 bg-primary text-white " : "border-primary/15 bg-white text-text hover:bg-primary/5 hover:text-primary "
                                            }`}>
                                            {page}
                                        </button>
                                    );
                                },
                            )}

                            <button
                                type="button"
                                disabled={pagination.current_page === pagination.last_page}
                                onClick={() => changePage(pagination.current_page + 1)}
                                className="h-9 w-9 border-primary/15 bg-white text-primary hover:bg-primary/5 flex items-center justify-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-40"
                                aria-label="Next page">
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>

                        <p className="text-sm text-text sm:block hidden">
                            Page {pagination.current_page} of {pagination.last_page}
                        </p>
                    </div>
                )}
            </div>

            {/* Analytics modal */}
            {analyticsModal.open && (
                <div className="inset-0 bg-heading/70 p-4 backdrop-blur-sm fixed z-[999999] flex items-center justify-center">
                    <div className="max-w-6xl rounded-xl border-primary/10 bg-white shadow-2xl relative h-[90vh] w-full overflow-hidden border">
                        <div className="border-primary/10 px-5 py-4 flex items-center justify-between border-b">
                            <h2 className="pr-4 text-base font-semibold text-heading truncate">Blog Analytics - {analyticsModal.blogTitle}</h2>

                            <button
                                type="button"
                                onClick={() =>
                                    setAnalyticsModal({
                                        open: false,
                                        blogId: null,
                                        blogTitle: "",
                                    })
                                }
                                className="h-9 w-9 text-text hover:bg-primary/5 hover:text-primary flex shrink-0 items-center justify-center rounded-full transition">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <iframe title="Blog Analytics" src={`/admin/single-blog-analytics/${analyticsModal.blogId}`} className="h-[calc(90vh-65px)] w-full" />
                    </div>
                </div>
            )}
            <AdminConfirmModal
                show={Boolean(pendingDelete)}
                title="Delete blog post"
                message={`Delete "${pendingDelete?.title ?? ""}" permanently?`}
                confirmText="Delete"
                danger
                loading={isDeleting}
                error={deleteError}
                onConfirm={confirmDelete}
                onClose={() => setPendingDelete(null)}
            />
        </AdminLayout>
    );
};

export default BlogIndex;
