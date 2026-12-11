import React from "react";
import { Globe } from "lucide-react";

export default function TopCountries({ data = [] }) {
    const maxViews = Math.max(
        1,
        ...data.map((item) => Number(item.views) || 0),
    );
    const colors = ["bg-primary", "bg-secondary", "bg-accent"];
    return (
        <section className="h-full min-w-0 overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
            <div className="flex items-center gap-3 border-b border-primary/10 bg-primary/5 px-5 py-4">
                <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <Globe size={19} />
                </span>
                <div>
                    <h3 className="text-sm font-semibold text-heading">
                        Top Countries
                    </h3>
                    <p className="text-xs text-text/70">Audience locations</p>
                </div>
            </div>
            <div className="space-y-5 p-5">
                {!data.length ? (
                    <p className="py-10 text-center text-sm text-text/70">
                        No data available
                    </p>
                ) : (
                    data.map((country, index) => {
                        const views = Math.max(0, Number(country.views) || 0);
                        return (
                            <div key={index}>
                                <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                                    <span className="min-w-0 break-words font-semibold text-heading">
                                        {country.country || "Other"}
                                    </span>
                                    <span className="shrink-0 text-text/80">
                                        {views.toLocaleString()} views
                                    </span>
                                </div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-primary/10">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${colors[index % colors.length]}`}
                                        style={{
                                            width: `${Math.min(100, (views / maxViews) * 100)}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
}
