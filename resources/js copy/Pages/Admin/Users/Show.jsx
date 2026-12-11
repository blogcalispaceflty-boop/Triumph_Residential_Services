import React from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import {
    ArrowLeft,
    Mail,
    Calendar,
    Shield,
    BadgeCheck,
    Users,
    User,
    Edit,
} from "lucide-react";

export default function Show({ user }) {
    const roles = {
        admin: { icon: Shield, description: "Full system access" },
        user: { icon: User, description: "Standard user access" },
        HR: { icon: BadgeCheck, description: "Human Resources access" },
        Marketing: { icon: BadgeCheck, description: "Marketing access" },
    };
    const role = roles[user.role] || roles.user;
    const RoleIcon = role.icon;
    const infoCards = [
        { label: "Name", value: user.name, icon: Users },
        { label: "Email", value: user.email, icon: Mail },
        { label: "Role", value: user.role, icon: Shield },
        {
            label: "Created Date",
            value: user.created_at
                ? new Date(user.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                  })
                : "—",
            icon: Calendar,
        },
    ];
    return (
        <AdminLayout>
            <Head title={`User Details - ${user.name}`} />
            <div className="mx-auto max-w-4xl">
                <Link
                    href={route("admin.users.index")}
                    className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-text hover:text-primary"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Users
                </Link>
                <div className="overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
                    <div className="relative overflow-hidden border-b border-primary/20 bg-primary/10 px-5 py-6 sm:px-6">
                        <svg
                            aria-hidden="true"
                            className="pointer-events-none absolute right-0 top-0 h-full w-48 text-primary/10"
                            viewBox="0 0 180 120"
                            fill="none"
                        >
                            <circle
                                cx="150"
                                cy="0"
                                r="80"
                                stroke="currentColor"
                                strokeWidth="22"
                            />
                            <circle
                                cx="180"
                                cy="120"
                                r="60"
                                stroke="currentColor"
                                strokeWidth="12"
                            />
                        </svg>
                        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-semibold text-white">
                                    {user.name?.charAt(0)?.toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                    <h2 className="break-words text-lg font-semibold text-heading">
                                        {user.name}
                                    </h2>
                                    <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-primary">
                                        <RoleIcon className="h-3.5 w-3.5" />
                                        {user.role}
                                    </span>
                                </div>
                            </div>
                            <Link
                                href={route("admin.users.edit", user.id)}
                                className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary/90 sm:self-auto"
                            >
                                <Edit className="h-4 w-4" />
                                Edit User
                            </Link>
                        </div>
                    </div>
                    <div className="p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-heading">
                            User Information
                        </h3>
                        <p className="mb-4 mt-1 text-xs text-text/75">
                            Account details and access information
                        </p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {infoCards.map(({ label, value, icon: Icon }) => (
                                <div
                                    key={label}
                                    className="flex items-center gap-3 rounded-xl border border-primary/15 bg-background/60 p-4 transition hover:border-primary/30 hover:bg-primary/5"
                                >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-semibold uppercase tracking-wide text-text/70">
                                            {label}
                                        </p>
                                        <p className="mt-1 break-words text-sm font-medium text-heading">
                                            {value}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex items-start gap-3 rounded-xl border border-secondary/20 bg-secondary/5 p-4">
                            <div className="rounded-lg bg-secondary/10 p-2 text-secondary">
                                <RoleIcon className="h-4 w-4" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-heading">
                                    {user.role} Access
                                </p>
                                <p className="mt-1 text-xs text-text/75">
                                    {role.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
