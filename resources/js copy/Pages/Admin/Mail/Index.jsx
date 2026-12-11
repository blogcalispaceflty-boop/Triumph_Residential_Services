import React, { useState, useEffect } from "react";
import { Head, Link, router } from "@inertiajs/react";
import AdminLayout from "../../../Layouts/AdminLayout";
import {
    Search,
    RefreshCw,
    Trash2,
    Mail,
    CheckCircle2,
    XCircle,
    Ban,
    Calendar,
    Loader2,
    Send,
} from "lucide-react";
import ConfirmModal from "@/Components/ConfirmModal";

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
        <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${cls}`}
        >
            <Icon className="h-3.5 w-3.5" /> {status}
        </span>
    );
};

export default function MailLogIndex({ logs, filters }) {
    const [search, setSearch] = useState(filters?.search || "");
    const [status, setStatus] = useState(filters?.status || "");
    const [loading, setLoading] = useState(false);
    const [toDelete, setToDelete] = useState(null);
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
        if (!toDelete) return;
        router.delete(route("admin.mail-logs.destroy", toDelete.id), {
            preserveScroll: true,
            onFinish: () => setToDelete(null),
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
                <div className="fixed left-0 top-0 z-[200] h-[3px] w-full bg-primary/10">
                    <div className="h-full w-1/3 animate-pulse bg-primary" />
                </div>
            )}

            <div className="mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-heading ">
                        Mail Logs
                    </h1>
                    <p className="mt-1 text-sm text-text/70 ">
                        Every send attempt — including disabled and failed.
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-5 rounded-xl border border-primary/20 bg-white/80 p-4 shadow-sm  ">
                    <form
                        onSubmit={apply}
                        className="flex flex-col gap-3 sm:flex-row"
                    >
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text/70" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search type, to, from, subject, message…"
                                className="h-[40px] w-full rounded-lg border border-primary/20 bg-white pl-10 pr-3 text-sm   "
                            />
                        </div>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="h-[40px] rounded-lg border border-primary/20 bg-white px-3 text-sm   "
                        >
                            <option value="">All statuses</option>
                            <option value="success">Success</option>
                            <option value="error">Error</option>
                            <option value="disabled">Disabled</option>
                        </select>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex h-[40px] items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-70"
                        >
                            {loading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Search className="h-4 w-4" />
                            )}{" "}
                            Filter
                        </button>
                        <button
                            type="button"
                            onClick={reset}
                            disabled={loading}
                            className="flex h-[40px] items-center justify-center gap-2 rounded-lg border border-primary/20 bg-white px-5 text-sm   "
                        >
                            <RefreshCw className="h-4 w-4" /> Reset
                        </button>
                    </form>
                </div>

                <div className="overflow-hidden rounded-xl border border-primary/20 bg-white/80 shadow-sm  ">
                    {logs.data.length === 0 ? (
                        <div className="px-6 py-14 text-center">
                            <Mail className="mx-auto mb-3 h-10 w-10 text-text/70" />
                            <p className="text-sm text-text/70">
                                No mail logs found.
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[1000px]">
                                    <thead>
                                        <tr className="border-b border-primary/20 bg-primary/5  ">
                                            {[
                                                "#",
                                                "Subject",
                                                "Message",
                                                "To",
                                                "Type",
                                                "Status",
                                                "Date",
                                                "Action",
                                            ].map((h) => (
                                                <th
                                                    key={h}
                                                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-text/70 "
                                                >
                                                    {h}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {logs.data.map((log, i) => (
                                            <tr
                                                key={log.id}
                                                className="border-b border-primary/10 "
                                            >
                                                <td className="px-4 py-3 text-sm text-text/70">
                                                    {logs.from + i}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-text  max-w-[200px] truncate">
                                                    {/* {log.subject || "-"} */}
                                                    {log.subject ? (
                                                        log.subject.length >
                                                        25 ? (
                                                            <details className="group">
                                                                <summary className="cursor-pointer list-none text-text/70 hover:text-primary ">
                                                                    {log.subject.slice(
                                                                        0,
                                                                        25,
                                                                    )}
                                                                    …
                                                                    <span className="ml-1 text-[10px] font-medium text-primary group-open:hidden">
                                                                        (more)
                                                                    </span>
                                                                    <span className="ml-1 hidden text-[10px] font-medium text-primary group-open:inline">
                                                                        (less)
                                                                    </span>
                                                                </summary>
                                                                <p className="mt-1 whitespace-pre-wrap break-words text-text ">
                                                                    {
                                                                        log.subject
                                                                    }
                                                                </p>
                                                            </details>
                                                        ) : (
                                                            <>{log.subject}</>
                                                        )
                                                    ) : (
                                                        "-"
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-xs text-text/70 max-w-[280px]">
                                                    {log.message ? (
                                                        log.message.length >
                                                        60 ? (
                                                            <details className="group">
                                                                <summary className="cursor-pointer list-none text-text/70 hover:text-primary ">
                                                                    {log.message.slice(
                                                                        0,
                                                                        60,
                                                                    )}
                                                                    …
                                                                    <span className="ml-1 text-[10px] font-medium text-primary group-open:hidden">
                                                                        (more)
                                                                    </span>
                                                                    <span className="ml-1 hidden text-[10px] font-medium text-primary group-open:inline">
                                                                        (less)
                                                                    </span>
                                                                </summary>
                                                                <p className="mt-1 whitespace-pre-wrap break-words text-text ">
                                                                    {
                                                                        log.message
                                                                    }
                                                                </p>
                                                            </details>
                                                        ) : (
                                                            log.message
                                                        )
                                                    ) : (
                                                        "-"
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-text ">
                                                    {log.to || " "}
                                                    {/* <br/>
                                                    <span>From - {log.from || "-"}</span> */}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary ">
                                                        <Send className="h-3 w-3" />{" "}
                                                        {log.mail_type || "-"}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    {statusBadge(log.status)}
                                                </td>
                                                <td className="px-4 py-3 text-xs text-text/70 whitespace-nowrap">
                                                    <Calendar className="inline h-3.5 w-3.5 mr-1" />{" "}
                                                    {fmt(log.created_at)}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button
                                                        onClick={() =>
                                                            setToDelete(log)
                                                        }
                                                        className="flex h-8 w-8 items-center justify-center rounded-lg text-red-700 hover:bg-red-500/10"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {logs.links.length > 3 && (
                                <div className="flex items-center justify-between border-t border-primary/20 px-4 py-3 ">
                                    <p className="text-xs text-text/70">
                                        Showing {logs.from}–{logs.to} of{" "}
                                        {logs.total}
                                    </p>
                                    <div className="flex gap-1">
                                        {logs.links.map((link, i) => (
                                            <Link
                                                key={i}
                                                href={link.url || "#"}
                                                preserveScroll
                                                className={`flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-medium ${
                                                    link.active
                                                        ? "bg-primary text-white"
                                                        : "text-text hover:bg-primary/5  "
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

            <ConfirmModal
                show={!!toDelete}
                title="Delete Log"
                message="Delete this mail log permanently?"
                confirmText="Delete"
                cancelText="Cancel"
                danger
                onConfirm={confirmDelete}
                onClose={() => setToDelete(null)}
            />
        </AdminLayout>
    );
}
