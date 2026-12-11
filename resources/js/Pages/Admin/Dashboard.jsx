import React from "react";
import { Head, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Users, FileText, MessageSquare, Mail, ArrowUpRight, Clock3, Eye, CalendarDays } from "lucide-react";

export default function Dashboard({
    stats = {
        totalUsers: 0,
        totalBlogs: 0,
        totalContacts: 0,
        totalComments: 0,
    },
    recentContacts = [],
    recentBlogs = [],
}) {
    const statCards = [
        {
            title: "Total Users",
            value: stats.totalUsers,
            icon: Users,
            description: "Registered users",
            href: route("admin.users.index"),
        },
        {
            title: "Total Blogs",
            value: stats.totalBlogs,
            icon: FileText,
            description: "Published & draft posts",
            href: route("admin.blogs.index"),
        },
        {
            title: "Total Contacts",
            value: stats.totalContacts,
            icon: Mail,
            description: "Contact enquiries",
            href: route("admin.contacts.index"),
        },
        {
            title: "Total Comments",
            value: stats.totalComments,
            icon: MessageSquare,
            description: "Blog comments",
        },
    ];

    const statusStyles = {
        published: "bg-green-50 text-green-800 border-green-200",
        draft: "bg-slate-50 text-slate-700 border-slate-200",
        scheduled: "bg-blue-50 text-blue-800 border-blue-200",
        pending: "bg-amber-50 text-amber-800 border-amber-200",
        failed: "bg-red-50 text-red-800 border-red-200",
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <div className="text-heading">
                {/* Header */}
                <div className="mb-8 gap-4 sm:flex-row sm:items-center sm:justify-between flex flex-col">
                    <div>
                        <p className="mb-1 text-sm font-medium text-secondary">Admin Panel</p>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl text-heading">Dashboard</h1>

                        <p className="mt-1 text-sm text-text">Welcome back. Here's what's happening with your website.</p>
                    </div>

                    <div className="gap-2 rounded-xl bg-white/80 px-4 py-2.5 shadow-sm shadow-black/5 border-primary/20 flex items-center border">
                        <CalendarDays className="h-4 w-4 text-accent" />

                        <span className="text-sm font-medium text-text">
                            {new Date().toLocaleDateString("en-US", {
                                weekday: "long",
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                            })}
                        </span>
                    </div>
                </div>

                {/* Statistics */}
                <div className="mb-8 gap-4 sm:grid-cols-2 xl:grid-cols-4 grid grid-cols-1">
                    {statCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="group rounded-2xl bg-white/80 p-5 shadow-sm shadow-black/5 hover:-translate-y-0.5 hover:shadow-md border-primary/20 border transition duration-200">
                                <div className="flex items-start justify-between">
                                    <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    {card.href && (
                                        <Link
                                            href={card.href}
                                            className="rounded-lg p-2 hover:text-primary focus-visible:outline-primary text-secondary transition focus-visible:outline">
                                            <ArrowUpRight className="h-4 w-4" />
                                        </Link>
                                    )}
                                </div>

                                <div className="mt-5">
                                    <p className="text-sm font-medium text-text">{card.title}</p>

                                    <h2 className="mt-1 text-3xl font-bold text-heading">{card.value}</h2>

                                    <p className="mt-1 text-xs text-text/80">{card.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Main Content */}
                <div className="gap-6 xl:grid-cols-2 grid grid-cols-1">
                    {/* Recent Contacts */}
                    <div className="rounded-2xl border-heading/10 bg-white shadow-sm overflow-hidden border">
                        <div className="gap-3 bg-primary px-5 py-4 text-white flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold text-white">Recent Contacts</h2>

                                <p className="mt-0.5 text-xs text-white/80">Latest contact enquiries</p>
                            </div>

                            <Link
                                href={route("admin.contacts.index")}
                                className="gap-1.5 border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-800 hover:bg-gray-200 inline-flex shrink-0 items-center rounded-full border transition-colors">
                                View all
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="space-y-2 p-3">
                            {recentContacts.length > 0 ? (
                                recentContacts.map((contact) => (
                                    <div
                                        key={contact.id}
                                        className="gap-4 rounded-lg border-heading/10 border-l-secondary bg-background/60 px-4 py-3 hover:bg-background flex items-center justify-between border border-l-[3px] transition-colors">
                                        <div className="min-w-0">
                                            <h3 className="text-sm font-semibold text-heading truncate">{contact.name}</h3>

                                            <p className="mt-0.5 text-xs text-text truncate">{contact.subject || contact.email}</p>
                                        </div>

                                        <div className="gap-1.5 text-xs text-text/80 flex shrink-0 items-center">
                                            <Clock3 className="h-3.5 w-3.5" />
                                            {formatDate(contact.created_at)}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-5 py-10 text-center">
                                    <Mail className="h-8 w-8 text-secondary mx-auto" />

                                    <p className="mt-2 text-sm text-text">No contacts found.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Blogs */}
                    <div className="rounded-2xl border-heading/10 bg-white shadow-sm overflow-hidden border">
                        <div className="gap-3 bg-primary px-5 py-4 text-white flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold text-white">Recent Blogs</h2>

                                <p className="mt-0.5 text-xs text-white/80">Latest blog posts</p>
                            </div>

                            <Link
                                href={route("admin.blogs.index")}
                                className="gap-1.5 border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-800 hover:bg-gray-200 inline-flex shrink-0 items-center rounded-full border transition-colors">
                                View all
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </div>

                        <div className="space-y-2 p-3">
                            {recentBlogs.length > 0 ? (
                                recentBlogs.map((blog) => (
                                    <div
                                        key={blog.id}
                                        className="gap-4 rounded-lg border-heading/10 border-l-secondary bg-background/60 px-4 py-3 hover:bg-background flex items-center justify-between border border-l-[3px] transition-colors">
                                        <div className="min-w-0">
                                            <h3 className="text-sm font-semibold text-heading truncate">{blog.title}</h3>

                                            <div className="mt-1 gap-3 flex items-center">
                                                <span
                                                    className={`px-2 py-0.5 text-xs font-medium rounded-full border capitalize ${statusStyles[String(blog.status || "published").toLowerCase()] || "bg-slate-50 text-slate-700 border-slate-200"}`}>
                                                    {blog.status || "Published"}
                                                </span>

                                                {blog.views !== undefined && (
                                                    <span className="gap-1 text-xs text-text flex items-center">
                                                        <Eye className="h-3 w-3" />
                                                        {blog.views}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="gap-1.5 text-xs text-text/80 flex shrink-0 items-center">
                                            <Clock3 className="h-3.5 w-3.5" />
                                            {formatDate(blog.created_at)}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-5 py-10 text-center">
                                    <FileText className="h-8 w-8 text-secondary mx-auto" />

                                    <p className="mt-2 text-sm text-text">No blogs found.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-6">
                    <div className="rounded-2xl bg-white/80 p-5 shadow-sm shadow-black/5 border-primary/20 border">
                        <h2 className="font-semibold text-heading">Quick Actions</h2>

                        <div className="mt-4 gap-3 sm:grid-cols-3 grid grid-cols-1">
                            <Link
                                href={route("admin.blogs.index")}
                                className="gap-3 rounded-xl bg-background/60 p-4 hover:bg-primary/10 hover:shadow-sm shadow-black/5 border-primary/20 flex items-center border transition">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                    <FileText className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-heading">Manage Blogs</p>

                                    <p className="text-xs text-text">Create and manage posts</p>
                                </div>
                            </Link>

                            <Link
                                href={route("admin.contacts.index")}
                                className="gap-3 rounded-xl bg-background/60 p-4 hover:bg-primary/10 hover:shadow-sm shadow-black/5 border-primary/20 flex items-center border transition">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                    <Mail className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-heading">View Contacts</p>

                                    <p className="text-xs text-text">Manage enquiries</p>
                                </div>
                            </Link>

                            <Link
                                href={route("admin.users.index")}
                                className="gap-3 rounded-xl bg-background/60 p-4 hover:bg-primary/10 hover:shadow-sm shadow-black/5 border-primary/20 flex items-center border transition">
                                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                    <Users className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-heading">Manage Users</p>

                                    <p className="text-xs text-text">View registered users</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
