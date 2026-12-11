import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link, router } from "@inertiajs/react";
import { Users, UserPlus, Search, Filter, Eye, Pencil, Trash2, ChevronLeft, ChevronRight, Mail, Calendar, Shield, BadgeCheck } from "lucide-react";
import AdminConfirmModal from "@/Components/AdminConfirmModal";
import toast, { Toaster } from "react-hot-toast";

const tableCellClass =
    "border-y border-heading/10 bg-background/60 transition-colors group-hover/record:bg-background first:rounded-l-lg first:border-l-[3px] first:border-l-secondary last:rounded-r-lg last:border-r last:text-right";

const tablePillClass =
    "inline-flex min-h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-40";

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
            },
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
            },
        );
    };

    const handleSort = (field) => {
        const newDir = sortBy === field && sortDir === "asc" ? "desc" : "asc";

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
            },
        );
    };

    const [pendingDelete, setPendingDelete] = useState(null);
    const [deleteError, setDeleteError] = useState("");

    const handleDelete = (user) => {
        setDeleteError("");
        setPendingDelete(user);
    };

    const confirmDelete = () => {
        if (!pendingDelete || isDeleting) return;

        setIsDeleting(true);
        setDeleteError("");
        router.delete(route("admin.users.destroy", pendingDelete.id), {
            preserveScroll: true,
            onSuccess: (page) => {
                if (page.props.flash?.error) {
                    setDeleteError(page.props.flash.error);
                    return;
                }
                toast.success(page.props.flash?.success || "User deleted successfully.");
                setPendingDelete(null);
            },
            onError: (errors) => setDeleteError(errors.message || "The user could not be deleted. Please try again."),
            onFinish: () => setIsDeleting(false),
        });
    };

    const getRoleBadge = (role) => {
        const badges = {
            admin: "bg-primary/10 text-primary ",
            user: "bg-primary/10 text-primary ",
            HR: "bg-secondary/10 text-secondary ",
            Marketing: "bg-accent/20 text-heading",
        };

        return badges[role] || "bg-primary/5 text-text ";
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

        return <span className="ml-1.5 font-bold text-white">{sortDir === "asc" ? "↑" : "↓"}</span>;
    };

    return (
        <AdminLayout>
            <Head title="Users Management" />

            <Toaster
                position="top-right"
                reverseOrder={false}
                toastOptions={{ className: "!bg-white !text-heading", success: { className: "!bg-green-50 !text-green-800" }, error: { className: "!bg-red-50 !text-red-800" } }}
            />

            <div className="space-y-5">
                <div className="gap-3 sm:flex-row sm:items-center sm:justify-between flex flex-col">
                    <div>
                        <div className="gap-2 flex items-center">
                            <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                <Users className="h-4.5 w-4.5" />
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold text-heading">Users</h2>

                                <p className="text-xs text-text/70">Manage platform users and roles</p>
                            </div>
                        </div>
                    </div>

                    <Link
                        href={route("admin.users.create")}
                        className="group h-10 gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 hover:shadow-md focus:ring-primary/40 inline-flex items-center justify-center transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none">
                        <UserPlus className="h-4 w-4 transition-transform group-hover:scale-110" />
                        Add User
                    </Link>
                </div>

                <div className="gap-3 lg:grid-cols-3 xl:grid-cols-5 grid grid-cols-2">
                    {statCards.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="group rounded-xl border-primary/20 bg-white/80 p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md relative overflow-hidden border transition-all duration-200">
                                <div className="-right-5 -top-5 h-16 w-16 bg-primary/5 blur-xl group-hover:bg-primary/10 absolute rounded-full" />

                                <div className="gap-3 relative flex items-center justify-between">
                                    <div className="min-w-0">
                                        <p className="font-semibold text-text/70 truncate text-[10px] tracking-[0.08em] uppercase">{stat.label}</p>

                                        <p className="mt-1 text-xl font-semibold text-heading">{stat.value}</p>
                                    </div>

                                    <div
                                        className={`${stat.iconClass} h-10 w-10 rounded-xl shadow-sm flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105`}>
                                        <Icon className="text-white h-[18px] w-[18px]" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="rounded-xl border-primary/20 bg-white/80 p-3.5 shadow-sm border">
                    <form onSubmit={handleSearch} className="gap-2.5 lg:flex-row flex flex-col">
                        <div className="relative flex-1">
                            <Search className="left-3.5 h-4 w-4 text-text/70 pointer-events-none absolute top-1/2 -translate-y-1/2" />

                            <input
                                type="text"
                                placeholder="Search by name, email, or role..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-10.5 rounded-xl border-primary/20 bg-background pl-10 pr-3.5 text-sm text-heading placeholder:text-text/70 focus:border-primary/40 focus:bg-white focus:ring-primary/10 w-full border transition-all outline-none focus:ring-2"
                            />
                        </div>

                        <div className="lg:w-52 relative">
                            <Filter className="left-3.5 h-4 w-4 text-text/70 pointer-events-none absolute top-1/2 z-10 -translate-y-1/2" />

                            <select
                                value={roleFilter}
                                onChange={(e) => handleFilterChange(e.target.value)}
                                className="h-10.5 rounded-xl border-primary/20 bg-background pl-10 pr-3.5 text-sm text-heading focus:border-primary/40 focus:bg-white focus:ring-primary/10 w-full appearance-none border transition-all outline-none focus:ring-2">
                                <option value="">All Roles</option>
                                <option value="admin">Admin</option>
                                <option value="HR">HR</option>
                                <option value="Marketing">Marketing</option>
                                <option value="user">User</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="h-10.5 gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white hover:bg-primary/90 focus:ring-primary/40 inline-flex items-center justify-center transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none">
                            <Search className="h-4 w-4" />
                            Search
                        </button>
                    </form>
                </div>

                <div className="rounded-xl border-primary/20 bg-white/80 shadow-sm overflow-hidden border">
                    <div className="px-3 sm:px-4 overflow-x-auto">
                        <table className="border-spacing-x-0 border-spacing-y-2 w-full min-w-[900px] border-separate text-left">
                            <thead>
                                <tr className="text-white">
                                    <th
                                        onClick={() => handleSort("id")}
                                        className="bg-primary px-5 py-3.5 font-semibold first:rounded-l-lg hover:text-white/80 cursor-pointer text-left text-[10px] tracking-[0.1em] uppercase">
                                        <div className="flex items-center">
                                            #
                                            <SortIndicator field="id" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() => handleSort("name")}
                                        className="bg-primary px-5 py-3.5 font-semibold first:rounded-l-lg hover:text-white/80 cursor-pointer text-left text-[10px] tracking-[0.1em] uppercase">
                                        <div className="flex items-center">
                                            Name
                                            <SortIndicator field="name" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() => handleSort("email")}
                                        className="bg-primary px-5 py-3.5 font-semibold first:rounded-l-lg hover:text-white/80 cursor-pointer text-left text-[10px] tracking-[0.1em] uppercase">
                                        <div className="flex items-center">
                                            Email
                                            <SortIndicator field="email" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() => handleSort("role")}
                                        className="bg-primary px-5 py-3.5 font-semibold first:rounded-l-lg hover:text-white/80 cursor-pointer text-left text-[10px] tracking-[0.1em] uppercase">
                                        <div className="flex items-center">
                                            Role
                                            <SortIndicator field="role" />
                                        </div>
                                    </th>

                                    <th
                                        onClick={() => handleSort("created_at")}
                                        className="bg-primary px-5 py-3.5 font-semibold first:rounded-l-lg hover:text-white/80 cursor-pointer text-left text-[10px] tracking-[0.1em] uppercase">
                                        <div className="flex items-center">
                                            Created
                                            <SortIndicator field="created_at" />
                                        </div>
                                    </th>

                                    <th className="px-5 py-3.5 font-semibold bg-primary first:rounded-l-lg last:rounded-r-lg text-right text-[10px] tracking-[0.1em] uppercase last:text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="px-5 py-16 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="mb-3 h-14 w-14 rounded-xl bg-primary/5 flex items-center justify-center">
                                                    <Users className="h-6 w-6 text-primary" />
                                                </div>

                                                <h3 className="text-base font-semibold text-heading">No users found</h3>

                                                <p className="mt-1 text-xs text-text/70">Try changing your search or filter criteria.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    users.data.map((user, index) => {
                                        const RoleIcon = getRoleIcon(user.role);

                                        return (
                                            <tr key={user.id} className="group/record">
                                                <td className={`px-5 py-4 text-xs font-medium text-text/70 ${tableCellClass}`}>{users.from + index}</td>

                                                <td className={`px-5 py-4 ${tableCellClass}`}>
                                                    <div className="flex items-center">
                                                        <div className="h-9 w-9 rounded-xl bg-primary text-white shadow-sm group-hover/record:bg-primary flex shrink-0 items-center justify-center transition-colors duration-200">
                                                            <span className="text-xs font-semibold">{user.name?.charAt(0)?.toUpperCase()}</span>
                                                        </div>

                                                        <div className="ml-2.5 min-w-0">
                                                            <p className="text-sm font-semibold text-heading truncate">{user.name}</p>

                                                            <p className="mt-0.5 text-text/70 text-[10px]">User #{user.id}</p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className={`px-5 py-4 ${tableCellClass}`}>
                                                    <div className="text-xs text-text flex items-center">
                                                        <div className="mr-2 h-7 w-7 rounded-lg bg-background flex shrink-0 items-center justify-center">
                                                            <Mail className="h-3.5 w-3.5 text-text/70" />
                                                        </div>

                                                        <span className="truncate">{user.email}</span>
                                                    </div>
                                                </td>

                                                <td className={`px-5 py-4 ${tableCellClass}`}>
                                                    <span
                                                        className={`gap-1.5 px-2.5 py-1 font-semibold inline-flex items-center rounded-full text-[11px] ${getRoleBadge(
                                                            user.role,
                                                        )}`}>
                                                        <RoleIcon className="h-3 w-3" />
                                                        {user.role}
                                                    </span>
                                                </td>

                                                <td className={`px-5 py-4 ${tableCellClass}`}>
                                                    <div className="text-xs text-text/70 flex items-center">
                                                        <Calendar className="mr-1.5 h-3.5 w-3.5 text-text/70" />

                                                        {new Date(user.created_at).toLocaleDateString("en-US", {
                                                            year: "numeric",
                                                            month: "short",
                                                            day: "numeric",
                                                        })}
                                                    </div>
                                                </td>

                                                <td className={`px-5 py-4 ${tableCellClass}`}>
                                                    <div className="gap-1.5 flex flex-wrap items-center justify-end">
                                                        <Link
                                                            href={route("admin.users.show", user.id)}
                                                            title="View User"
                                                            className={`${tablePillClass} border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200`}>
                                                            <Eye className="h-3.5 w-3.5" />
                                                            View
                                                        </Link>

                                                        <Link
                                                            href={route("admin.users.edit", user.id)}
                                                            title="Edit User"
                                                            className={`${tablePillClass} border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100`}>
                                                            <Pencil className="h-3.5 w-3.5" />
                                                            Edit
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(user)}
                                                            disabled={isDeleting}
                                                            title="Delete User"
                                                            className={`${tablePillClass} border-red-200 bg-red-50 text-red-800 hover:bg-red-100`}>
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                            Delete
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
                        <div className="border-primary/20 bg-background/60 px-5 py-3.5 border-t">
                            <div className="gap-3 sm:flex-row sm:items-center sm:justify-between flex flex-col">
                                <p className="text-xs text-text/70">
                                    Showing <span className="font-semibold text-heading">{users.from}</span> to <span className="font-semibold text-heading">{users.to}</span> of{" "}
                                    <span className="font-semibold text-heading">{users.total}</span> results
                                </p>

                                <div className="gap-1 flex items-center">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            users.prev_page_url &&
                                            router.get(
                                                users.prev_page_url,
                                                {},
                                                {
                                                    preserveScroll: true,
                                                },
                                            )
                                        }
                                        disabled={!users.prev_page_url}
                                        className="h-8 w-8 rounded-lg border-primary/20 bg-white text-text hover:border-primary/40 hover:bg-primary/90 hover:text-white flex items-center justify-center border transition-all disabled:cursor-not-allowed disabled:opacity-40">
                                        <ChevronLeft className="h-3.5 w-3.5" />
                                    </button>

                                    {users.links.map((link, index) => {
                                        if (!link.url) {
                                            return (
                                                <span
                                                    key={index}
                                                    className="h-8 min-w-8 rounded-lg px-1.5 text-xs text-text/70 flex items-center justify-center"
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
                                                        },
                                                    )
                                                }
                                                className={`h-8 min-w-8 rounded-lg px-2 text-xs font-medium flex items-center justify-center transition-all ${
                                                    link.active
                                                        ? "bg-primary text-white shadow-sm"
                                                        : "border-primary/20 bg-white text-text hover:border-primary/40 hover:bg-primary/90 hover:text-white border "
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
                                                },
                                            )
                                        }
                                        disabled={!users.next_page_url}
                                        className="h-8 w-8 rounded-lg border-primary/20 bg-white text-text hover:border-primary/40 hover:bg-primary/90 hover:text-white flex items-center justify-center border transition-all disabled:cursor-not-allowed disabled:opacity-40">
                                        <ChevronRight className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <AdminConfirmModal
                show={Boolean(pendingDelete)}
                title="Delete user"
                message={`Delete "${pendingDelete?.name ?? ""}" permanently?`}
                confirmText="Delete"
                danger
                loading={isDeleting}
                error={deleteError}
                onConfirm={confirmDelete}
                onClose={() => setPendingDelete(null)}
            />
        </AdminLayout>
    );
}
