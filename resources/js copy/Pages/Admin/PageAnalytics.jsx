import React, { useState, useMemo } from "react";
import { Head, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Eye, Users, Lock, TrendingUp, RefreshCw, Download, ArrowLeft, Globe, Monitor, FileBarChart } from "lucide-react";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4", "#a855f7"];

/* ================= STATS CARDS ================= */
function StatsCards({ totalViews, uniqueVisitors, loggedInUsers, avgViewsPerDay }) {
    const cards = [
        { title: "Total Views", value: totalViews, icon: Eye, color: "text-indigo-600 bg-indigo-50" },
        { title: "Unique Visitors", value: uniqueVisitors, icon: Users, color: "text-green-600 bg-green-50" },
        { title: "Logged-in Users", value: loggedInUsers, icon: Lock, color: "text-orange-600 bg-orange-50" },
        { title: "Avg / Day", value: avgViewsPerDay, icon: TrendingUp, color: "text-cyan-600 bg-cyan-50" },
    ];

    return (
        <div className="lg:grid-cols-4 gap-4 grid grid-cols-2">
            {cards.map((c, i) => {
                const Icon = c.icon;
                return (
                    <div key={i} className="rounded-xl bg-white p-4 shadow-sm border">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">{c.title}</p>
                            <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${c.color}`}>
                                <Icon className="h-4 w-4" />
                            </div>
                        </div>
                        <p className="mt-2 text-2xl font-bold">{c.value ?? 0}</p>
                    </div>
                );
            })}
        </div>
    );
}

/* ================= LINE CHART ================= */
function ViewsOverTimeChart({ data }) {
    return (
        <div className="rounded-xl bg-white p-4 shadow-sm border">
            <h3 className="mb-4 font-semibold gap-2 flex items-center">
                <TrendingUp className="h-4 w-4" /> Views Over Time (30 days)
            </h3>
            <ResponsiveContainer width="100%" height={280}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="views" stroke="#6366f1" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

/* ================= PIE (DEVICE) ================= */
function DeviceChart({ data }) {
    return (
        <div className="rounded-xl bg-white p-4 shadow-sm border">
            <h3 className="mb-4 font-semibold gap-2 flex items-center">
                <Monitor className="h-4 w-4" /> Views by Device
            </h3>
            <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                    <Pie data={data} dataKey="count" nameKey="device" outerRadius={90} label>
                        {data.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

/* ================= BAR (BROWSER) ================= */
function BrowserChart({ data }) {
    return (
        <div className="rounded-xl bg-white p-4 shadow-sm border">
            <h3 className="mb-4 font-semibold gap-2 flex items-center">
                <Globe className="h-4 w-4" /> Views by Browser
            </h3>
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="browser_name" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#22c55e" radius={[6, 6, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

/* ================= TOP COUNTRIES ================= */
function TopCountries({ data }) {
    return (
        <div className="rounded-xl bg-white p-4 shadow-sm border">
            <h3 className="mb-4 font-semibold gap-2 flex items-center">
                <Globe className="h-4 w-4" /> Top Countries
            </h3>
            <ul className="space-y-2">
                {data.length === 0 && <li className="text-sm text-muted-foreground">No data</li>}
                {data.map((c, i) => (
                    <li key={i} className="pb-1 text-sm flex justify-between border-b">
                        <span>{c.country || "Unknown"}</span>
                        <span className="font-semibold">{c.views}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/* ================= TOP PAGES ================= */
function TopPages({ data, onPageClick }) {
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? data : data.slice(0, 5);

    return (
        <div className="rounded-xl bg-white p-4 shadow-sm border">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold gap-2 flex items-center">
                    <FileBarChart className="h-4 w-4" /> Top Pages
                </h3>
                {data.length > 5 && (
                    <button onClick={() => setShowAll(true)} className="text-xs font-medium text-indigo-600 hover:underline">
                        View All ({data.length})
                    </button>
                )}
            </div>

            <ul className="space-y-1">
                {visible.length === 0 && <li className="text-sm text-muted-foreground">No data</li>}
                {visible.map((p, i) => (
                    <li key={i} onClick={() => onPageClick?.(p.route_name)} className="pb-1 text-sm hover:bg-accent/50 px-1 rounded flex cursor-pointer justify-between border-b">
                        <span className="truncate">{p.display_name || p.route_name || "Unknown"}</span>
                        <span className="font-semibold">{p.views}</span>
                    </li>
                ))}
            </ul>

            {/* MODAL — saare pages */}
            {showAll && (
                <div className="inset-0 bg-black/50 p-4 fixed z-[100] flex items-center justify-center" onClick={() => setShowAll(false)}>
                    <div className="max-w-lg rounded-2xl bg-white p-5 shadow-xl max-h-[80vh] w-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-lg font-bold">All Pages ({data.length})</h3>
                            <button onClick={() => setShowAll(false)} className="rounded-lg px-2 py-1 text-sm hover:bg-accent">
                                ✕
                            </button>
                        </div>

                        <ul className="space-y-2">
                            {data.map((p, i) => (
                                <li
                                    key={i}
                                    onClick={() => {
                                        setShowAll(false);
                                        onPageClick?.(p.route_name);
                                    }}
                                    className="rounded-lg px-2 py-1.5 text-sm hover:bg-accent/50 flex cursor-pointer justify-between border-b">
                                    <span className="truncate">{p.display_name || p.route_name || "Unknown"}</span>
                                    <span className="font-semibold">{p.views}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ================= MAIN PAGE ================= */
export default function PageAnalytics({
    totalViews = 0,
    uniqueVisitors = 0,
    loggedInUsers = 0,
    avgViewsPerDay = 0,
    viewsOverTime = [],
    viewsByDevice = [],
    viewsByBrowser = [],
    topCountries = [],
    topPages = [],
    IsModal = false,
    routeName = null,
}) {
    const [exporting, setExporting] = useState(false);

    /* ---- COMMANDS ---- */
    const handleRefresh = () => router.reload();

    const handleExport = () => {
        setExporting(true);
        try {
            const rows = topPages.map((p) => `"${p.route_name}",${p.views}`);
            const csv = "Page,Views\n" + rows.join("\n");
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `page-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
            a.click();
            URL.revokeObjectURL(url);
        } finally {
            setExporting(false);
        }
    };

    const handlePageClick = (rn) => {
        if (!rn) return;
        router.visit(route("admin.page.SingleAnaylisis", rn));
    };

    const handleBack = () => router.visit(route("admin.pagesanalytics"));

    const content = (
        <div className="min-w-0 space-y-5 bg-background text-text transition-colors duration-200">
            {/* HEADER + COMMANDS */}
            <div className="gap-3 sm:flex-row sm:items-center sm:justify-between flex flex-col">
                <div>
                    <h1 className="text-2xl font-bold">{routeName ? `Page: ${routeName}` : "Page Analytics"}</h1>
                    <p className="text-sm text-muted-foreground">
                        {routeName ? "Detailed analytics for this page" : "Analytics for all public pages (About, Home, Properties, Blogs...)"}
                    </p>
                </div>

                {/* Command Bar */}
                <div className="gap-2 flex flex-wrap">
                    {routeName && (
                        <button onClick={handleBack} className="rounded-lg bg-white px-3 py-1.5 text-sm hover:bg-accent gap-1.5 flex items-center border">
                            <ArrowLeft className="h-3.5 w-3.5" /> Back
                        </button>
                    )}
                    <button onClick={handleRefresh} className="rounded-lg bg-primary px-3 py-1.5 text-sm hover:bg-secondary text-background gap-1.5 flex items-center border">
                        <RefreshCw className="h-3.5 w-3.5" /> Refresh
                    </button>
                    <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="rounded-lg bg-secondary text-background px-3 py-1.5 text-sm hover:bg-primary gap-1.5 flex items-center border disabled:opacity-50">
                        <Download className="h-3.5 w-3.5" /> {exporting ? "Exporting..." : "Export CSV"}
                    </button>
                </div>
            </div>

            {/* STATS */}
            <StatsCards totalViews={totalViews} uniqueVisitors={uniqueVisitors} loggedInUsers={loggedInUsers} avgViewsPerDay={avgViewsPerDay} />

            {/* CHART ROW 1 */}
            <div className="gap-5 xl:grid-cols-3 grid grid-cols-1">
                <div className="min-w-0 xl:col-span-2">
                    <ViewsOverTimeChart data={viewsOverTime} />
                </div>
                <DeviceChart data={viewsByDevice} />
            </div>

            {/* CHART ROW 2 */}
            <div className="gap-5 lg:grid-cols-2 2xl:grid-cols-3 grid grid-cols-1">
                <TopCountries data={topCountries} />
                <BrowserChart data={viewsByBrowser} />
                <TopPages data={topPages} onPageClick={handlePageClick} />
            </div>
        </div>
    );
    return IsModal ? (
        <div className="inset-0 bg-black/50 p-3 sm:p-6 fixed z-[100] flex items-start justify-center overflow-y-auto" onClick={() => router.visit(route("admin.pagesanalytics"))}>
            <div className="my-6 max-w-6xl rounded-2xl bg-background p-4 shadow-2xl sm:p-6 w-full" onClick={(e) => e.stopPropagation()}>
                {/* Close button */}
                <div className="mb-3 flex justify-end">
                    <button onClick={() => router.visit(route("admin.pagesanalytics"))} className="rounded-lg bg-white px-3 py-1.5 text-sm hover:bg-accent border">
                        ✕ Close
                    </button>
                </div>
                {content}
            </div>
        </div>
    ) : (
        <AdminLayout>{content}</AdminLayout>
    );
}
