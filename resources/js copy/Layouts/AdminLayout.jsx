import React, { useEffect, useState } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    FileText,
    User,
    BarChart3,
    ChevronDown,
    Menu,
    X,
    LogOut,
    ExternalLink,
    PanelLeftClose,
    PanelLeftOpen,
    ChevronRight,
    Mail,
    Settings,
    ScrollText,
    Palette,
    Globe,
    Link2,
    Building2,
    TrendingUp,
} from "lucide-react";

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        if (typeof window === "undefined") return false;
        return localStorage.getItem("admin-sidebar-collapsed") === "true";
    });

    const [userMenuOpen, setUserMenuOpen] = useState(false);
    useEffect(() => {
        if (typeof window === "undefined") return;

        localStorage.setItem("admin-sidebar-collapsed", String(sidebarCollapsed));
    }, [sidebarCollapsed]);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const handleClickOutside = (event) => {
            if (!event.target.closest("[data-user-menu]")) {
                setUserMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setSidebarOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleSidebar = () => {
        setSidebarCollapsed((prev) => !prev);
    };

    const toggleMobileSidebar = () => {
        setSidebarOpen((prev) => !prev);
    };

    const closeMobileSidebar = () => {
        if (typeof window !== "undefined" && window.innerWidth < 1024) {
            setSidebarOpen(false);
        }
    };

    const isActive = (patterns) => {
        const routePatterns = Array.isArray(patterns) ? patterns : [patterns];

        return routePatterns.some((pattern) => route().current(pattern));
    };

    const menuItems = [
        {
            name: "Dashboard",
            href: route("dashboard"),
            routePatterns: ["dashboard"],
            icon: <LayoutDashboard className="h-[18px] w-[18px]" />,
            description: "Overview",
        },
        {
            name: "Users",
            href: route("admin.users.index"),
            routePatterns: ["admin.users.*"],
            icon: <User className="h-[18px] w-[18px]" />,
            description: "Manage users",
        },
        {
            name: "Contact",
            href: route("admin.contacts.index"),
            routePatterns: ["admin.contacts.index"],
            icon: <Mail className="h-[18px] w-[18px]" />,
            description: "View insights",
        },
        {
            name: "Blog Management",
            href: route("admin.blogs.index"),
            routePatterns: ["admin.blogs.*", "admin.blog.*"],
            icon: <FileText className="h-[18px] w-[18px]" />,
            description: "Manage content",
        },
        {
            name: "Properties",
            href: route("admin.properties.index"),
            routePatterns: ["admin.properties.*"],
            icon: <Building2 className="h-[18px] w-[18px]" />,
            description: "Manage listings",
        },
        {
            name: "Page Analytics",
            href: route("admin.pagesanalytics"),
            routePatterns: ["admin.pagesanalytics", "admin.page.*"],
            icon: <TrendingUp className="h-[18px] w-[18px]" />,
            description: "All pages insights",
        },
        {
            name: "Analytics",
            href: route("admin.blogsanalytics"),
            routePatterns: ["admin.blogsanalytics"],
            icon: <BarChart3 className="h-[18px] w-[18px]" />,
            description: "View insights",
        },
        {
            name: "Mail Settings",
            href: route("admin.mail-settings.index"),
            routePatterns: ["admin.mail-settings.*"],
            icon: <Settings className="h-[18px] w-[18px]" />,
            description: "SMTP & recipients",
        },
        {
            name: "Mail Logs",
            href: route("admin.mail-logs.index"),
            routePatterns: ["admin.mail-logs.*"],
            icon: <ScrollText className="h-[18px] w-[18px]" />,
            description: "Delivery history",
        },
        {
            name: "Theme Colors",
            href: route("admin.theme-colors.index"),
            routePatterns: ["admin.theme-colors.*"],
            icon: <Palette className="h-[18px] w-[18px]" />,
            description: "Manage website colors",
        },
        {
            name: "Public Links",
            href: route("admin.public-links.index"),
            routePatterns: ["admin.public-links.*"],
            icon: <Link2 className="h-[18px] w-[18px]" />,
            description: "Manage public navigation",
        },
        {
            name: "My Profile",
            href: route("profile.edit"),
            routePatterns: ["profile.*"],
            icon: <User className="h-[18px] w-[18px]" />,
            description: "Manage your account",
        },
        {
            name: "Website",
            href: "/",
            routePatterns: [],
            icon: <Globe className="h-[18px] w-[18px]" />,
            description: "View live website",
            external: true,
        },
    ];

    const getPageTitle = () => {
        if (route().current("dashboard")) {
            return "Dashboard Overview";
        }
        if (route().current("admin.public-links.*")) {
            return "Public Links Management";
        }
        if (route().current("admin.blogs.*") || route().current("admin.blog.*")) {
            return "Blog Management";
        }

        if (route().current("admin.users.*")) {
            return "User Management";
        }

        if (route().current("admin.blogsanalytics")) {
            return "Blog Analytics";
        }
        if (route().current("admin.pagesanalytics") || route().current("admin.page.*")) {
            return "Page Analytics";
        }
        if (route().current("admin.theme-colors.*")) {
            return "Theme Color Management";
        }
        if (route().current("profile.*")) {
            return "My Profile";
        }
        if (route().current("admin.contacts.*")) return "Contact Submissions";
        if (route().current("admin.mail-settings.*")) return "Mail Settings";
        if (route().current("admin.mail-logs.*")) return "Mail Logs";
        if (route().current("admin.properties.*")) return "Property Management";
        return "Admin Panel";
    };

    return (
        <>
            <Head title={`${getPageTitle()} | ExcelResidential`} />

            <div className="bg-white text-text min-h-screen transition-colors duration-300">
                <button
                    type="button"
                    onClick={toggleMobileSidebar}
                    className="left-4 top-4 h-10 w-10 rounded-xl bg-primary text-white shadow-lg shadow-primary/20 lg:hidden fixed z-[80] flex items-center justify-center transition-all duration-300 hover:scale-105"
                    aria-label="Toggle navigation">
                    {sidebarOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
                </button>

                {sidebarOpen && <div className="inset-0 bg-black/50 lg:hidden fixed z-[55]" onClick={() => setSidebarOpen(false)} />}

                <aside
                    className={`inset-y-0 left-0 border-heading/15 bg-background ease-in-out lg:translate-x-0 fixed z-[60] flex w-[280px] flex-col border-r transition-all duration-300 ${
                        sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } ${sidebarCollapsed ? "lg:w-[82px]" : "lg:w-[280px]"}`}>
                    <div className={`border-heading/15 border-b transition-all duration-300 ${sidebarCollapsed ? "px-3 py-5" : "px-5 py-5"}`}>
                        <div className={`flex items-center ${sidebarCollapsed ? "justify-center" : "justify-between"}`}>
                            <button
                                type="button"
                                onClick={toggleSidebar}
                                className="h-10 w-10 rounded-xl bg-heading/10 text-heading hover:bg-primary hover:text-white lg:flex hidden items-center justify-center transition-all duration-300"
                                title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
                                {sidebarCollapsed ? <PanelLeftOpen className="h-[18px] w-[18px]" /> : <PanelLeftClose className="h-[18px] w-[18px]" />}
                            </button>

                            {!sidebarCollapsed && <span className="h-2.5 w-2.5 bg-accent ring-accent/20 rounded-full ring-4" />}
                        </div>

                        {!sidebarCollapsed && (
                            <div className="mt-4">
                                <p className="font-bold text-heading text-[11px] tracking-[0.28em] uppercase">Administration</p>

                                <p className="mt-1 text-xs text-heading">Manage your platform beautifully.</p>
                            </div>
                        )}
                    </div>

                    <nav className="px-1.5 py-2 flex-1 overflow-y-auto">
                        <div className="space-y-1">
                            {menuItems.map((item) => {
                                const active = isActive(item.routePatterns);

                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        target={item.external ? "_blank" : undefined}
                                        rel={item.external ? "noopener noreferrer" : undefined}
                                        onClick={closeMobileSidebar}
                                        title={sidebarCollapsed ? item.name : undefined}
                                        className={`group rounded-xl relative flex items-center overflow-hidden transition-all duration-200 ${
                                            sidebarCollapsed ? "px-2 py-1.5 justify-center" : "gap-3 px-3 py-2"
                                        } ${active ? "bg-primary text-white" : "text-heading hover:bg-white/35 hover:text-heading"}`}>
                                        <span
                                            className={`left-0 bg-accent absolute top-1/2 w-[3px] -translate-y-1/2 rounded-r-full transition-all duration-200 ${
                                                active ? "h-7 opacity-100" : "h-0 opacity-0"
                                            }`}
                                        />

                                        <span
                                            className={`h-9 w-9 rounded-lg flex shrink-0 items-center justify-center transition-all duration-200 ${
                                                active ? "bg-white/15 text-white shadow-sm" : "text-heading group-hover:bg-white/40 group-hover:text-heading"
                                            }`}>
                                            {item.icon}
                                        </span>

                                        {!sidebarCollapsed && (
                                            <span className="min-w-0 flex-1">
                                                <span className={`block truncate text-[13px] ${active ? "font-semibold" : "font-medium"}`}>{item.name}</span>

                                                <span className={`mt-0.5 block text-[11px] ${active ? "text-white/90" : "text-heading"}`}>{item.description}</span>
                                            </span>
                                        )}

                                        {!sidebarCollapsed && (
                                            <ChevronRight
                                                className={`h-3.5 w-3.5 transition-all duration-200 ${
                                                    active ? "text-accent" : "-translate-x-1 text-heading group-hover:translate-x-0 opacity-0 group-hover:opacity-100"
                                                }`}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </nav>

                    <div className={`border-heading/15 border-t ${sidebarCollapsed ? "px-2.5 py-3" : "p-4"}`}>
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            title={sidebarCollapsed ? "Sign Out" : undefined}
                            className={`group rounded-xl border-heading/15 bg-secondary text-heading hover:bg-background/10 hover:text-heading flex w-full items-center border transition-all duration-200 ${
                                sidebarCollapsed ? "px-2 py-2.5 justify-center" : "gap-3 px-3 py-2.5"
                            }`}>
                            <span className="h-8 w-8 rounded-lg border-heading/15 bg-white/30 text-heading flex shrink-0 items-center justify-center border">
                                <LogOut className="h-3.5 w-3.5" />
                            </span>

                            {!sidebarCollapsed && <span className="text-xs font-medium">Sign Out</span>}
                        </Link>

                        {!sidebarCollapsed && <p className="mt-3 text-heading text-center text-[11px] italic">Melrose Administration</p>}
                    </div>
                </aside>

                <div className={`ease-in-out min-h-screen transition-all duration-300 ${sidebarCollapsed ? "lg:ml-[82px]" : "lg:ml-[280px]"}`}>
                    <header className="top-0 border-primary/10 bg-background sticky z-40 border-b transition-colors duration-300">
                        <div className="px-4 py-3.5 sm:px-6">
                            <div className="gap-4 flex items-center justify-between">
                                <div className="min-w-0 pl-12 lg:pl-0">
                                    <p className="mb-0.5 font-bold text-primary sm:block hidden text-[11px] tracking-[0.22em] uppercase">Admin Dashboard</p>

                                    <h1 className="text-lg font-medium text-heading sm:text-xl truncate">{getPageTitle()}</h1>
                                </div>

                                <div className="gap-1.5 sm:gap-2 flex items-center">
                                    <div className="relative" data-user-menu>
                                        <button
                                            type="button"
                                            onClick={() => setUserMenuOpen((prev) => !prev)}
                                            className="gap-2 p-1 hover:bg-primary/10 flex items-center rounded-full transition-all">
                                            <div className="h-9 w-9 border-primary/20 bg-primary/10 text-sm font-semibold text-primary flex items-center justify-center rounded-full border">
                                                {auth.user?.name?.charAt(0)?.toUpperCase() || "A"}
                                            </div>

                                            <div className="xl:block hidden text-left">
                                                <p className="text-xs font-semibold text-heading max-w-[130px] truncate">{auth.user?.name || "Admin"}</p>

                                                <p className="text-text text-[11px]">Administrator</p>
                                            </div>

                                            <ChevronDown
                                                className={`h-3.5 w-3.5 text-text xl:block hidden transition-transform duration-200 ${userMenuOpen ? "rotate-180" : ""}`}
                                            />
                                        </button>

                                        {userMenuOpen && (
                                            <div className="right-0 mt-2 w-60 rounded-2xl border-primary/10 bg-white shadow-xl shadow-black/10 absolute top-full z-50 overflow-hidden border">
                                                <div className="border-primary/10 bg-primary/10 px-4 py-3.5 border-b">
                                                    <p className="text-sm font-semibold text-heading truncate">{auth.user?.name || "Admin"}</p>

                                                    <p className="mt-0.5 text-text truncate text-[11px]">{auth.user?.email}</p>
                                                </div>

                                                <div className="p-1.5">
                                                    <Link
                                                        href={route("profile.edit")}
                                                        onClick={() => setUserMenuOpen(false)}
                                                        className="gap-3 rounded-xl px-3 py-2.5 text-xs text-text hover:bg-primary/10 hover:text-primary flex items-center transition-colors">
                                                        <User className="h-4 w-4" />
                                                        My Profile
                                                    </Link>

                                                    <Link
                                                        href={route("blogs.index")}
                                                        target="_blank"
                                                        onClick={() => setUserMenuOpen(false)}
                                                        className="gap-3 rounded-xl px-3 py-2.5 text-xs text-text hover:bg-primary/10 hover:text-primary flex items-center transition-colors">
                                                        <ExternalLink className="h-4 w-4" />
                                                        Blog Page
                                                    </Link>

                                                    <Link
                                                        href="/"
                                                        onClick={() => setUserMenuOpen(false)}
                                                        className="gap-3 rounded-xl px-3 py-2.5 text-xs text-text hover:bg-primary/10 hover:text-primary flex items-center transition-colors">
                                                        <Globe className="h-4 w-4" />
                                                        Home Page
                                                    </Link>

                                                    <div className="my-1.5 border-primary/10 border-t" />

                                                    <Link
                                                        href={route("logout")}
                                                        method="post"
                                                        as="button"
                                                        onClick={() => setUserMenuOpen(false)}
                                                        className="gap-3 rounded-xl px-3 py-2.5 text-xs text-text hover:bg-primary/10 hover:text-primary flex w-full items-center transition-colors">
                                                        <LogOut className="h-4 w-4" />
                                                        Sign Out
                                                    </Link>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header>

                    <main className="px-4 py-5 pb-8 sm:px-6">
                        <div className="min-w-0 bg-background/50 rounded-2xl border">
                            <div className="min-w-0 p-8">{children}</div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}
