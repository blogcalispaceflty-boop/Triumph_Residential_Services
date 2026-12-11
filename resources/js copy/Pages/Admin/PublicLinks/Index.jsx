// resources/js/Pages/Admin/PublicLinks/Index.jsx

import React, { useState } from "react";
import { Head, Link, router } from "@inertiajs/react";
import {
    LayoutList,
    Plus,
    Search,
    ArrowUpDown,
    X,
    Pencil,
    Trash2,
    ChevronLeft,
    ChevronRight,
    CheckCircle,
    CircleOff,
} from "lucide-react";
import AdminLayout from "@/Layouts/AdminLayout";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Swal from "sweetalert2";
import Config from "@/Pages/Config";
import RouteList from "@/Pages/Admin/RouteList";

export default function Index({ publicLinks, filters }) {
    const [selectedRows, setSelectedRows] = useState([]);
    const [showRouteList, setShowRouteList] = useState(false);
    const [search, setSearch] = useState(filters.search || "");
    const [sortField, setSortField] = useState(
        filters.sort_field || "sort_order",
    );
    const [sortDirection, setSortDirection] = useState(
        filters.sort_direction || "asc",
    );
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedRows(data.map((item) => item.id));
        } else {
            setSelectedRows([]);
        }
    };
    const handleSelectRow = (id) => {
        setSelectedRows((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id],
        );
    };
    const bulkStatus = (status) => {
        Swal.fire({
            title: "Change Status?",
            text: `Update ${selectedRows.length} selected record(s)?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, Update",
            confirmButtonColor: "#8A3234",
        }).then((result) => {
            if (!result.isConfirmed) return;

            router.post(
                route("admin.public-route.bulk-status"),
                {
                    ids: selectedRows,
                    status: status, // 0 or 1
                },
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        toast.success("Status updated successfully.");
                        setSelectedRows([]);
                    },
                    onError: () => {
                        toast.error("Unable to update status.");
                    },
                },
            );
        });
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
        const direction =
            sortField === field && sortDirection === "asc" ? "desc" : "asc";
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
        Swal.fire({
            title: "Delete Public Link?",
            html: `Are you sure you want to delete "<strong>${label}</strong>"?<br/><span class="text-sm text-text/70">This action cannot be undone.</span>`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#8A3234",
            cancelButtonColor: "#50372B",
            confirmButtonText: "Delete",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                popup: " ",
                title: "",
                htmlContainer: "",
                confirmButton: " ",
                cancelButton: " ",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route("admin.public-links.destroy", id), {
                    onSuccess: () => {
                        toast.success("Public link deleted successfully.");
                    },
                    onError: () => {
                        toast.error("Failed to delete public link.");
                    },
                });
            }
        });
    };

    const getSortIcon = (field) => {
        if (sortField !== field) {
            return <ArrowUpDown className="w-3 h-3 ml-1 inline" />;
        }
        return (
            <ArrowUpDown
                className={`w-3 h-3 ml-1 inline transform ${sortDirection === "asc" ? "" : "rotate-180"}`}
            />
        );
    };

    const StatusBadge = ({ status }) => {
        return (
            <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    status
                        ? "bg-accent/15  text-heading "
                        : "bg-background  text-text "
                }`}
            >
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

            <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-heading  flex items-center gap-3">
                            <LayoutList className="w-8 h-8 text-primary " />
                            Public Links
                        </h1>
                        <p className="mt-1 text-sm text-text ">
                            Manage your public links and navigation items
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setShowRouteList(true)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-heading text-white rounded-lg transition"
                        >
                            <LayoutList className="w-4 h-4" />
                            Route List
                        </button>

                        <Link
                            href={route("admin.public-links.create")}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-heading text-white rounded-lg transition"
                        >
                            <Plus className="w-4 h-4" />
                            Add Public Link
                        </Link>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="bg-white  rounded-xl shadow-sm border border-primary/15  p-4 mb-6">
                    <form
                        onSubmit={handleSearch}
                        className="flex items-center gap-3"
                    >
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text/55  w-4 h-4" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by number, label, or route name..."
                                className="w-full pl-9 pr-10 py-2 bg-background  border border-primary/15  rounded-lg text-heading  placeholder-text/60  focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-transparent transition-all"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={handleClearSearch}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text/55 hover:text-text   transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-primary hover:bg-heading text-white font-medium rounded-lg transition-colors duration-150 whitespace-nowrap"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {/* Table */}
                <div className="bg-white  rounded-xl shadow-sm border border-primary/15  overflow-hidden">
                    {selectedRows.length > 0 && (
                        <div className="flex gap-2 mb-4 p-2">
                            <button
                                onClick={() => bulkStatus(1)}
                                className="px-4 py-2 bg-heading text-white rounded-lg"
                            >
                                Active
                            </button>

                            <button
                                onClick={() => bulkStatus(0)}
                                className="px-4 py-2 bg-secondary text-white rounded-lg"
                            >
                                Inactive
                            </button>
                        </div>
                    )}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-text ">
                            <thead className="text-xs uppercase bg-background  text-text  border-b border-primary/15 ">
                                <tr>
                                    <th className="px-4 py-3">
                                        <input
                                            type="checkbox"
                                            checked={
                                                data.length > 0 &&
                                                selectedRows.length ===
                                                    data.length
                                            }
                                            onChange={handleSelectAll}
                                            className="
                                                h-4 w-4
                                                rounded
                                                border-primary/15
                                                text-primary
                                                focus:ring-2
                                                focus:ring-primary/30
                                                focus:ring-offset-0
                                                cursor-pointer
                                                
                                                
                                                
                                            "
                                        />
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        <button
                                            onClick={() => handleSort("number")}
                                            className="flex items-center gap-1 hover:text-heading  transition-colors"
                                        >
                                            Number
                                            {getSortIcon("number")}
                                        </button>
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        <button
                                            onClick={() => handleSort("label")}
                                            className="flex items-center gap-1 hover:text-heading  transition-colors"
                                        >
                                            Label
                                            {getSortIcon("label")}
                                        </button>
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Route Name
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        URL
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 font-semibold">
                                        Created
                                    </th>
                                    <th className="px-4 py-3 font-semibold text-center">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-primary/15 ">
                                {data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="8"
                                            className="px-4 py-8 text-center text-text/70 "
                                        >
                                            No public links found.
                                        </td>
                                    </tr>
                                ) : (
                                    data.map((link, index) => (
                                        <tr
                                            key={link.id}
                                            className="hover:bg-background  transition-colors"
                                        >
                                            <td className="px-4 py-3">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedRows.includes(
                                                        link.id,
                                                    )}
                                                    onChange={() =>
                                                        handleSelectRow(link.id)
                                                    }
                                                    className="
                                                        h-4 w-4
                                                        rounded
                                                        border-primary/15
                                                        text-primary
                                                        focus:ring-2
                                                        focus:ring-primary/30
                                                        focus:ring-offset-0
                                                        cursor-pointer
                                                        
                                                        
                                                        
                                                    "
                                                />
                                            </td>
                                            <td className="px-4 py-3 font-medium text-heading ">
                                                {index + 1}
                                            </td>
                                            <td className="px-4 py-3">
                                                {link.label}
                                            </td>
                                            <td className="px-4 py-3 text-sm">
                                                <code className="px-2 py-1 bg-background  rounded text-xs text-text ">
                                                    {link.route_name || "-"}
                                                </code>
                                            </td>
                                            <td className="px-4 py-3 text-sm">
                                                {link.url ? (
                                                    <a
                                                        href={`${Config.ORIGIN}${link.url}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-primary  hover:underline flex items-center gap-1"
                                                    >
                                                        <span className="max-w-[150px] inline-block">
                                                            {`${Config.ORIGIN}${link.url}`}
                                                        </span>
                                                    </a>
                                                ) : (
                                                    "-"
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <StatusBadge
                                                    status={link.status}
                                                />
                                            </td>
                                            <td className="px-4 py-3 text-sm text-text/70 ">
                                                {new Date(
                                                    link.created_at,
                                                ).toLocaleDateString("en-US", {
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric",
                                                })}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-center gap-1">
                                                    <Link
                                                        href={route(
                                                            "admin.public-links.edit",
                                                            link.id,
                                                        )}
                                                        className="p-1.5 text-primary hover:text-primary   hover:bg-secondary/20  rounded-lg transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </Link>
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                link.id,
                                                                link.label,
                                                            )
                                                        }
                                                        className="p-1.5 text-primary hover:text-primary   hover:bg-primary/10  rounded-lg transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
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
                            <div className="px-4 py-3 border-t border-primary/15  flex items-center justify-between flex-wrap gap-3 bg-background ">
                                <div className="text-sm text-text ">
                                    Showing{" "}
                                    <span className="font-medium">{from}</span>{" "}
                                    to <span className="font-medium">{to}</span>{" "}
                                    of{" "}
                                    <span className="font-medium">{total}</span>{" "}
                                    results
                                </div>
                                <div className="flex items-center gap-1">
                                    {links.map((link, index) => {
                                        if (link.url === null) {
                                            return (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1.5 text-sm text-text/55  rounded-lg bg-background  cursor-not-allowed"
                                                >
                                                    {link.label ===
                                                    "pagination.previous" ? (
                                                        <ChevronLeft className="w-4 h-4" />
                                                    ) : link.label ===
                                                      "pagination.next" ? (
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
                                                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                                                    isActive
                                                        ? "bg-primary text-white hover:bg-heading"
                                                        : "text-text  hover:bg-secondary/30 "
                                                }`}
                                                preserveScroll
                                            >
                                                {link.label ===
                                                "pagination.previous" ? (
                                                    <ChevronLeft className="w-4 h-4" />
                                                ) : link.label ===
                                                  "pagination.next" ? (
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
                <div className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center">
                    <div className="w-[90vw] h-[90vh] bg-white  rounded-2xl shadow-2xl flex flex-col overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b ">
                            <h2 className="text-xl font-bold text-heading ">
                                Route Explorer
                            </h2>

                            <button
                                onClick={() => setShowRouteList(false)}
                                className="p-2 rounded-lg bg-primary hover:bg-heading text-white"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-auto p-4">
                            <RouteList />
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
