import React from "react";
import { Eye, Users, UserCheck, TrendingUp } from "lucide-react";

export default function StatsCards({
    totalViews = 0,
    uniqueVisitors = 0,
    loggedInUsers = 0,
    avgViewsPerDay = 0,
}) {
    const stats = [
        {
            title: "Total Views",
            value: totalViews,
            icon: Eye,
            color: "bg-primary/10 text-primary",
            line: "bg-primary",
        },
        {
            title: "Unique Visitors",
            value: uniqueVisitors,
            icon: Users,
            color: "bg-secondary/10 text-secondary",
            line: "bg-secondary",
        },
        {
            title: "Logged-in Users",
            value: loggedInUsers,
            icon: UserCheck,
            color: "bg-accent/20 text-heading",
            line: "bg-accent",
        },
        {
            title: "Avg Views/Day",
            value: avgViewsPerDay,
            icon: TrendingUp,
            color: "bg-primary/10 text-primary",
            line: "bg-primary/60",
        },
    ];
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ title, value, icon: Icon, color, line }) => (
                <div
                    key={title}
                    className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                    <div className={`absolute inset-x-0 top-0 h-1 ${line}`} />
                    <div className={`mb-4 inline-flex rounded-xl p-3 ${color}`}>
                        <Icon size={21} />
                    </div>
                    <p className="text-xs font-medium text-text/80">{title}</p>
                    <p className="mt-1 text-3xl font-bold tabular-nums text-heading">
                        {(Number(value) || 0).toLocaleString()}
                    </p>
                </div>
            ))}
        </div>
    );
}
