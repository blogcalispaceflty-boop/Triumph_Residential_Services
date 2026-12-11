// resources/js/Pages/Admin/PublicLinks/Index.jsx

import React, { useState } from "react";
import { Head, Link, router } from "@inertiajs/react";
import { LayoutList, Plus, Search, ArrowUpDown, X, Pencil, Trash2, ChevronLeft, ChevronRight, CheckCircle, CircleOff } from "lucide-react";
import AdminLayout from "@/Layouts/AdminLayout";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminConfirmModal from "@/Components/AdminConfirmModal";
import Config from "@/Pages/Config";
import RouteList from "@/Pages/Admin/RouteList";

const tableCellClass =
    "border-y border-heading/10 bg-background/60 transition-colors group-hover/record:bg-background first:rounded-l-lg first:border-l-[3px] first:border-l-secondary last:rounded-r-lg last:border-r";

const pillClass =
    "inline-flex min-h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

export default function Index({ publicLinks, filters = {} }) {
    const [pendingAction, setPendingAction] = useState(null);
    const [busy, setBusy] = useState(false);
    const [actionError, setActionError] = useState("");
    const [selectedRows, setSelectedRows] = useState([]);
    const [showRouteList, setShowRouteList] = useState(false);
    const [search, setSearch] = useState(filters.search || "");
    const [sortField, setSortField] = useState(filters.sort_field || "sort_order");
    const [sortDirection, setSortDirection] = useState(filters.sort_direction || "asc");
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedRows(data.map((item) => item.id));
        } else {
            setSelectedRows([]);
        }
    };
    const handleSelectRow = (id) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    };
    const bulkStatus = (status) => {
        if (!selectedIds.length || busy) return;

        setActionError("");
        setPendingAction({ type: "status", status, ids: selectedIds });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            route("admin.public-links.index"),
            {
                search: search,
                sort_field: sortField,
                sort_direction: sortDirection,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleSort = (field) => {
        const direction = sortField === field && sortDirection === "asc" ? "desc" : "asc";
        setSortField(field);
        setSortDirection(direction);
        router.get(
            route("admin.public-links.index"),
            {
                search: search,
                sort_field: field,
                sort_direction: direction,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleClearSearch = () => {
        setSearch("");
        router.get(
            route("admin.public-links.index"),
            {
                search: "",
                sort_field: sortField,
                sort_direction: sortDirection,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleDelete = (id, label) => {
        if (busy) return;

        setActionError("");
        setPendingAction({ type: "delete", id, label });
    };

    const confirmAction = () => {
        if (!pendingAction || busy) return;

        setBusy(true);
        setActionError("");

        const deleting = pendingAction.type === "delete";
        const options = {
            preserveScroll: true,
            onSuccess: (page) => {
                if (page.props.flash?.error) {
                    setActionError(page.props.flash.error);
                    return;
                }

                if (deleting) {
                    setSelectedRows((rows) => rows.filter((id) => id !== pendingAction.id));
                } else {
                    setSelectedRows([]);
                }

                toast.success(deleting ? "Public link deleted successfully." : "Status updated successfully.");
                setPendingAction(null);
            },
            onError: () => setActionError(deleting ? "Failed to delete public link." : "Unable to update status."),
            onFinish: () => setBusy(false),
        };

        if (deleting) {
            router.delete(route("admin.public-links.destroy", pendingAction.id), options);
            return;
        }

        router.post(
            route("admin.public-route.bulk-status"),
            {
                ids: pendingAction.ids,
                status: pendingAction.status,
            },
            options,
        );
    };

    const getSortIcon = (field) => {
        if (sortField !== field) {
            return <ArrowUpDown className="w-3 h-3 ml-1 inline" />;
        }
        return <ArrowUpDown className={`w-3 h-3 ml-1 inline transform ${sortDirection === "asc" ? "" : "rotate-180"}`} />;
    };

    const StatusBadge = ({ status }) => {
        return (
            <span className={`gap-1.5 px-2.5 py-1 text-xs font-medium inline-flex items-center rounded-full ${status ? "bg-accent/15 text-heading " : "bg-background text-text "}`}>
                {status ? (
                    <>
                        <CheckCircle className="w-3 h-3" />
                        Active
                    </>
                ) : (
                    <>
                        <CircleOff className="w-3 h-3" />
                        Inactive
                    </>
                )}
            </span>
        );
    };

    const { data, links, from, to, total } = publicLinks;
    const selectedIds = data.filter((link) => selectedRows.includes(link.id)).map((link) => link.id);
    const deleting = pendingAction?.type === "delete";

    return (
        <AdminLayout>
            <Head title="Public Links Management" />

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="px-4 sm:px-6 lg:px-8 py-8 mx-auto">
                {/* Header */}
                <div className="sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 flex flex-col">
                    <div>
                        <h1 className="text-2xl font-bold text-heading gap-3 flex items-center">
                            <LayoutList className="w-8 h-8 text-primary" />
                            Public Links
                        </h1>
                        <p className="mt-1 text-sm text-text">Manage your public links and navigation items</p>
                    </div>
                    <div className="gap-2 flex items-center">
                        <button type="button" onClick={() => setShowRouteList(true)} className={`${pillClass} border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200`}>
                            <LayoutList className="w-4 h-4" />
                            Route List
                        </button>

                        <Link href={route("admin.public-links.create")} className={`${pillClass} border-emerald-200 bg-emerald-100 text-emerald-800 hover:bg-emerald-200`}>
                            <Plus className="w-4 h-4" />
                            Add Public Link
                        </Link>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="bg-white rounded-xl shadow-sm border-primary/15 p-4 mb-6 border">
                    <form onSubmit={handleSearch} className="gap-3 flex items-center">
                        <div className="relative flex-1">
                            <Search className="left-3 text-text/55 w-4 h-4 absolute top-1/2 -translate-y-1/2 transform" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by number, label, or route name..."
                                className="pl-9 pr-10 py-2 bg-background border-primary/15 rounded-lg text-heading placeholder-text/60 focus:ring-primary/30 w-full border transition-all focus:border-transparent focus:ring-2 focus:outline-none"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={handleClearSearch}
                                    className="right-3 text-text/55 hover:text-text absolute top-1/2 -translate-y-1/2 transform transition-colors">
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <button type="submit" className={`${pillClass} border-primary bg-primary text-white hover:bg-primary/90`}>
                            Search
                        </button>
                    </form>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm border-primary/15 overflow-hidden border">
                    {selectedIds.length > 0 && (
                        <div className="gap-2 mb-4 p-2 flex">
                            <button type="button" onClick={() => bulkStatus(1)} className={`${pillClass} border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100`}>
                                Active
                            </button>

                            <button type="button" onClick={() => bulkStatus(0)} className={`${pillClass} border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200`}>
                                Inactive
                            </button>
                        </div>
                    )}
                    <div className="px-3 sm:px-4 overflow-x-auto" role="region" aria-label="Public links table" tabIndex={0}>
                        <table className="border-spacing-x-0 border-spacing-y-2 text-sm text-text w-full min-w-[860px] border-separate text-left">
                            <thead>
                                <tr className="text-xs font-semibold tracking-wide text-white uppercase">
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        <input
                                            type="checkbox"
                                            checked={data.length > 0 && selectedIds.length === data.length}
                                            onChange={handleSelectAll}
                                            className="h-4 w-4 rounded border-primary/15 text-primary focus:ring-primary/30 cursor-pointer focus:ring-2 focus:ring-offset-0"
                                        />
                                    </th>
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        <button onClick={() => handleSort("number")} className="gap-1 hover:text-white/80 flex items-center transition-colors">
                                            Number
                                            {getSortIcon("number")}
                                        </button>
                                    </th>
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        <button onClick={() => handleSort("label")} className="gap-1 hover:text-white/80 flex items-center transition-colors">
                                            Label
                                            {getSortIcon("label")}
                                        </button>
                                    </th>
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        Route Name
                                    </th>
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        URL
                                    </th>
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        Status
                                    </th>
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        Created
                                    </th>
                                    <th scope="col" className="bg-primary px-4 py-3 first:rounded-l-lg last:rounded-r-lg last:text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="rounded-lg border-heading/10 bg-background/60 px-4 py-8 text-text/70 border text-center">
                                            No public links found.
                                        </td>
                                    </tr>
                                ) : (
                                    data.map((link, index) => (
                                        <tr key={link.id} className="group/record">
                                            <td className={`px-4 py-3 ${tableCellClass}`}>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedRows.includes(link.id)}
                                                    onChange={() => handleSelectRow(link.id)}
                                                    className="h-4 w-4 rounded border-primary/15 text-primary focus:ring-primary/30 cursor-pointer focus:ring-2 focus:ring-offset-0"
                                                />
                                            </td>
                                            <td className={`px-4 py-3 font-medium text-heading ${tableCellClass}`}>{index + 1}</td>
                                            <td className={`px-4 py-3 ${tableCellClass}`}>{link.label}</td>
                                            <td className={`px-4 py-3 text-sm ${tableCellClass}`}>
                                                <code className="px-2 py-1 bg-background rounded text-xs text-text">{link.route_name || "-"}</code>
                                            </td>
                                            <td className={`px-4 py-3 text-sm ${tableCellClass}`}>
                                                {link.url ? (
                                                    <a
                                                        href={`${Config.ORIGIN}${link.url}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-primary gap-1 flex items-center hover:underline">
                                                        <span className="inline-block max-w-[150px]">{`${Config.ORIGIN}${link.url}`}</span>
                                                    </a>
                                                ) : (
                                                    "-"
                                                )}
                                            </td>
                                            <td className={`px-4 py-3 ${tableCellClass}`}>
                                                <StatusBadge status={link.status} />
                                            </td>
                                            <td className={`px-4 py-3 text-sm text-text/70 ${tableCellClass}`}>
                                                {new Date(link.created_at).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric",
                                                })}
                                            </td>
                                            <td className={`px-4 py-3 ${tableCellClass}`}>
                                                <div className="gap-1.5 flex items-center justify-end">
                                                    <Link
                                                        href={route("admin.public-links.edit", link.id)}
                                                        className={`${pillClass} border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100`}
                                                        title="Edit">
                                                        <Pencil aria-hidden="true" className="h-3.5 w-3.5" />
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(link.id, link.label)}
                                                        type="button"
                                                        className={`${pillClass} border-red-200 bg-red-50 text-red-800 hover:bg-red-100`}
                                                        title="Delete">
                                                        <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        {total > 0 && (
                            <div className="px-4 py-3 border-primary/15 gap-3 bg-background flex flex-wrap items-center justify-between border-t">
                                <div className="text-sm text-text">
                                    Showing <span className="font-medium">{from}</span> to <span className="font-medium">{to}</span> of <span className="font-medium">{total}</span>{" "}
                                    results
                                </div>
                                <div className="gap-1 flex items-center">
                                    {links.map((link, index) => {
                                        if (link.url === null) {
                                            return (
                                                <span key={index} className="px-3 py-1.5 text-sm text-text/55 bg-background cursor-not-allowed rounded-full">
                                                    {link.label === "pagination.previous" ? (
                                                        <ChevronLeft className="w-4 h-4" />
                                                    ) : link.label === "pagination.next" ? (
                                                        <ChevronRight className="w-4 h-4" />
                                                    ) : (
                                                        link.label
                                                    )}
                                                </span>
                                            );
                                        }

                                        const isActive = link.active;
                                        return (
                                            <Link
                                                key={index}
                                                href={link.url}
                                                className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                                                    isActive ? "bg-primary text-white hover:bg-heading" : "text-text hover:bg-secondary/30 "
                                                }`}
                                                preserveScroll>
                                                {link.label === "pagination.previous" ? (
                                                    <ChevronLeft className="w-4 h-4" />
                                                ) : link.label === "pagination.next" ? (
                                                    <ChevronRight className="w-4 h-4" />
                                                ) : (
                                                    link.label
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {showRouteList && (
                <div className="inset-0 bg-black/70 fixed z-[9999] flex items-center justify-center">
                    <div className="bg-white rounded-2xl shadow-2xl flex h-[90vh] w-[90vw] flex-col overflow-hidden">
                        {/* Header */}
                        <div className="px-6 py-4 flex items-center justify-between border-b">
                            <h2 className="text-xl font-bold text-heading">Route Explorer</h2>

                            <button onClick={() => setShowRouteList(false)} className="p-2 rounded-lg bg-primary hover:bg-heading text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-4 flex-1 overflow-auto">
                            <RouteList />
                        </div>
                    </div>
                </div>
            )}
            <AdminConfirmModal
                show={Boolean(pendingAction)}
                title={deleting ? "Delete public link" : "Change link status"}
                message={
                    deleting
                        ? `Delete "${pendingAction.label}" permanently?`
                        : `Mark ${pendingAction?.ids?.length ?? 0} selected link(s) as ${pendingAction?.status === 1 ? "active" : "inactive"}?`
                }
                confirmText={deleting ? "Delete" : "Update status"}
                danger={deleting}
                loading={busy}
                error={actionError}
                onConfirm={confirmAction}
                onClose={() => setPendingAction(null)}
            />
        </AdminLayout>
    );
}
