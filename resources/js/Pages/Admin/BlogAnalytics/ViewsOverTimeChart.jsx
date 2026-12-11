import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";

export default function ViewsOverTimeChart({ data = [] }) {
    const formattedData = data.map((item) => ({
        date: new Date(item.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        }),
        views: Number(item.views) || 0,
    }));
    const CustomTooltip = ({ active, payload, label }) =>
        active && payload?.length ? (
            <div className="rounded-xl border border-primary/20 bg-white px-4 py-3 shadow-lg">
                <p className="text-xs font-medium text-text/70">{label}</p>
                <p className="mt-1 text-sm font-semibold text-primary">
                    {payload[0].value.toLocaleString()} views
                </p>
            </div>
        ) : null;
    return (
        <section className="h-full min-w-0 overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
            <div className="flex items-center gap-3 border-b border-primary/10 bg-primary/5 px-5 py-4">
                <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <TrendingUp size={19} />
                </span>
                <div>
                    <h3 className="text-sm font-semibold text-heading">
                        Views Over Time
                    </h3>
                    <p className="text-xs text-text/70">Daily blog traffic</p>
                </div>
            </div>
            <div className="p-4 sm:p-5">
                {formattedData.length ? (
                    <div className="h-80 min-w-0 text-primary">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={formattedData}
                                margin={{
                                    top: 12,
                                    right: 16,
                                    left: 0,
                                    bottom: 8,
                                }}
                            >
                                <CartesianGrid
                                    vertical={false}
                                    strokeDasharray="4 4"
                                    stroke="currentColor"
                                    strokeOpacity={0.15}
                                />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{
                                        fill: "currentColor",
                                        fontSize: 11,
                                    }}
                                    className="text-text"
                                    minTickGap={16}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    allowDecimals={false}
                                    tick={{
                                        fill: "currentColor",
                                        fontSize: 11,
                                    }}
                                    className="text-text"
                                    tickFormatter={(value) =>
                                        value.toLocaleString()
                                    }
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Line
                                    type="monotone"
                                    dataKey="views"
                                    name="Views"
                                    stroke="currentColor"
                                    strokeWidth={3}
                                    dot={{
                                        r: 3,
                                        fill: "currentColor",
                                        stroke: "white",
                                        strokeWidth: 1,
                                    }}
                                    activeDot={{
                                        r: 6,
                                        fill: "currentColor",
                                        stroke: "white",
                                        strokeWidth: 2,
                                    }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div className="grid h-80 place-items-center text-sm text-text/70">
                        No views data available
                    </div>
                )}
            </div>
        </section>
    );
}
