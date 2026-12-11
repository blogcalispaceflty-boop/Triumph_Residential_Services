import React, { useState, useEffect } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import { Search, Eye, Trash2, Mail, Phone, Calendar, RefreshCw, User, X, Loader2, CheckCircle2, MapPin } from "lucide-react";
import AdminConfirmModal from "@/Components/AdminConfirmModal";

const tableCellClass =
    "border-y border-heading/10 bg-background/60 transition-colors group-hover/record:bg-background first:rounded-l-lg first:border-l-[3px] first:border-l-secondary last:rounded-r-lg last:border-r last:text-right";

const tablePillClass =
    "inline-flex min-h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-40";

const ContactsIndex = ({ contacts, filters }) => {
    const { flash } = usePage().props;

    const [search, setSearch] = useState(filters?.search || "");
    const [showConfirm, setShowConfirm] = useState(false);
    const [contactToDelete, setContactToDelete] = useState(null);
    const [selectedContact, setSelectedContact] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    // ─── Loading states ───────────────────────────────
    const [searching, setSearching] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [pageLoading, setPageLoading] = useState(false);

    const { delete: destroy } = useForm();

    // Global Inertia navigation listener → shows top progress bar
    useEffect(() => {
        const removeStart = router.on("start", () => setPageLoading(true));
        const removeFinish = router.on("finish", () => setPageLoading(false));
        return () => {
            removeStart();
            removeFinish();
        };
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        setSearching(true);

        router.get(
            route("admin.contacts.index"),
            { search: search || null },
            {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => setSearching(false),
            },
        );
    };

    const handleReset = () => {
        setSearch("");
        setSearching(true);

        router.get(
            route("admin.contacts.index"),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => setSearching(false),
            },
        );
    };

    const handleDelete = () => {
        if (!contactToDelete || deleting) return;
        setDeleteError("");
        setDeleting(true);

        destroy(route("admin.contacts.destroy", contactToDelete.id), {
            preserveScroll: true,
            onSuccess: (page) => {
                if (page.props.flash?.error) {
                    setDeleteError(page.props.flash.error);
                    return;
                }
                setShowConfirm(false);
                setContactToDelete(null);

                if (selectedContact?.id === contactToDelete.id) {
                    setSelectedContact(null);
                    setShowDetailModal(false);
                }
            },
            onError: () => setDeleteError("The contact could not be deleted. Please try again."),
            onFinish: () => setDeleting(false),
        });
    };

    const openDetailModal = (contact) => {
        setSelectedContact(contact);
        setShowDetailModal(true);
    };

    const closeDetailModal = () => {
        setShowDetailModal(false);
        setSelectedContact(null);
    };

    const formatDate = (dateString) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const formatMoveInDate = (dateString) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    return (
        <AdminLayout>
            <Head title="Contact Submissions" />

            {pageLoading && (
                <div className="left-0 top-0 bg-primary/10 fixed z-[200] h-[3px] w-full overflow-hidden">
                    <div className="animate-pulse bg-primary h-full w-1/3" />
                </div>
            )}

            {flash?.success && (
                <div className="right-4 top-4 gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-medium text-white shadow-lg fixed z-[150] flex items-center">
                    <CheckCircle2 className="h-4 w-4" />
                    {flash.success}
                </div>
            )}

            <div className="mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-heading">Contact Submissions</h1>
                    <p className="mt-1 text-sm text-text/70">Manage contact form submissions.</p>
                </div>

                <div className="mb-5 gap-4 sm:grid-cols-2 lg:grid-cols-3 grid grid-cols-1">
                    <div className="rounded-xl border-primary/20 bg-white/80 p-4 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-text/70">Total Submissions</p>
                                <p className="mt-1 text-2xl font-bold text-heading">{contacts.total}</p>
                            </div>
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Mail className="h-5 w-5 text-primary" />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border-primary/20 bg-white/80 p-4 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-text/70">This Month (Page)</p>
                                <p className="mt-1 text-2xl font-bold text-heading">
                                    {
                                        contacts.data.filter((contact) => {
                                            const date = new Date(contact.created_at);
                                            const now = new Date();
                                            return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
                                        }).length
                                    }
                                </p>
                            </div>
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Calendar className="h-5 w-5 text-primary" />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border-primary/20 bg-white/80 p-4 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-text/70">With Phone (Page)</p>
                                <p className="mt-1 text-2xl font-bold text-heading">{contacts.data.filter((contact) => contact.phone).length}</p>
                            </div>
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Phone className="h-5 w-5 text-primary" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-5 rounded-xl border-primary/20 bg-white/80 p-4 shadow-sm border">
                    <form onSubmit={handleSearch} className="gap-3 sm:flex-row flex flex-col">
                        <div className="relative flex-1">
                            <Search className="left-3 text-text/70 absolute top-1/2 h-[18px] w-[18px] -translate-y-1/2" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                disabled={searching}
                                placeholder="Search by name, email, phone, subject..."
                                className="rounded-lg border-primary/20 bg-white pl-10 pr-3 text-sm text-heading focus:border-primary focus:ring-primary/20 h-[40px] w-full border transition outline-none focus:ring-2 disabled:opacity-60"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={searching}
                            className="gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary/90 flex h-[40px] items-center justify-center transition disabled:opacity-70">
                            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                            {searching ? "Searching..." : "Search"}
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            disabled={searching}
                            className="gap-2 rounded-lg border-primary/20 bg-white px-5 text-sm font-medium text-heading hover:border-primary hover:bg-primary/5 flex h-[40px] items-center justify-center border transition disabled:opacity-60">
                            <RefreshCw className="h-4 w-4" />
                            Reset
                        </button>
                    </form>
                </div>

                <div className="rounded-xl border-primary/20 bg-white/80 shadow-sm relative overflow-hidden border">
                    {contacts.data.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <div className="mb-4 h-12 w-12 rounded-xl bg-primary/10 mx-auto flex items-center justify-center">
                                <Mail className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-base font-semibold text-heading">No contact submissions found</h3>
                            <p className="mt-1 text-sm text-text/70">Contact form submissions will appear here.</p>
                        </div>
                    ) : (
                        <>
                            <div className="px-3 sm:px-4 overflow-x-auto">
                                <table className="border-spacing-x-0 border-spacing-y-2 w-full min-w-[1000px] border-separate text-left">
                                    <thead>
                                        <tr className="text-white">
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                #
                                            </th>
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                Contact
                                            </th>
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                Phone
                                            </th>
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                Subject
                                            </th>
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                Message
                                            </th>
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                Move-In
                                            </th>
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                Date
                                            </th>
                                            <th className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {contacts.data.map((contact, index) => (
                                            <tr key={contact.id} className="group/record">
                                                <td className={`px-4 py-3 ${tableCellClass}`}>{index + 1}</td>

                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    <div className="gap-3 flex items-center">
                                                        <div className="h-9 w-9 bg-primary/10 flex shrink-0 items-center justify-center rounded-full">
                                                            <User className="h-4 w-4 text-primary" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-semibold text-heading truncate">{contact.name}</p>
                                                            <p className="text-xs text-text/70 truncate">{contact.email}</p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    {contact.phone ? (
                                                        <div className="gap-2 text-sm text-text flex items-center">
                                                            <Phone className="h-4 w-4 text-primary" />
                                                            <span>{contact.phone}</span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-sm text-text/70">-</span>
                                                    )}
                                                </td>

                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    <p className="text-sm font-medium text-heading max-w-[180px] truncate">{contact.subject || "-"}</p>
                                                </td>

                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    <p className="text-sm text-text/70 max-w-[260px] truncate">{contact.message || "-"}</p>
                                                </td>

                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    {contact.move_in_date ? (
                                                        <div className="gap-2 text-xs text-text flex items-center whitespace-nowrap">
                                                            <MapPin className="h-4 w-4 text-primary" />
                                                            {formatMoveInDate(contact.move_in_date)}
                                                        </div>
                                                    ) : (
                                                        <span className="text-sm text-text/70">-</span>
                                                    )}
                                                </td>

                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    <div className="gap-2 text-xs text-text/70 flex items-center whitespace-nowrap">
                                                        <Calendar className="h-4 w-4" />
                                                        {formatDate(contact.created_at)}
                                                    </div>
                                                </td>

                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    <div className="gap-1.5 flex flex-wrap items-center justify-end">
                                                        <button
                                                            type="button"
                                                            onClick={() => openDetailModal(contact)}
                                                            className={`${tablePillClass} border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200`}
                                                            title="View Details">
                                                            <Eye className="h-4 w-4" />
                                                            View
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setDeleteError("");
                                                                setContactToDelete(contact);
                                                                setShowConfirm(true);
                                                            }}
                                                            className={`${tablePillClass} border-red-200 bg-red-50 text-red-800 hover:bg-red-100`}
                                                            title="Delete">
                                                            <Trash2 className="h-4 w-4" />
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {contacts.links.length > 3 && (
                                <div className="gap-3 border-primary/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between flex flex-col border-t">
                                    <p className="text-xs text-text/70">
                                        Showing {contacts.from} to {contacts.to} of {contacts.total} results
                                    </p>

                                    <div className="gap-1 flex items-center">
                                        {contacts.links.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || "#"}
                                                preserveScroll
                                                className={`h-8 min-w-8 rounded-lg px-2 text-xs font-medium flex items-center justify-center transition ${
                                                    link.active ? "bg-primary text-white" : "text-text hover:bg-primary/5 "
                                                } ${!link.url ? "pointer-events-none opacity-40" : ""}`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {showDetailModal && selectedContact && (
                <div className="inset-0 bg-black/50 p-4 backdrop-blur-sm fixed z-[100] flex items-center justify-center" onClick={closeDetailModal}>
                    <div className="max-w-2xl rounded-2xl border-primary/20 bg-white shadow-2xl w-full overflow-hidden border" onClick={(e) => e.stopPropagation()}>
                        <div className="border-primary/20 bg-primary/5 px-5 py-4 flex items-center justify-between border-b">
                            <div className="gap-3 flex items-center">
                                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-base font-semibold text-heading">Contact Details</h2>
                                    <p className="text-xs text-text/70">Submission #{selectedContact.id}</p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={closeDetailModal}
                                className="h-8 w-8 rounded-lg text-text/70 hover:bg-primary/10 hover:text-heading flex items-center justify-center transition">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="p-5 max-h-[70vh] overflow-y-auto">
                            <div className="gap-4 sm:grid-cols-2 grid grid-cols-1">
                                <div className="rounded-xl border-primary/20 bg-primary/5 p-4 border">
                                    <div className="mb-2 gap-2 text-xs font-medium text-text/70 flex items-center">
                                        <User className="h-4 w-4 text-primary" />
                                        Name
                                    </div>
                                    <p className="text-sm font-semibold text-heading">{selectedContact.name || "-"}</p>
                                </div>

                                <div className="rounded-xl border-primary/20 bg-primary/5 p-4 border">
                                    <div className="mb-2 gap-2 text-xs font-medium text-text/70 flex items-center">
                                        <Mail className="h-4 w-4 text-primary" />
                                        Email
                                    </div>
                                    <p className="text-sm font-semibold text-heading break-all">{selectedContact.email || "-"}</p>
                                </div>

                                <div className="rounded-xl border-primary/20 bg-primary/5 p-4 border">
                                    <div className="mb-2 gap-2 text-xs font-medium text-text/70 flex items-center">
                                        <Phone className="h-4 w-4 text-primary" />
                                        Phone
                                    </div>
                                    <p className="text-sm font-semibold text-heading">{selectedContact.phone || "-"}</p>
                                </div>

                                <div className="rounded-xl border-primary/20 bg-primary/5 p-4 border">
                                    <div className="mb-2 gap-2 text-xs font-medium text-text/70 flex items-center">
                                        <MapPin className="h-4 w-4 text-primary" />
                                        Preferred Move-In
                                    </div>
                                    <p className="text-sm font-semibold text-heading">{formatMoveInDate(selectedContact.move_in_date)}</p>
                                </div>

                                <div className="rounded-xl border-primary/20 bg-primary/5 p-4 sm:col-span-2 border">
                                    <div className="mb-2 gap-2 text-xs font-medium text-text/70 flex items-center">
                                        <Calendar className="h-4 w-4 text-primary" />
                                        Submitted
                                    </div>
                                    <p className="text-sm font-semibold text-heading">{formatDate(selectedContact.created_at)}</p>
                                </div>
                            </div>

                            <div className="mt-4 rounded-xl border-primary/20 bg-primary/5 p-4 border">
                                <p className="mb-2 text-xs font-medium text-text/70">Subject</p>
                                <p className="text-sm font-semibold text-heading">{selectedContact.subject || "-"}</p>
                            </div>

                            <div className="mt-4 rounded-xl border-primary/20 bg-primary/5 p-4 border">
                                <p className="mb-2 text-xs font-medium text-text/70">Message</p>
                                <p className="text-sm leading-6 text-text break-words whitespace-pre-wrap">{selectedContact.message || "-"}</p>
                            </div>
                        </div>

                        <div className="border-primary/20 bg-primary/5 px-5 py-3 flex justify-end border-t">
                            <button
                                type="button"
                                onClick={closeDetailModal}
                                className="rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary/90 h-[38px] transition">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <AdminConfirmModal
                show={showConfirm}
                title="Delete Contact"
                message="This contact submission will be permanently deleted. This action cannot be undone."
                confirmText="Delete"
                error={deleteError}
                cancelText="Cancel"
                danger
                loading={deleting}
                onConfirm={handleDelete}
                onClose={() => {
                    if (deleting) return;
                    setShowConfirm(false);
                    setContactToDelete(null);
                }}
            />
        </AdminLayout>
    );
};

export default ContactsIndex;
