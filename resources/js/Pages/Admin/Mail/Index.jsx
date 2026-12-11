import React, { useState, useEffect } from "react";
import { Head, Link, router } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import { Search, RefreshCw, Trash2, Mail, CheckCircle2, XCircle, Ban, Calendar, Loader2, Send } from "lucide-react";
import AdminConfirmModal from "@/Components/AdminConfirmModal";

const tableCellClass =
    "border-y border-heading/10 bg-background/60 transition-colors group-hover/record:bg-background first:rounded-l-lg first:border-l-[3px] first:border-l-secondary last:rounded-r-lg last:border-r last:text-right";

const tablePillClass =
    "inline-flex min-h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-40";

const statusBadge = (status) => {
    const map = {
        success: {
            cls: "bg-green-100 text-green-700  ",
            icon: CheckCircle2,
        },
        error: {
            cls: "bg-red-100 text-red-700  ",
            icon: XCircle,
        },
        disabled: {
            cls: "bg-black/5 text-text  ",
            icon: Ban,
        },
    };
    const { cls, icon: Icon } = map[status] || map.disabled;
    return (
        <span className={`gap-1 px-2.5 py-1 text-xs font-medium inline-flex items-center rounded-full ${cls}`}>
            <Icon className="h-3.5 w-3.5" /> {status}
        </span>
    );
};

export default function MailLogIndex({ logs, filters }) {
    const [search, setSearch] = useState(filters?.search || "");
    const [status, setStatus] = useState(filters?.status || "");
    const [loading, setLoading] = useState(false);
    const [toDelete, setToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [pageLoading, setPageLoading] = useState(false);

    useEffect(() => {
        const offStart = router.on("start", () => setPageLoading(true));
        const offEnd = router.on("finish", () => setPageLoading(false));
        return () => {
            offStart();
            offEnd();
        };
    }, []);

    const apply = (e) => {
        e?.preventDefault();
        setLoading(true);
        router.get(
            route("admin.mail-logs.index"),
            { search: search || null, status: status || null },
            {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => setLoading(false),
            },
        );
    };

    const reset = () => {
        setSearch("");
        setStatus("");
        setLoading(true);
        router.get(
            route("admin.mail-logs.index"),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                onFinish: () => setLoading(false),
            },
        );
    };

    const confirmDelete = () => {
        if (!toDelete || deleting) return;
        setDeleting(true);
        setDeleteError("");
        router.delete(route("admin.mail-logs.destroy", toDelete.id), {
            preserveScroll: true,
            onSuccess: (page) => {
                if (page.props.flash?.error) {
                    setDeleteError(page.props.flash.error);
                    return;
                }
                setToDelete(null);
            },
            onError: () => setDeleteError("The mail log could not be deleted. Please try again."),
            onFinish: () => setDeleting(false),
        });
    };

    const fmt = (d) =>
        d
            ? new Date(d).toLocaleString("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
              })
            : "-";

    return (
        <AdminLayout>
            <Head title="Mail Logs" />
            {pageLoading && (
                <div className="left-0 top-0 bg-primary/10 fixed z-[200] h-[3px] w-full">
                    <div className="animate-pulse bg-primary h-full w-1/3" />
                </div>
            )}

            <div className="mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-heading">Mail Logs</h1>
                    <p className="mt-1 text-sm text-text/70">Every send attempt — including disabled and failed.</p>
                </div>

                {/* Filters */}
                <div className="mb-5 rounded-xl border-primary/20 bg-white/80 p-4 shadow-sm border">
                    <form onSubmit={apply} className="gap-3 sm:flex-row flex flex-col">
                        <div className="relative flex-1">
                            <Search className="left-3 h-4 w-4 text-text/70 absolute top-1/2 -translate-y-1/2" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search type, to, from, subject, message…"
                                className="rounded-lg border-primary/20 bg-white pl-10 pr-3 text-sm h-[40px] w-full border"
                            />
                        </div>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border-primary/20 bg-white px-3 text-sm h-[40px] border">
                            <option value="">All statuses</option>
                            <option value="success">Success</option>
                            <option value="error">Error</option>
                            <option value="disabled">Disabled</option>
                        </select>
                        <button
                            type="submit"
                            disabled={loading}
                            className="gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary/90 flex h-[40px] items-center justify-center disabled:opacity-70">
                            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Filter
                        </button>
                        <button
                            type="button"
                            onClick={reset}
                            disabled={loading}
                            className="gap-2 rounded-lg border-primary/20 bg-white px-5 text-sm flex h-[40px] items-center justify-center border">
                            <RefreshCw className="h-4 w-4" /> Reset
                        </button>
                    </form>
                </div>

                <div className="rounded-xl border-primary/20 bg-white/80 shadow-sm overflow-hidden border">
                    {logs.data.length === 0 ? (
                        <div className="px-6 py-14 text-center">
                            <Mail className="mb-3 h-10 w-10 text-text/70 mx-auto" />
                            <p className="text-sm text-text/70">No mail logs found.</p>
                        </div>
                    ) : (
                        <>
                            <div className="px-3 sm:px-4 overflow-x-auto">
                                <table className="border-spacing-x-0 border-spacing-y-2 w-full min-w-[1000px] border-separate text-left">
                                    <thead>
                                        <tr className="text-white">
                                            {["#", "Subject", "Message", "To", "Type", "Status", "Date", "Action"].map((h) => (
                                                <th
                                                    key={h}
                                                    className="px-4 py-3 text-xs font-semibold tracking-wide bg-primary first:rounded-l-lg last:rounded-r-lg text-left uppercase last:text-right">
                                                    {h}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {logs.data.map((log, i) => (
                                            <tr key={log.id} className="group/record">
                                                <td className={`px-4 py-3 text-sm text-text/70 ${tableCellClass}`}>{logs.from + i}</td>
                                                <td className={`px-4 py-3 text-sm text-text max-w-[200px] truncate ${tableCellClass}`}>
                                                    {/* {log.subject || "-"} */}
                                                    {log.subject ? (
                                                        log.subject.length > 25 ? (
                                                            <details className="group">
                                                                <summary className="text-text/70 hover:text-primary cursor-pointer list-none">
                                                                    {log.subject.slice(0, 25)}…
                                                                    <span className="ml-1 font-medium text-primary text-[10px] group-open:hidden">(more)</span>
                                                                    <span className="ml-1 font-medium text-primary hidden text-[10px] group-open:inline">(less)</span>
                                                                </summary>
                                                                <p className="mt-1 text-text break-words whitespace-pre-wrap">{log.subject}</p>
                                                            </details>
                                                        ) : (
                                                            <>{log.subject}</>
                                                        )
                                                    ) : (
                                                        "-"
                                                    )}
                                                </td>
                                                <td className={`px-4 py-3 text-xs text-text/70 max-w-[280px] ${tableCellClass}`}>
                                                    {log.message ? (
                                                        log.message.length > 60 ? (
                                                            <details className="group">
                                                                <summary className="text-text/70 hover:text-primary cursor-pointer list-none">
                                                                    {log.message.slice(0, 60)}…
                                                                    <span className="ml-1 font-medium text-primary text-[10px] group-open:hidden">(more)</span>
                                                                    <span className="ml-1 font-medium text-primary hidden text-[10px] group-open:inline">(less)</span>
                                                                </summary>
                                                                <p className="mt-1 text-text break-words whitespace-pre-wrap">{log.message}</p>
                                                            </details>
                                                        ) : (
                                                            log.message
                                                        )
                                                    ) : (
                                                        "-"
                                                    )}
                                                </td>
                                                <td className={`px-4 py-3 text-sm text-text ${tableCellClass}`}>
                                                    {log.to || " "}
                                                    {/* <br/>
                                                    <span>From - {log.from || "-"}</span> */}
                                                </td>
                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    <span className="gap-1 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary inline-flex items-center">
                                                        <Send className="h-3 w-3" /> {log.mail_type || "-"}
                                                    </span>
                                                </td>
                                                <td className={`px-4 py-3 ${tableCellClass}`}>{statusBadge(log.status)}</td>
                                                <td className={`px-4 py-3 text-xs text-text/70 whitespace-nowrap ${tableCellClass}`}>
                                                    <Calendar className="h-3.5 w-3.5 mr-1 inline" /> {fmt(log.created_at)}
                                                </td>
                                                <td className={`px-4 py-3 ${tableCellClass}`}>
                                                    <button
                                                        type="button"
                                                        onClick={() => setToDelete(log)}
                                                        className={`${tablePillClass} border-red-200 bg-red-50 text-red-800 hover:bg-red-100`}>
                                                        <Trash2 className="h-4 w-4" />
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {logs.links.length > 3 && (
                                <div className="border-primary/20 px-4 py-3 flex items-center justify-between border-t">
                                    <p className="text-xs text-text/70">
                                        Showing {logs.from}–{logs.to} of {logs.total}
                                    </p>
                                    <div className="gap-1 flex">
                                        {logs.links.map((link, i) => (
                                            <Link
                                                key={i}
                                                href={link.url || "#"}
                                                preserveScroll
                                                className={`h-8 min-w-8 rounded-lg px-2 text-xs font-medium flex items-center justify-center ${
                                                    link.active ? "bg-primary text-white" : "text-text hover:bg-primary/5 "
                                                } ${!link.url ? "pointer-events-none opacity-40" : ""}`}
                                                dangerouslySetInnerHTML={{
                                                    __html: link.label,
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            <AdminConfirmModal
                show={!!toDelete}
                title="Delete Log"
                message="Delete this mail log permanently?"
                confirmText="Delete"
                cancelText="Cancel"
                danger
                onConfirm={confirmDelete}
                onClose={() => {
                    setDeleteError("");
                    setToDelete(null);
                }}
                error={deleteError}
                loading={deleting}
            />
        </AdminLayout>
    );
}
