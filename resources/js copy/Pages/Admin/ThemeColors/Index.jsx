import React, { useEffect, useRef, useState } from "react";
import { useForm, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

import { Palette, Plus, Pencil, Trash2, CheckCircle2, X, Save, LoaderCircle, Eye, Check, Layers3, Search, Monitor, Smartphone, AlertCircle, Power } from "lucide-react";

const colorFields = [
    {
        name: "primary",
        label: "Primary",
        description: "Buttons & branding",
    },
    {
        name: "secondary",
        label: "Secondary",
        description: "Supporting elements",
    },
    {
        name: "accent",
        label: "Accent",
        description: "Highlights & decorations",
    },
    {
        name: "background",
        label: "Background",
        description: "Website background",
    },
    {
        name: "heading",
        label: "Heading",
        description: "Titles & headings",
    },
    {
        name: "text",
        label: "Text",
        description: "Paragraph & body text",
    },
];

const initialForm = {
    name: "",
    primary: "#325F82",
    secondary: "#4A8AB5",
    accent: "#D6A36A",
    background: "#F4F8FB",
    heading: "#1A1A2E",
    text: "#64748B",
    status: 0,
};

const isValidColor = (value) => /^#[0-9A-Fa-f]{6}$/.test(value);

const isActive = (theme) => Number(theme.status) === 0;

const buttonClass = "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[11px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50";

const primaryButton = `${buttonClass} bg-primary text-white hover:bg-primary/90`;

const outlineButton = `${buttonClass} border border-primary/20 bg-white text-text hover:bg-primary/5   `;

/* =========================================
   STATUS BADGE
========================================= */

function StatusBadge({ status }) {
    const active = Number(status) === 0;

    return (
        <span
            className={`gap-1.5 px-2.5 py-1 font-medium inline-flex items-center rounded-full text-[11px] whitespace-nowrap ${
                active ? "bg-emerald-50 text-emerald-700 " : "bg-primary/10 text-text/70 "
            }`}>
            <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-text/40"}`} />

            {active ? "Active" : "Inactive"}
        </span>
    );
}

/* =========================================
   REUSABLE MODAL
========================================= */

function Modal({ open, title, description, onClose, children, footer, busy = false, size = "large" }) {
    const compact = size === "max-w-md";
    const dialogRef = useRef(null);
    const closeRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
            closeRef.current?.focus();
        } else if (!open && dialog.open) {
            dialog.close();
        }

        if (!open) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    return (
        <dialog
            style={{
                width: size === "max-w-md" ? "min(calc(100vw - 32px), 420px)" : "min(96vw, 1600px)",
                maxWidth: compact ? "420px" : "none",
                minWidth: 0,
                minHeight: 0,
                height: compact ? "fit-content" : "94dvh",
                maxHeight: compact ? "calc(100dvh - 32px)" : "94dvh",
                margin: "auto",
            }}
            ref={dialogRef}
            aria-label={title}
            onCancel={(event) => {
                event.preventDefault();

                if (!busy) {
                    onClose();
                }
            }}
            onClick={(event) => {
                if (event.target === dialogRef.current && !busy) onClose();
            }}
            className={`inset-0 rounded-2xl border-primary/20 bg-white p-0 text-heading shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm fixed m-auto max-h-[94dvh] w-[96vw] overflow-hidden border ${size === "max-w-md" ? "max-w-md" : "h-[94dvh] max-w-[1600px]"}`}>
            <div style={compact ? { minHeight: 0, height: "auto" } : undefined} className={`flex w-full flex-col ${compact ? "max-h-[calc(100dvh-32px)]" : "h-full"}`}>
                {/* FIXED MODAL HEADER */}
                <header className="gap-4 border-primary/20 bg-white px-4 py-4 sm:px-6 lg:px-8 relative z-20 flex shrink-0 items-center justify-between border-b">
                    <div className="min-w-0 gap-3 flex items-center">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                            {compact ? title === "Delete Theme" ? <Trash2 size={20} /> : <Power size={20} /> : <Palette size={23} />}
                        </div>

                        <div className="min-w-0">
                            <h2 className="text-lg font-semibold sm:text-xl truncate">{title}</h2>

                            <p className="mt-1 text-text/70 text-[11px]">{description}</p>
                        </div>
                    </div>

                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        disabled={busy}
                        aria-label="Close modal"
                        className="h-10 w-10 rounded-xl border-primary/20 bg-primary/5 text-text/70 hover:border-primary/20 hover:bg-black/5 hover:text-heading flex shrink-0 items-center justify-center border transition-all duration-200 disabled:opacity-50">
                        <X size={21} />
                    </button>
                </header>

                {/* SCROLLABLE MODAL BODY */}
                <div className="theme-modal-scroll min-h-0 min-w-0 bg-primary/5 flex-1 overflow-x-auto overflow-y-auto overscroll-contain">
                    <div className={compact ? "p-4 w-full" : "p-4 sm:p-5 w-full"}>{children}</div>
                </div>

                {/* FIXED MODAL FOOTER */}
                {footer && (
                    <footer className="gap-3 border-primary/20 bg-white px-4 py-4 sm:px-6 lg:px-8 relative z-20 flex shrink-0 flex-wrap items-center justify-between border-t">
                        <div className={compact ? "hidden" : "gap-2 sm:flex hidden items-center"}>
                            <Palette size={15} className="text-primary" />

                            <span className="text-text/70 text-[11px]">Theme Color Management</span>
                        </div>

                        <div className="gap-2 ml-auto flex flex-wrap items-center justify-end">{footer}</div>
                    </footer>
                )}
            </div>
        </dialog>
    );
}

/* =========================================
   COLOR INPUT
========================================= */

function ColorField({ field, value, onChange, error }) {
    return (
        <div>
            <label htmlFor={`color-${field.name}`} className="text-xs font-semibold text-text">
                {field.label} Color
            </label>

            <p className="mb-2 mt-1 text-text/70 text-[11px]">{field.description}</p>

            <div className={`gap-2 rounded-xl bg-white p-1.5 flex items-center border ${error ? "border-red-400" : "border-primary/20 "}`}>
                <input
                    type="color"
                    aria-label={`${field.label} color picker`}
                    value={isValidColor(value) ? value : "#000000"}
                    onChange={(e) => onChange(e.target.value.toUpperCase())}
                    className="h-10 w-12 rounded-lg p-0.5 shrink-0 cursor-pointer border-0 bg-transparent"
                />

                <input
                    id={`color-${field.name}`}
                    type="text"
                    value={value}
                    maxLength={7}
                    required
                    pattern="#[0-9A-Fa-f]{6}"
                    onChange={(e) => onChange(e.target.value.toUpperCase())}
                    className="min-w-0 px-2 font-mono text-xs font-medium text-text w-full border-0 bg-transparent focus:ring-0"
                    placeholder="#000000"
                />
            </div>

            {error && <p className="mt-1 text-red-700 text-[11px]">{error}</p>}
        </div>
    );
}

/* =========================================
   WEBSITE THEME PREVIEW
========================================= */

const previewDocument = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
:root{--primary:#325F82;--secondary:#4A8AB5;--accent:#D6A36A;--background:#F4F8FB;--heading:#1A1A2E;--text:#64748B;color-scheme:light}
*{box-sizing:border-box}body{margin:0;font:18px/1.6 Arial,sans-serif;background:var(--background);color:var(--text)}h1,h2,h3,p{margin:0}h1,h2,h3{color:var(--heading)}h1,h2{font-family:Georgia,serif;font-weight:400;line-height:1.1}h1{font-size:76px}h2{font-size:46px}p{margin-top:18px}header{background:var(--primary);color:var(--on-primary,#fff);display:flex;align-items:center;justify-content:space-between;gap:24px;padding:24px 6%}.brand{font-size:23px;font-weight:bold;letter-spacing:2px}nav{display:flex;gap:30px;font-size:16px}.hero{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;padding:64px 6%}.eyebrow{color:var(--secondary);font-size:15px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;margin-bottom:20px}.eyebrow:before{content:'';display:inline-block;width:35px;height:3px;vertical-align:middle;margin-right:12px;background:var(--accent)}.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}.btn{display:inline-block;padding:14px 24px;border-radius:6px;background:var(--primary);color:var(--on-primary,#fff);font-size:16px;font-weight:bold}.outline{background:transparent;border:1px solid var(--secondary);color:var(--secondary)}.art{background:var(--accent);border-radius:140px 12px 12px 12px;overflow:hidden;min-width:0}.art svg{display:block;width:100%;height:auto}.features{padding:48px 6% 64px;border-top:1px solid color-mix(in srgb,var(--secondary) 30%,transparent)}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:30px}.card{padding:28px;border:1px solid color-mix(in srgb,var(--secondary) 35%,transparent);border-radius:10px}.card h3{font-size:22px}.card p{font-size:17px;margin-top:8px}.symbol{display:grid;place-items:center;width:54px;height:54px;border-radius:10px;background:var(--accent);color:var(--on-accent,#222);font-size:26px;margin-bottom:18px}.cta{background:var(--accent);color:var(--on-accent,#222);padding:52px 6%;display:flex;justify-content:space-between;align-items:center;gap:24px}.cta h2{color:inherit}footer{padding:40px 6%;background:var(--primary);color:var(--on-primary,#fff);display:flex;justify-content:space-between;gap:20px;font-size:16px}footer p{margin:0}@media(max-width:700px){body{font-size:16px}header{padding:18px 6%}.brand{font-size:18px}nav{display:none}.hero{grid-template-columns:1fr;gap:28px;padding:38px 6%}h1{font-size:43px}h2{font-size:32px}.art{border-radius:70px 8px 8px 8px}.cards{grid-template-columns:1fr}.features{padding:35px 6%}.cta,footer{flex-direction:column;align-items:flex-start}.btn{font-size:14px;padding:12px 16px}.eyebrow{font-size:12px;letter-spacing:1.5px}}
</style></head><body>
<header><div class="brand">APARTMENT HOMES</div><nav><span>Home</span><span>About</span><span>Amenities</span><span>Contact</span></nav><span aria-hidden="true">☰</span></header>
<main><section class="hero"><div><div class="eyebrow">Welcome home</div><h1>Find your perfect place to call home.</h1><p>Experience comfortable apartment living, thoughtful details and a welcoming community.</p><div class="actions"><span class="btn">Schedule a Tour ↗</span><span class="btn outline">Explore More</span></div></div><div class="art"><svg viewBox="0 0 600 440" xmlns="http://www.w3.org/2000/svg" aria-label="Decorative apartment illustration" role="img"><rect width="600" height="440" fill="var(--accent)"/><circle cx="480" cy="85" r="52" fill="var(--background)"/><path d="M0 345 600 310V440H0Z" fill="var(--secondary)"/><path d="M75 155 300 62 525 155V365H75Z" fill="var(--primary)"/><path d="M95 165 300 85 505 165V350H95Z" fill="var(--background)"/><path d="M75 155 300 62 525 155" fill="none" stroke="var(--heading)" stroke-width="12"/><g fill="var(--secondary)"><rect x="130" y="178" width="88" height="75" rx="3"/><rect x="256" y="178" width="88" height="75" rx="3"/><rect x="382" y="178" width="88" height="75" rx="3"/><rect x="130" y="278" width="88" height="60" rx="3"/><rect x="382" y="278" width="88" height="60" rx="3"/></g><g stroke="var(--background)" stroke-width="5"><path d="M174 178V253M130 215H218M300 178V253M256 215H344M426 178V253M382 215H470"/></g><rect x="265" y="273" width="70" height="92" fill="var(--primary)"/><g fill="var(--heading)"><circle cx="45" cy="318" r="42"/><circle cx="555" cy="320" r="45"/></g><path d="M0 400H600" stroke="var(--background)" stroke-width="3" opacity=".6"/></svg></div></section>
<section class="features"><div class="eyebrow">Everyday living</div><h2>Designed for the way you live.</h2><div class="cards"><article class="card"><div class="symbol">⌂</div><h3>Modern Homes</h3><p>Comfortable living spaces with thoughtful details.</p></article><article class="card"><div class="symbol">◇</div><h3>Community Living</h3><p>A welcoming place to relax and belong.</p></article><article class="card"><div class="symbol">⌖</div><h3>Great Location</h3><p>Close to your everyday essentials.</p></article></div></section><section class="cta"><h2>Your next chapter starts here.</h2><span class="btn">Contact Us ↗</span></section></main><footer><strong>APARTMENT HOMES</strong><p>Comfortable living. Thoughtful details.</p></footer></body></html>`;

function readableColor(hex) {
    const channels = [1, 3, 5].map((i) => {
        const v = parseInt(hex.slice(i, i + 2), 16) / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    return luminance > 0.179 ? "#000000" : "#FFFFFF";
}

function ThemePreview({ colors, visible = true }) {
    const [device, setDevice] = useState("desktop");
    const [fit, setFit] = useState(true);
    const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
    const frameRef = useRef(null);
    const iframeRef = useRef(null);
    const theme = Object.fromEntries(colorFields.map(({ name }) => [name, isValidColor(colors[name]) ? colors[name] : initialForm[name]]));
    const themeSignature = JSON.stringify(theme);
    const applyColors = () => {
        const root = iframeRef.current?.contentDocument?.documentElement;
        if (!root) return;
        Object.entries(theme).forEach(([key, value]) => root.style.setProperty(`--${key}`, value));
        root.style.setProperty("--on-primary", readableColor(theme.primary));
        root.style.setProperty("--on-accent", readableColor(theme.accent));
    };
    useEffect(() => {
        applyColors();
    }, [themeSignature, visible]);
    useEffect(() => {
        const el = frameRef.current;
        if (!el || !visible) return;
        const measure = () => setFrameSize({ width: el.clientWidth, height: el.clientHeight });
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        measure();
        return () => observer.disconnect();
    }, [visible]);
    const viewport = device === "desktop" ? 1440 : 390;
    const scale = fit && frameSize.width ? Math.min(1, frameSize.width / viewport) : 1;
    const height = Math.max(1, frameSize.height || 480);
    return (
        <div className="theme-preview-card min-w-0 rounded-xl border-primary/20 bg-white p-3 sm:p-4 border">
            <div className="mb-3 gap-3 flex flex-wrap items-center justify-between">
                <div>
                    <h3 className="gap-2 text-sm font-semibold flex items-center">
                        <Eye size={17} /> Live Website Preview
                    </h3>
                    <p className="mt-1 text-text/70 text-[11px]">
                        Sample layout · {viewport}px viewport · {Math.round(scale * 100)}% zoom
                    </p>
                </div>
                <div className="gap-1 rounded-lg bg-primary/10 p-1 flex flex-wrap items-center">
                    {[
                        ["desktop", Monitor],
                        ["mobile", Smartphone],
                    ].map(([value, Icon]) => (
                        <button
                            key={value}
                            type="button"
                            aria-label={`${value} preview`}
                            aria-pressed={device === value}
                            onClick={() => {
                                setDevice(value);
                                setFit(true);
                            }}
                            className={`rounded-md px-3 py-2 ${device === value ? "bg-white/80 text-primary shadow-sm " : "text-text/70"}`}>
                            <Icon size={17} />
                        </button>
                    ))}
                    <button
                        type="button"
                        aria-pressed={fit}
                        onClick={() => setFit(true)}
                        className={`rounded-md px-2 py-2 text-xs ${fit ? "bg-white/80 shadow-sm " : "text-text/70"}`}>
                        Fit
                    </button>
                    <button
                        type="button"
                        aria-pressed={!fit}
                        onClick={() => setFit(false)}
                        className={`rounded-md px-2 py-2 text-xs ${!fit ? "bg-white/80 shadow-sm " : "text-text/70"}`}>
                        100%
                    </button>
                </div>
            </div>
            <div className="theme-preview-browser rounded-lg border-primary/20 overflow-hidden border">
                <div className="gap-1.5 border-primary/20 bg-primary/5 px-3 py-2 flex items-center border-b">
                    <span className="h-2.5 w-2.5 bg-red-400 rounded-full" />
                    <span className="h-2.5 w-2.5 bg-amber-400 rounded-full" />
                    <span className="h-2.5 w-2.5 bg-emerald-400 rounded-full" />
                    <span className="ml-2 text-text/70 text-[11px]">Website preview</span>
                </div>
                <div ref={frameRef} className="theme-modal-scroll theme-preview-viewport bg-primary/10 w-full overflow-auto">
                    <div
                        style={{
                            width: viewport * scale,
                            height,
                            position: "absolute",
                            top: 0,
                            left: viewport * scale <= frameSize.width ? (frameSize.width - viewport * scale) / 2 : 0,
                        }}
                        className="bg-white overflow-hidden">
                        <iframe
                            ref={iframeRef}
                            title="Live sample website theme preview"
                            srcDoc={previewDocument}
                            sandbox="allow-same-origin"
                            onLoad={applyColors}
                            style={{
                                width: viewport,
                                height: height / scale,
                                transform: `scale(${scale})`,
                                transformOrigin: "top left",
                                border: 0,
                                display: "block",
                                maxWidth: "none",
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

/* =========================================
   COLOR DETAILS
========================================= */

function ColorDetails({ theme }) {
    return (
        <div className="gap-3 grid grid-cols-2">
            {colorFields.map((field) => (
                <div key={field.name} className="rounded-xl border-primary/20 overflow-hidden border">
                    <div
                        style={{
                            backgroundColor: theme[field.name],
                        }}
                        className="h-16 border-black/5 border-b"
                    />

                    <div className="p-3">
                        <p className="font-semibold text-text text-[11px]">{field.label}</p>

                        <p className="mt-1 font-mono text-xs text-text/70">{theme[field.name]}</p>

                        <p className="mt-1 text-text/70 text-[10px]">{field.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

/* =========================================
   MAIN PAGE
========================================= */

export default function Index({ themes = [], flash = {} }) {
    const [modal, setModal] = useState(null);
    const [selectedTheme, setSelectedTheme] = useState(null);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [actionId, setActionId] = useState(null);
    const [actionError, setActionError] = useState("");

    const { data, setData, post, put, processing, errors, clearErrors } = useForm({ ...initialForm });

    const activeCount = themes.filter(isActive).length;

    const inactiveCount = themes.length - activeCount;

    const busy = processing || actionId !== null;

    const formOpen = modal === "create" || modal === "edit";

    /* =====================================
       SEARCH & FILTER
    ===================================== */

    const filteredThemes = themes.filter((theme) => {
        const query = search.trim().toLowerCase();

        const searchable = [theme.name, `theme ${theme.id}`, `#${theme.id}`, ...colorFields.map((field) => theme[field.name]), isActive(theme) ? "active" : "inactive"]
            .join(" ")
            .toLowerCase();

        const matchesSearch = searchable.includes(query);

        const matchesStatus = statusFilter === "all" || String(theme.status) === statusFilter;

        return matchesSearch && matchesStatus;
    });

    /* =====================================
       MODAL HANDLERS
    ===================================== */

    const closeModal = () => {
        if (busy) return;

        setModal(null);
        setSelectedTheme(null);
        setActionError("");
        clearErrors();
    };

    const openCreate = () => {
        if (busy) return;

        clearErrors();
        setActionError("");
        setSelectedTheme(null);

        setData({ ...initialForm, status: activeCount ? 1 : 0 });

        setModal("create");
    };

    const openView = (theme) => {
        if (busy) return;

        setActionError("");
        setSelectedTheme(theme);
        setModal("view");
    };

    const openEdit = (theme) => {
        if (busy) return;

        clearErrors();
        setActionError("");
        setSelectedTheme(theme);

        setData({
            name: theme.name || "",
            primary: theme.primary,
            secondary: theme.secondary,
            accent: theme.accent,
            background: theme.background,
            heading: theme.heading,
            text: theme.text,
            status: Number(theme.status),
        });

        setModal("edit");
    };

    const openDelete = (theme) => {
        if (busy) return;
        if (themes.length <= 1) {
            setActionError("At least one theme must remain. You cannot delete the last theme.");
            return;
        }
        if (isActive(theme)) {
            setActionError("You cannot delete the active theme. Activate another theme first.");
            return;
        }
        setActionError("");
        setSelectedTheme(theme);
        setModal("delete");
    };

    const openActivate = (theme) => {
        if (busy || isActive(theme)) return;

        setActionError("");
        setSelectedTheme(theme);
        setModal("activate");
    };

    /* =====================================
       CREATE / UPDATE
    ===================================== */

    const handleSubmit = (event) => {
        event.preventDefault();

        if (busy) return;
        if (!data.name.trim()) {
            setActionError("Theme name is required.");
            return;
        }
        const anotherActive = themes.some((t) => isActive(t) && t.id !== selectedTheme?.id);
        if (Number(data.status) === 0 && anotherActive) {
            setActionError("Only one theme can be active. Save this theme as inactive, then use Activate to switch.");
            return;
        }
        if (Number(data.status) === 1 && !anotherActive) {
            setActionError("At least one theme must remain active.");
            return;
        }
        setActionError("");

        const options = {
            preserveScroll: true,

            onSuccess: () => {
                setModal(null);
                setSelectedTheme(null);
                setData({ ...initialForm });
                clearErrors();
            },

            onError: (responseErrors) => {
                setActionError(responseErrors.theme || responseErrors.status || "Please check the highlighted fields.");
            },
        };

        if (modal === "edit" && selectedTheme) {
            put(route("admin.theme-colors.update", selectedTheme.id), options);
        } else if (modal === "create") {
            post(route("admin.theme-colors.store"), options);
        }
    };

    /* =====================================
       ACTIVATE
    ===================================== */

    const handleActivate = () => {
        if (!selectedTheme || busy) return;

        setActionError("");

        router.patch(
            route("admin.theme-colors.activate", selectedTheme.id),
            {},
            {
                preserveScroll: true,

                onStart: () => setActionId(selectedTheme.id),

                onFinish: () => setActionId(null),

                onSuccess: () => {
                    setModal(null);
                    setSelectedTheme(null);
                },

                onError: (responseErrors) => setActionError(Object.values(responseErrors)[0] || "Unable to activate theme."),
            },
        );
    };

    /* =====================================
       DELETE
    ===================================== */

    const handleDelete = () => {
        if (!selectedTheme || busy || themes.length <= 1 || isActive(selectedTheme)) return;

        setActionError("");

        router.delete(route("admin.theme-colors.destroy", selectedTheme.id), {
            preserveScroll: true,

            onStart: () => setActionId(selectedTheme.id),

            onFinish: () => setActionId(null),

            onSuccess: () => {
                setModal(null);
                setSelectedTheme(null);
            },

            onError: (responseErrors) => setActionError(responseErrors.theme || "Unable to delete theme."),
        });
    };

    /* =====================================
       PAGE UI
    ===================================== */

    return (
        <AdminLayout>
            <style>{`
                .theme-editor-split {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) minmax(300px, 32%);
                    gap: 20px;
                    align-items: stretch;
                    width: 100%;
                    min-width: 0;
                }

                .theme-editor-split > * {
                    display: flex;
                    flex-direction: column;
                    min-width: 0;
                    height: auto;
                    align-self: stretch;
                }

                .theme-editor-split > .theme-preview-panel > * {
                    flex: 1;
                    min-width: 0;
                }

                .theme-preview-card {
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                }
                .theme-preview-browser {
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                    min-width: 0;
                }
                .theme-preview-viewport {
                    position: relative;
                    flex: 1 0 60dvh;
                    min-height: 260px;
                    min-width: 0;
                }

                @media (max-width: 767px) {
                    .theme-editor-split {
                        grid-template-columns: minmax(0, 1fr);
                    }
                }
            `}</style>
            <div className="space-y-6">
                {!modal && actionError && (
                    <div role="alert" className="rounded-lg border-red-200 bg-red-50 p-3 text-sm text-red-700 border">
                        {actionError}
                    </div>
                )}

                {/* Page Header */}
                <div className="gap-4 flex flex-wrap items-center justify-between">
                    <div className="gap-3 flex items-center">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                            <Palette size={23} />
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-heading">Theme Color Management</h2>

                            <p className="mt-1 text-text/70 text-[11px]">Create, preview and manage website color combinations.</p>
                        </div>
                    </div>

                    <button type="button" onClick={openCreate} disabled={busy} className={primaryButton}>
                        <Plus size={16} />
                        Add New Theme
                    </button>
                </div>

                {/* Flash Message */}
                {flash?.success && (
                    <div role="status" className="gap-2 rounded-xl border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700 flex items-center border">
                        <CheckCircle2 size={17} />
                        {flash.success}
                    </div>
                )}

                {/* Summary Cards */}
                <div className="gap-3 sm:grid-cols-3 grid">
                    {[
                        {
                            label: "Total Themes",
                            value: themes.length,
                            icon: Layers3,
                            color: "text-primary ",
                        },
                        {
                            label: "Active Themes",
                            value: activeCount,
                            icon: CheckCircle2,
                            color: "text-emerald-600",
                        },
                        {
                            label: "Inactive Themes",
                            value: inactiveCount,
                            icon: Palette,
                            color: "text-text/70",
                        },
                    ].map(({ label, value, icon: Icon, color }) => (
                        <div key={label} className="rounded-xl border-primary/20 bg-primary/5 p-4 flex items-center justify-between border">
                            <div>
                                <p className="text-text/70 text-[11px]">{label}</p>

                                <p className={`mt-1 text-2xl font-semibold ${color}`}>{value}</p>
                            </div>

                            <Icon size={24} className={color} />
                        </div>
                    ))}
                </div>

                {/* Table Container */}
                <div className="rounded-xl border-primary/20 overflow-hidden border">
                    {/* Search & Filters */}
                    <div className="gap-3 border-primary/20 p-4 flex flex-wrap items-center justify-between border-b">
                        <div>
                            <h3 className="text-sm font-semibold text-heading">Saved Themes</h3>

                            <p className="mt-1 text-text/70 text-[11px]">Manage all saved color combinations.</p>
                        </div>

                        <div className="gap-2 sm:w-auto flex w-full flex-wrap items-center">
                            {/* Search */}
                            <div className="relative flex-1">
                                <Search size={15} className="left-3 text-text/70 absolute top-1/2 -translate-y-1/2" />

                                <input
                                    type="search"
                                    aria-label="Search themes"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search themes..."
                                    className="rounded-lg border-primary/20 bg-white py-2.5 pl-9 pr-3 text-xs focus:border-primary focus:ring-primary sm:w-52 w-full"
                                />
                            </div>

                            {/* Status Filter */}
                            <select
                                aria-label="Filter by status"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="rounded-lg border-primary/20 bg-white py-2.5 pl-3 pr-8 text-xs text-text focus:border-primary focus:ring-primary">
                                <option value="all">All Status</option>

                                <option value="0">Active</option>

                                <option value="1">Inactive</option>
                            </select>
                        </div>
                    </div>

                    {/* Responsive Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1100px] border-collapse text-left">
                            <thead className="border-primary/20 bg-primary/5 border-b">
                                <tr>
                                    <th scope="col" className="px-4 py-4 font-semibold tracking-wide text-text/70 text-[11px] uppercase">
                                        ID / Theme Name
                                    </th>

                                    {colorFields.map((field) => (
                                        <th key={field.name} scope="col" className="px-3 py-4 font-semibold tracking-wide text-text/70 text-[11px] uppercase">
                                            {field.label}
                                        </th>
                                    ))}

                                    <th scope="col" className="px-4 py-4 font-semibold tracking-wide text-text/70 text-[11px] uppercase">
                                        Status
                                    </th>

                                    <th scope="col" className="px-4 py-4 font-semibold tracking-wide text-text/70 text-center text-[11px] uppercase">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-primary/10 divide-y">
                                {filteredThemes.length === 0 ? (
                                    <tr>
                                        <td colSpan={9} className="px-6 py-16 text-center">
                                            <Palette size={34} className="mb-3 text-text/50 mx-auto" />

                                            <p className="text-sm font-medium text-text/70">No themes found</p>

                                            <p className="mt-1 text-text/70 text-[11px]">Create a theme or change your filters.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredThemes.map((theme) => {
                                        const active = isActive(theme);

                                        return (
                                            <tr key={theme.id} className="hover:bg-primary/5 transition-colors">
                                                {/* ID */}
                                                <td className="px-4 py-4">
                                                    <span className="text-xs font-semibold text-primary">#{theme.id}</span>
                                                    <p className="mt-1 text-xs font-semibold text-heading max-w-[180px] break-words">{theme.name}</p>
                                                </td>

                                                {/* Six Colors */}
                                                {colorFields.map((field) => (
                                                    <td key={field.name} className="px-3 py-4">
                                                        <div className="gap-2 flex items-center">
                                                            <span
                                                                style={{
                                                                    backgroundColor: theme[field.name],
                                                                }}
                                                                className="h-7 w-7 rounded-md border-black/10 shrink-0 border"
                                                            />

                                                            <span className="font-mono text-text text-[11px] whitespace-nowrap">{theme[field.name]}</span>
                                                        </div>
                                                    </td>
                                                ))}

                                                {/* Status */}
                                                <td className="px-4 py-4">
                                                    <StatusBadge status={theme.status} />
                                                </td>

                                                {/* Action Buttons */}
                                                <td className="px-4 py-4">
                                                    <div className="gap-1.5 flex items-center justify-center">
                                                        {/* View */}
                                                        <button
                                                            type="button"
                                                            onClick={() => openView(theme)}
                                                            disabled={busy}
                                                            title="View theme"
                                                            aria-label={`View theme ${theme.id}`}
                                                            className="gap-1.5 rounded-lg bg-primary/10 px-2.5 py-2 font-medium text-primary hover:bg-primary/20 inline-flex items-center text-[11px] transition disabled:opacity-40">
                                                            <Eye size={14} />
                                                            View
                                                        </button>

                                                        {/* Edit */}
                                                        <button
                                                            type="button"
                                                            onClick={() => openEdit(theme)}
                                                            disabled={busy}
                                                            title="Edit theme"
                                                            aria-label={`Edit theme ${theme.id}`}
                                                            className="rounded-lg bg-amber-50 p-2 text-amber-600 hover:bg-amber-100 transition disabled:opacity-40">
                                                            <Pencil size={15} />
                                                        </button>

                                                        {/* Activate */}
                                                        <button
                                                            type="button"
                                                            disabled={active || busy}
                                                            onClick={() => openActivate(theme)}
                                                            title={active ? "Already active" : "Activate theme"}
                                                            aria-label={`Activate theme ${theme.id}`}
                                                            className="rounded-lg bg-emerald-50 p-2 text-emerald-600 hover:bg-emerald-100 transition disabled:cursor-not-allowed disabled:opacity-40">
                                                            <Power size={15} />
                                                        </button>

                                                        {/* Delete */}
                                                        <button
                                                            type="button"
                                                            disabled={busy || active || themes.length <= 1}
                                                            onClick={() => openDelete(theme)}
                                                            title={active ? "Cannot delete active theme" : "Delete theme"}
                                                            aria-label={`Delete theme ${theme.id}`}
                                                            className="rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100 transition disabled:cursor-not-allowed disabled:opacity-40">
                                                            <Trash2 size={15} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Table Footer */}
                    <div className="gap-2 border-primary/20 bg-primary/5 px-4 py-3 flex flex-wrap items-center justify-between border-t">
                        <p className="text-text/70 text-[11px]">
                            Showing {filteredThemes.length} of {themes.length} themes
                        </p>

                        <p className="text-text/70 text-[11px]">Theme Color Management</p>
                    </div>
                </div>
            </div>

            {/* =================================
                VIEW MODAL
            ================================= */}

            <Modal
                open={modal === "view"}
                title={selectedTheme?.name || "Theme Details"}
                description="View color details and website appearance."
                onClose={closeModal}
                busy={busy}
                footer={
                    <>
                        <button type="button" onClick={closeModal} className={outlineButton}>
                            Close
                        </button>

                        <button type="button" onClick={() => selectedTheme && openEdit(selectedTheme)} disabled={busy} className={primaryButton}>
                            <Pencil size={14} />
                            Edit Theme
                        </button>
                    </>
                }>
                {selectedTheme && (
                    <div className="theme-editor-split">
                        {/* LEFT: Website Preview */}
                        <div className="theme-preview-panel">
                            <ThemePreview colors={selectedTheme} visible={modal === "view"} />
                        </div>

                        {/* RIGHT: Color Information */}
                        <div className="min-w-0 rounded-xl border-primary/20 bg-white p-4 border">
                            <div className="mb-4 gap-2 flex items-center justify-between">
                                <h3 className="text-xs font-semibold">Color Details</h3>

                                <StatusBadge status={selectedTheme.status} />
                            </div>

                            <div className="flex-1">
                                <ColorDetails theme={selectedTheme} />
                            </div>

                            <div className="mt-4 rounded-lg grid shrink-0 grid-cols-6 overflow-hidden">
                                {colorFields.map((field) => (
                                    <div
                                        key={field.name}
                                        className="h-10"
                                        title={field.label}
                                        style={{
                                            backgroundColor: selectedTheme[field.name],
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>

            {/* =================================
                CREATE / EDIT MODAL
            ================================= */}

            <Modal
                open={formOpen}
                title={modal === "edit" ? `Update ${selectedTheme?.name || "Theme"}` : "Create New Theme"}
                description="Configure colors and preview your website."
                onClose={closeModal}
                busy={busy}
                footer={
                    <>
                        <button type="button" onClick={closeModal} disabled={busy} className={outlineButton}>
                            Cancel
                        </button>

                        <button
                            type="submit"
                            form="theme-color-form"
                            disabled={busy || !data.name.trim() || !colorFields.every((field) => isValidColor(data[field.name]))}
                            className={primaryButton}>
                            {processing ? <LoaderCircle size={15} className="animate-spin" /> : <Save size={15} />}

                            {modal === "edit" ? "Update Theme" : "Save Theme"}
                        </button>
                    </>
                }>
                <div className="theme-editor-split">
                    {/* LEFT: Real-time Preview */}
                    <div className="theme-preview-panel">
                        <ThemePreview colors={data} visible={formOpen} />
                    </div>
                    {/* Theme Form */}
                    <form id="theme-color-form" onSubmit={handleSubmit} className="min-w-0 space-y-5 rounded-xl border-primary/20 bg-white/80 p-4 w-full border">
                        {actionError && (
                            <div role="alert" className="gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-600 flex items-center">
                                <AlertCircle size={16} />
                                {actionError}
                            </div>
                        )}

                        <div>
                            <label htmlFor="theme-name" className="text-xs font-semibold text-heading">
                                Theme Name
                            </label>
                            <input
                                id="theme-name"
                                type="text"
                                required
                                maxLength={255}
                                value={data.name}
                                onChange={(event) => setData("name", event.target.value)}
                                placeholder="e.g. Royal Blue & Cool Gray"
                                className="mt-2 rounded-xl border-primary/20 bg-white text-xs text-text focus:border-primary focus:ring-primary w-full"
                            />
                            {errors.name && <p className="mt-1 text-red-700 text-[11px]">{errors.name}</p>}
                        </div>
                        <h3 className="text-xs font-semibold">Color Configuration</h3>

                        <div className="gap-4 sm:grid-cols-2 grid grid-cols-1">
                            {colorFields.map((field) => (
                                <ColorField key={field.name} field={field} value={data[field.name]} onChange={(value) => setData(field.name, value)} error={errors[field.name]} />
                            ))}
                        </div>

                        {/* Status Selection */}
                        <div>
                            <label htmlFor="theme-status" className="text-xs font-semibold">
                                Theme Status
                            </label>

                            <select
                                id="theme-status"
                                value={data.status}
                                onChange={(event) => setData("status", Number(event.target.value))}
                                className="mt-2 rounded-xl border-primary/20 bg-white text-xs text-text focus:border-primary focus:ring-primary w-full">
                                <option value={0}>Active</option>

                                <option value={1}>Inactive</option>
                            </select>

                            {errors.status && <p className="mt-1 text-red-700 text-[11px]">{errors.status}</p>}
                        </div>

                        {/* Status Information */}
                        <div className="gap-2 rounded-xl border-blue-100 bg-blue-50 p-3 flex items-start border">
                            <AlertCircle size={16} className="mt-0.5 text-blue-600 shrink-0" />

                            <p className="leading-5 text-blue-700 text-[11px]">
                                Only one theme may be active. Save new themes as inactive and use Activate to switch. At least one theme must remain active.
                            </p>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* =================================
                ACTIVATE CONFIRMATION MODAL
            ================================= */}

            <Modal
                open={modal === "activate"}
                title="Activate Theme"
                description="Apply this color combination to your website."
                size="max-w-md"
                onClose={closeModal}
                busy={busy}
                footer={
                    <>
                        <button type="button" disabled={busy} onClick={closeModal} className={outlineButton}>
                            Cancel
                        </button>

                        <button type="button" disabled={busy} onClick={handleActivate} className={`${buttonClass} bg-emerald-700 text-white hover:bg-emerald-800`}>
                            {busy ? <LoaderCircle size={15} className="animate-spin" /> : <Check size={15} />}
                            Activate Theme
                        </button>
                    </>
                }>
                <div className="space-y-4">
                    <p className="text-sm font-semibold">Activate {selectedTheme?.name || "this theme"}?</p>

                    <p className="text-xs leading-6 text-text/70">This theme will become active. The previously active theme will automatically become inactive.</p>

                    {selectedTheme && (
                        <div className="rounded-lg grid grid-cols-6 overflow-hidden">
                            {colorFields.map((field) => (
                                <div
                                    key={field.name}
                                    className="h-12"
                                    style={{
                                        backgroundColor: selectedTheme[field.name],
                                    }}
                                />
                            ))}
                        </div>
                    )}

                    {actionError && (
                        <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
                            {actionError}
                        </p>
                    )}
                </div>
            </Modal>

            {/* =================================
                DELETE CONFIRMATION MODAL
            ================================= */}

            <Modal
                open={modal === "delete"}
                title="Delete Theme"
                description="Permanently remove this color combination."
                size="max-w-md"
                onClose={closeModal}
                busy={busy}
                footer={
                    <>
                        <button type="button" disabled={busy} onClick={closeModal} className={outlineButton}>
                            Cancel
                        </button>

                        <button type="button" disabled={busy} onClick={handleDelete} className={`${buttonClass} bg-red-600 text-white hover:bg-red-700`}>
                            {busy ? <LoaderCircle size={15} className="animate-spin" /> : <Trash2 size={15} />}
                            Delete Theme
                        </button>
                    </>
                }>
                <div className="space-y-4">
                    <p className="text-sm font-semibold">Delete {selectedTheme?.name || "this theme"}?</p>

                    <p className="text-xs leading-6 text-text/70">Are you sure you want to delete this color combination? This action cannot be undone.</p>

                    {actionError && (
                        <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
                            {actionError}
                        </p>
                    )}
                </div>
            </Modal>
        </AdminLayout>
    );
}
