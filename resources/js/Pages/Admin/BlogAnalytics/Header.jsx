import React from "react";
import { BarChart3 } from "lucide-react";
export default function Header() {
    return (
        <header className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/20 bg-white/80 px-5 py-4 shadow-sm">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <BarChart3 size={24} />
            </div>
            <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                    Performance overview
                </p>
                <h1 className="text-xl font-bold text-heading">
                    Blog Analytics
                </h1>
                <p className="mt-1 text-xs text-text/80">
                    Track your blog performance and audience insights
                </p>
            </div>
        </header>
    );
}
