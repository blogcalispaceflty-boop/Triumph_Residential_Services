import React from "react";
import { FileText } from "lucide-react";

export default function TopBlogs({ data = [] }) {
    return (
        <section className="h-full min-w-0 overflow-hidden rounded-2xl border border-primary/20 bg-white/80 shadow-sm">
            <div className="flex items-center gap-3 border-b border-primary/10 bg-primary/5 px-5 py-4">
                <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <FileText size={19} />
                </span>
                <div>
                    <h3 className="text-sm font-semibold text-heading">
                        Top Blog Posts
                    </h3>
                    <p className="text-xs text-text/70">Most viewed content</p>
                </div>
            </div>
            <div className="space-y-2 p-4">
                {!data.length ? (
                    <p className="py-10 text-center text-sm text-text/70">
                        No data available
                    </p>
                ) : (
                    data.map((blog, index) => (
                        <div
                            key={blog.id ?? index}
                            className="flex items-center justify-between gap-3 rounded-xl border border-primary/10 bg-background/60 p-3 transition hover:bg-primary/10"
                        >
                            <div className="flex min-w-0 flex-1 items-center gap-3">
                                <span
                                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${index === 0 ? "bg-primary text-white" : "bg-primary/10 text-heading"}`}
                                >
                                    {index + 1}
                                </span>
                                <p
                                    className="min-w-0 truncate text-sm font-medium text-heading"
                                    title={blog.title}
                                >
                                    {blog.title}
                                </p>
                            </div>
                            <span className="shrink-0 whitespace-nowrap text-xs text-text/80">
                                {(Number(blog.views) || 0).toLocaleString()}{" "}
                                views
                            </span>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}
