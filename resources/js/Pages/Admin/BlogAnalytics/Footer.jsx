import React from "react";
export default function Footer() {
    return (
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-primary/20 py-4 text-xs text-text/70">
            <p>
                {new Date().getFullYear()} Blog Analytics. All rights reserved.
            </p>
            <p>Analytics data from your blog database</p>
        </footer>
    );
}
