import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { Globe2 } from "lucide-react";
export default function BrowserChart({ data = [] }) {
    const formattedData = data.map((item) => ({
        name: item.browser_name || "Unknown",
        views: Number(item.count) || 0,
    }));
    const CustomTooltip = ({ active, payload, label }) =>
        active && payload?.length ? (
            <div className="rounded-xl border border-primary/20 bg-white px-4 py-3 shadow-lg">
                <p className="text-xs text-text/80">{label}</p>
                <p className="text-sm font-semibold text-heading">
                    {payload[0].value.toLocaleString()} views
                </p>
            </div>
        ) : null;
    return (
        <section className="h-full min-w-0 overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
            <div className="flex items-center gap-3 border-b border-primary/10 bg-primary/5 px-5 py-4">
                <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <Globe2 size={19} />
                </span>
                <div>
                    <h3 className="text-sm font-semibold text-heading">
                        Views by Browser
                    </h3>
                    <p className="text-xs text-text/70">Browser distribution</p>
                </div>
            </div>
            <div className="p-4">
                {formattedData.length ? (
                    <div className="h-64 min-w-0 text-primary">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={formattedData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: 0,
                                    bottom: 10,
                                }}
                            >
                                <CartesianGrid
                                    vertical={false}
                                    stroke="currentColor"
                                    strokeOpacity={0.15}
                                    strokeDasharray="4 4"
                                />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{
                                        fill: "currentColor",
                                        fontSize: 11,
                                    }}
                                    className="text-text"
                                    minTickGap={8}
                                />
                                <YAxis
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{
                                        fill: "currentColor",
                                        fontSize: 11,
                                    }}
                                    className="text-text"
                                />
                                <Tooltip
                                    content={<CustomTooltip />}
                                    cursor={{
                                        fill: "currentColor",
                                        fillOpacity: 0.06,
                                    }}
                                />
                                <Bar
                                    dataKey="views"
                                    name="Views"
                                    fill="currentColor"
                                    radius={[6, 6, 0, 0]}
                                    maxBarSize={44}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div className="grid h-64 place-items-center text-sm text-text/70">
                        No data available
                    </div>
                )}
            </div>
        </section>
    );
}
