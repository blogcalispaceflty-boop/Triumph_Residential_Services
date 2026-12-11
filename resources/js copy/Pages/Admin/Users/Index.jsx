import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import {
    Users,
    UserPlus,
    Search,
    Filter,
    Eye,
    Pencil,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Mail,
    Calendar,
    Shield,
    BadgeCheck,
} from "lucide-react";
import Swal from "sweetalert2";
import toast, { Toaster } from "react-hot-toast";

export default function Index({ users, filters, stats }) {
    const [search, setSearch] = useState(filters.search || "");
    const [roleFilter, setRoleFilter] = useState(filters.role || "");
    const [sortBy, setSortBy] = useState(filters.sort_by || "created_at");
    const [sortDir, setSortDir] = useState(filters.sort_dir || "desc");
    const [isDeleting, setIsDeleting] = useState(false);


    const applyFilters = (params = {}) => {
        router.get(
            route("admin.users.index"),
            {
                search,
                role: roleFilter,
                sort_by: sortBy,
                sort_dir: sortDir,
                ...params,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    const handleSearch = (e) => {
        e.preventDefault();
        applyFilters();
    };

    const handleFilterChange = (value) => {
        setRoleFilter(value);

        router.get(
            route("admin.users.index"),
            {
                search,
                role: value,
                sort_by: sortBy,
                sort_dir: sortDir,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    const handleSort = (field) => {
        const newDir =
            sortBy === field && sortDir === "asc" ? "desc" : "asc";

        setSortBy(field);
        setSortDir(newDir);

        router.get(
            route("admin.users.index"),
            {
                search,
                role: roleFilter,
                sort_by: field,
                sort_dir: newDir,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    // const handleDelete = (user) => {
    //     Swal.fire({
    //         title: "Delete User?",
    //         text: `Are you sure you want to delete "${user.name}"? This action cannot be undone.`,
    //         icon: "warning",
    //         showCancelButton: true,


    //         confirmButtonText: "Delete",
    //         cancelButtonText: "Cancel",
    //         reverseButtons: true,
    //     }).then((result) => {
    //         if (!result.isConfirmed) return;

    //         setIsDeleting(true);

    //         const loadingToast = toast.loading("Deleting user...");

    //         router.delete(route("admin.users.destroy", user.id), {
    //             preserveScroll: true,
    //             onSuccess: () => {
    //                 toast.dismiss(loadingToast);
    //                 toast.success("User deleted successfully.");
    //                 setIsDeleting(false);
    //             },
    //             onError: (errors) => {
    //                 toast.dismiss(loadingToast);
    //                 toast.error(errors.message || "Failed to delete user.");
    //                 setIsDeleting(false);
    //             },
    //         });
    //     });
    // };

const handleDelete = (user) => {
    Swal.fire({
        title: "Delete User?",
        text: `Are you sure you want to delete "${user.name}"? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        buttonsStyling: false,
        customClass: { popup: "!bg-white !text-heading", confirmButton: "rounded-lg bg-red-700 px-4 py-2 text-white", cancelButton: "mx-2 rounded-lg bg-black/5 px-4 py-2 text-heading" },
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel",
        reverseButtons: true,
    }).then((result) => {
        if (!result.isConfirmed) return;

        setIsDeleting(true);

        const loadingToast = toast.loading("Deleting user...");

        router.delete(route("admin.users.destroy", user.id), {
            preserveScroll: true,

            onSuccess: (page) => {
                toast.dismiss(loadingToast);
                setIsDeleting(false);

                const success = page.props.flash?.success;
                const error = page.props.flash?.error;
                // console.log(success);
                // console.log(error);

                if (error) {
                    toast.error(error);
                    return;
                }

                if (success) {
                    toast.success(success);
                    return;
                }

                toast.success("User deleted successfully.");
            },

            onError: (errors) => {
                toast.dismiss(loadingToast);
                setIsDeleting(false);

                const message =
                    errors?.message ||
                    Object.values(errors || {})[0] ||
                    "Failed to delete user.";

                toast.error(message);
            },

            onFinish: () => {
                setIsDeleting(false);
                toast.dismiss(loadingToast);
            },
        });
    });
};
    const getRoleBadge = (role) => {
        const badges = {
            admin: "bg-primary/10 text-primary ",
            user: "bg-primary/10 text-primary ",
            HR: "bg-secondary/10 text-secondary ",
            Marketing:
                "bg-accent/20 text-heading",
        };

        return (
            badges[role] ||
            "bg-primary/5 text-text "
        );
    };

    const getRoleIcon = (role) => {
        const icons = {
            admin: Shield,
            user: Users,
            HR: BadgeCheck,
            Marketing: BadgeCheck,
        };

        return icons[role] || Users;
    };

    const statCards = [
        {
            label: "Total Users",
            value: stats.total,
            icon: Users,
            iconClass: "bg-primary",
        },
        {
            label: "Admins",
            value: stats.admin,
            icon: Shield,
            iconClass: "bg-primary",
        },
        {
            label: "HR",
            value: stats.hr,
            icon: BadgeCheck,
            iconClass: "bg-secondary",
        },
        {
            label: "Marketing",
            value: stats.marketing,
            icon: BadgeCheck,
            iconClass: "bg-primary",
        },
        {
            label: "Users",
            value: stats.user,
            icon: Users,
            iconClass: "bg-primary",
        },
    ];

    const SortIndicator = ({ field }) => {
        if (sortBy !== field) return null;

        return (
            <span className="ml-1.5 font-bold text-primary">
                {sortDir === "asc" ? "↑" : "↓"}
            </span>
        );
    };

    return (
        <AdminLayout>
            <Head title="Users Management" />

            <Toaster position="top-right" reverseOrder={false} toastOptions={{ className: "!bg-white !text-heading", success: { className: "!bg-green-50 !text-green-800" }, error: { className: "!bg-red-50 !text-red-800" } }} />

            <div className="space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary ">
                                <Users className="h-4.5 w-4.5" />
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold text-heading ">
                                    Users
                                </h2>

                                <p className="text-xs text-text/70 ">
                                    Manage platform users and roles
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        href={route("admin.users.create")}
                        className="group inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 "
                    >
                        <UserPlus className="h-4 w-4 transition-transform group-hover:scale-110" />
                        Add User
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-5">
                    {statCards.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="group relative overflow-hidden rounded-xl border border-primary/20 bg-white/80 p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md "
                            >
                                <div className="absolute -right-5 -top-5 h-16 w-16 rounded-full bg-primary/5 blur-xl group-hover:bg-primary/10" />

                                <div className="relative flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-text/70 ">
                                            {stat.label}
                                        </p>

                                        <p className="mt-1 text-xl font-semibold text-heading ">
                                            {stat.value}
                                        </p>
                                    </div>

                                    <div
                                        className={`${stat.iconClass} flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105`}
                                    >
                                        <Icon className="h-[18px] w-[18px] text-white" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="rounded-xl border border-primary/20 bg-white/80 p-3.5 shadow-sm ">
                    <form
                        onSubmit={handleSearch}
                        className="flex flex-col gap-2.5 lg:flex-row"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text/70" />

                            <input
                                type="text"
                                placeholder="Search by name, email, or role..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-10.5 w-full rounded-xl border border-primary/20 bg-background pl-10 pr-3.5 text-sm text-heading outline-none transition-all placeholder:text-text/70 focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/10 "
                            />
                        </div>

                        <div className="relative lg:w-52">
                            <Filter className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-text/70" />

                            <select
                                value={roleFilter}
                                onChange={(e) =>
                                    handleFilterChange(e.target.value)
                                }
                                className="h-10.5 w-full appearance-none rounded-xl border border-primary/20 bg-background pl-10 pr-3.5 text-sm text-heading outline-none transition-all focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/10 "
                            >
                                <option value="">All Roles</option>
                                <option value="admin">Admin</option>
                                <option value="HR">HR</option>
                                <option value="Marketing">Marketing</option>
                                <option value="user">User</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="inline-flex h-10.5 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 "
                        >
                            <Search className="h-4 w-4" />
                            Search
                        </button>
                    </form>
                </div>

                <div className="overflow-hidden rounded-xl border border-primary/20 bg-white/80 shadow-sm ">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px]">
                            <thead className="border-b border-primary/20 bg-background ">
                                <tr>
                                    <th
                                        onClick={() => handleSort("id")}
                                        className="cursor-pointer px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-text/70 hover:text-primary "
                                    >
                                        <div className="flex items-center">
                                            #
                                            <SortIndicator field="id" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() => handleSort("name")}
                                        className="cursor-pointer px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-text/70 hover:text-primary "
                                    >
                                        <div className="flex items-center">
                                            Name
                                            <SortIndicator field="name" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() => handleSort("email")}
                                        className="cursor-pointer px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-text/70 hover:text-primary "
                                    >
                                        <div className="flex items-center">
                                            Email
                                            <SortIndicator field="email" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() => handleSort("role")}
                                        className="cursor-pointer px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-text/70 hover:text-primary "
                                    >
                                        <div className="flex items-center">
                                            Role
                                            <SortIndicator field="role" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() =>
                                            handleSort("created_at")
                                        }
                                        className="cursor-pointer px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.1em] text-text/70 hover:text-primary "
                                    >
                                        <div className="flex items-center">
                                            Created
                                            <SortIndicator field="created_at" />
                                        </div>
                                    </th>

                                    <th className="px-5 py-3.5 text-right text-[10px] font-semibold uppercase tracking-[0.1em] text-text/70 ">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-primary/20 ">
                                {users.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-5 py-16 text-center"
                                        >
                                            <div className="flex flex-col items-center">
                                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/5 ">
                                                    <Users className="h-6 w-6 text-primary " />
                                                </div>

                                                <h3 className="text-base font-semibold text-heading ">
                                                    No users found
                                                </h3>

                                                <p className="mt-1 text-xs text-text/70 ">
                                                    Try changing your search or
                                                    filter criteria.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    users.data.map((user, index) => {
                                        const RoleIcon = getRoleIcon(user.role);

                                        return (
                                            <tr
                                                key={user.id}
                                                className="group transition-colors duration-200 hover:bg-primary/5 "
                                            >
                                                <td className="px-5 py-4 text-xs font-medium text-text/70 ">
                                                    {users.from + index}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center">
                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm transition-colors duration-200 group-hover:bg-primary">
                                                            <span className="text-xs font-semibold">
                                                                {user.name
                                                                    ?.charAt(0)
                                                                    ?.toUpperCase()}
                                                            </span>
                                                        </div>

                                                        <div className="ml-2.5 min-w-0">
                                                            <p className="truncate text-sm font-semibold text-heading ">
                                                                {user.name}
                                                            </p>

                                                            <p className="mt-0.5 text-[10px] text-text/70 ">
                                                                User #{user.id}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center text-xs text-text ">
                                                        <div className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-background ">
                                                            <Mail className="h-3.5 w-3.5 text-text/70" />
                                                        </div>

                                                        <span className="truncate">
                                                            {user.email}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${getRoleBadge(
                                                            user.role
                                                        )}`}
                                                    >
                                                        <RoleIcon className="h-3 w-3" />
                                                        {user.role}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center text-xs text-text/70 ">
                                                        <Calendar className="mr-1.5 h-3.5 w-3.5 text-text/70" />

                                                        {new Date(
                                                            user.created_at
                                                        ).toLocaleDateString(
                                                            "en-US",
                                                            {
                                                                year: "numeric",
                                                                month: "short",
                                                                day: "numeric",
                                                            }
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center justify-end gap-1">
                                                        <Link
                                                            href={route(
                                                                "admin.users.show",
                                                                user.id
                                                            )}
                                                            title="View User"
                                                            className="flex h-8 w-8 items-center justify-center rounded-lg text-text/70 transition-all hover:bg-primary/10 hover:text-primary "
                                                        >
                                                            <Eye className="h-3.5 w-3.5" />
                                                        </Link>

                                                        <Link
                                                            href={route(
                                                                "admin.users.edit",
                                                                user.id
                                                            )}
                                                            title="Edit User"
                                                            className="flex h-8 w-8 items-center justify-center rounded-lg text-text/70 transition-all hover:bg-primary/10 hover:text-primary "
                                                        >
                                                            <Pencil className="h-3.5 w-3.5" />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    user
                                                                )
                                                            }
                                                            disabled={
                                                                isDeleting
                                                            }
                                                            title="Delete User"
                                                            className="flex h-8 w-8 items-center justify-center rounded-lg text-text/70 transition-all hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 "
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {users.data.length > 0 && (
                        <div className="border-t border-primary/20 bg-background/60 px-5 py-3.5 ">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-text/70 ">
                                    Showing{" "}
                                    <span className="font-semibold text-heading ">
                                        {users.from}
                                    </span>{" "}
                                    to{" "}
                                    <span className="font-semibold text-heading ">
                                        {users.to}
                                    </span>{" "}
                                    of{" "}
                                    <span className="font-semibold text-heading ">
                                        {users.total}
                                    </span>{" "}
                                    results
                                </p>

                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            users.prev_page_url &&
                                            router.get(
                                                users.prev_page_url,
                                                {},
                                                {
                                                    preserveScroll: true,
                                                }
                                            )
                                        }
                                        disabled={!users.prev_page_url}
                                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-white text-text transition-all hover:border-primary/40 hover:bg-primary/90 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 "
                                    >
                                        <ChevronLeft className="h-3.5 w-3.5" />
                                    </button>

                                    {users.links.map((link, index) => {
                                        if (!link.url) {
                                            return (
                                                <span
                                                    key={index}
                                                    className="flex h-8 min-w-8 items-center justify-center rounded-lg px-1.5 text-xs text-text/70 "
                                                    dangerouslySetInnerHTML={{
                                                        __html: link.label,
                                                    }}
                                                />
                                            );
                                        }

                                        return (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() =>
                                                    router.get(
                                                        link.url,
                                                        {},
                                                        {
                                                            preserveScroll: true,
                                                        }
                                                    )
                                                }
                                                className={`flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-medium transition-all ${
                                                    link.active
                                                        ? "bg-primary text-white shadow-sm"
                                                        : "border border-primary/20 bg-white text-text hover:border-primary/40 hover:bg-primary/90 hover:text-white "
                                                }`}
                                                dangerouslySetInnerHTML={{
                                                    __html: link.label,
                                                }}
                                            />
                                        );
                                    })}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            users.next_page_url &&
                                            router.get(
                                                users.next_page_url,
                                                {},
                                                {
                                                    preserveScroll: true,
                                                }
                                            )
                                        }
                                        disabled={!users.next_page_url}
                                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-white text-text transition-all hover:border-primary/40 hover:bg-primary/90 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 "
                                    >
                                        <ChevronRight className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
