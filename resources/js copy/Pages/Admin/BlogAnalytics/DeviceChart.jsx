import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { MonitorSmartphone } from "lucide-react";
const colors = [
    "fill-primary",
    "fill-secondary",
    "fill-accent",
    "fill-heading",
    "fill-primary/50",
];
const swatches = [
    "bg-primary",
    "bg-secondary",
    "bg-accent",
    "bg-heading",
    "bg-primary/50",
];
export default function DeviceChart({ data = [] }) {
    const formattedData = data.map((item) => ({
        name: item.device || "Unknown",
        value: Math.max(0, Number(item.count) || 0),
    }));
    const total = formattedData.reduce((sum, item) => sum + item.value, 0);
    const CustomTooltip = ({ active, payload }) =>
        active && payload?.length ? (
            <div className="rounded-xl border border-primary/20 bg-white px-4 py-3 shadow-lg">
                <p className="text-xs text-text/80">{payload[0].name}</p>
                <p className="text-sm font-semibold text-heading">
                    {payload[0].value.toLocaleString()} views
                </p>
            </div>
        ) : null;
    return (
        <section className="h-full min-w-0 overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
            <div className="flex items-center gap-3 border-b border-primary/10 bg-primary/5 px-5 py-4">
                <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <MonitorSmartphone size={19} />
                </span>
                <div>
                    <h3 className="text-sm font-semibold text-heading">
                        Views by Device
                    </h3>
                    <p className="text-xs text-text/70">Device distribution</p>
                </div>
            </div>
            <div className="p-5">
                {total > 0 ? (
                    <>
                        <div className="relative h-56 min-w-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={formattedData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius="57%"
                                        outerRadius="83%"
                                        paddingAngle={2}
                                        stroke="white"
                                        strokeWidth={2}
                                    >
                                        {formattedData.map((_, index) => (
                                            <Cell
                                                key={index}
                                                className={
                                                    colors[
                                                        index % colors.length
                                                    ]
                                                }
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-bold text-heading">
                                    {total.toLocaleString()}
                                </span>
                                <span className="text-xs text-text/70">
                                    Total views
                                </span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            {formattedData.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 rounded-lg bg-background/60 px-3 py-2 text-xs"
                                >
                                    <span
                                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${swatches[index % swatches.length]}`}
                                    />
                                    <span className="min-w-0 flex-1 truncate text-heading">
                                        {item.name}
                                    </span>
                                    <span className="text-text/80">
                                        {item.value.toLocaleString()}
                                    </span>
                                    <span className="w-12 text-right font-semibold text-heading">
                                        {((item.value / total) * 100).toFixed(
                                            0,
                                        )}
                                        %
                                    </span>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="grid h-56 place-items-center text-sm text-text/70">
                        No data available
                    </div>
                )}
            </div>
        </section>
    );
}
