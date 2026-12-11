import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const userMenu = useRef(null);
    const dashboardActive = route().current("dashboard");

    useEffect(() => {
        const close = (event) => {
            if (!userMenu.current?.contains(event.target)) setUserMenuOpen(false);
        };
        const escape = (event) => {
            if (event.key === "Escape") {
                setUserMenuOpen(false);
                setShowingNavigationDropdown(false);
            }
        };
        document.addEventListener("mousedown", close);
        document.addEventListener("keydown", escape);
        return () => {
            document.removeEventListener("mousedown", close);
            document.removeEventListener("keydown", escape);
        };
    }, []);

    const menuLink =
        "block w-full rounded-md px-4 py-2 text-left text-sm text-text transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-primary";

    return (
        <div className="bg-background text-text min-h-screen transition-colors duration-300">
            <nav className="border-primary/20 bg-white border-b">
                <div className="max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
                    <div className="h-16 flex justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center">
                                <Link href="/" aria-label="Home">
                                    <img src="/triumph-logo.png" alt="Triumph Residential Services" className="h-10 w-auto object-contain" />
                                </Link>
                            </div>
                            <div className="space-x-8 sm:-my-px sm:ms-10 sm:flex hidden">
                                <Link
                                    href={route("dashboard")}
                                    aria-current={dashboardActive ? "page" : undefined}
                                    className={`px-1 pt-1 text-sm font-medium inline-flex items-center border-b-2 transition ${dashboardActive ? "border-accent text-primary" : "text-text hover:border-accent hover:text-primary border-transparent"}`}>
                                    Dashboard
                                </Link>
                            </div>
                        </div>
                        <div className="sm:ms-6 sm:flex sm:items-center hidden">
                            <div className="ms-3 relative" ref={userMenu}>
                                <button
                                    type="button"
                                    aria-expanded={userMenuOpen}
                                    onClick={() => setUserMenuOpen((prev) => !prev)}
                                    className="rounded-md border-primary/20 bg-white px-3 py-2 text-sm font-medium text-heading hover:bg-primary/10 focus-visible:outline-primary inline-flex items-center border transition focus-visible:outline">
                                    {user.name}
                                    <svg
                                        className={`ms-2 h-4 w-4 text-primary transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        aria-hidden="true">
                                        <path
                                            fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                                {userMenuOpen && (
                                    <div className="end-0 mt-2 w-48 rounded-lg border-primary/20 bg-white p-1 shadow-lg shadow-black/10 absolute z-50 border">
                                        <Link href={route("profile.edit")} className={menuLink} onClick={() => setUserMenuOpen(false)}>
                                            Profile
                                        </Link>
                                        <Link href={route("logout")} method="post" as="button" className={menuLink} onClick={() => setUserMenuOpen(false)}>
                                            Log Out
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="-me-2 sm:hidden flex items-center">
                            <button
                                type="button"
                                aria-label="Toggle navigation"
                                aria-expanded={showingNavigationDropdown}
                                onClick={() => setShowingNavigationDropdown((prev) => !prev)}
                                className="rounded-md p-2 text-primary hover:bg-primary/10 focus-visible:outline-primary inline-flex items-center justify-center transition focus-visible:outline">
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d={showingNavigationDropdown ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
                {showingNavigationDropdown && (
                    <div className="sm:hidden">
                        <div className="space-y-1 px-3 pb-3 pt-2">
                            <Link
                                href={route("dashboard")}
                                aria-current={dashboardActive ? "page" : undefined}
                                onClick={() => setShowingNavigationDropdown(false)}
                                className={`rounded-md px-4 py-2 text-sm font-medium block border-s-4 ${dashboardActive ? "border-accent bg-primary/10 text-primary" : "text-text hover:bg-primary/10 border-transparent"}`}>
                                Dashboard
                            </Link>
                        </div>
                        <div className="border-primary/20 pb-3 pt-4 border-t">
                            <div className="px-4">
                                <div className="text-base font-medium text-heading">{user.name}</div>
                                <div className="text-sm text-text">{user.email}</div>
                            </div>
                            <div className="mt-3 space-y-1 px-3">
                                <Link href={route("profile.edit")} className={menuLink} onClick={() => setShowingNavigationDropdown(false)}>
                                    Profile
                                </Link>
                                <Link href={route("logout")} method="post" as="button" className={menuLink} onClick={() => setShowingNavigationDropdown(false)}>
                                    Log Out
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
            {header && (
                <header className="border-primary/10 bg-white/80 text-heading shadow-sm shadow-black/5 border-b">
                    <div className="max-w-7xl px-4 py-6 sm:px-6 lg:px-8 mx-auto">{header}</div>
                </header>
            )}
            <main>{children}</main>
        </div>
    );
}
