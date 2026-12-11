import { useEffect, useRef, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ArrowRight, ChevronDown, MapPin, Phone, Leaf, X, Mail } from "lucide-react";

import APP_CONFIG from "@/Pages/Config";

const DEFAULT_NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Amenities", href: "/amenities" },
    { label: "Properties", href: "/properties" },
    { label: "Contact", href: "/contact" },
];

const SERVICES_LINK = {
    label: "Services",
    href: "/services",
    children: [
        { label: "All Services", href: "/services" },
        { label: "Property Operations", href: "/property-operations" },
        { label: "Regulatory Compliance", href: "/regulatory-compliance" },
    ],
};

const PHONE_LINK = (APP_CONFIG.PHONE_RAW || APP_CONFIG.PHONE || "").replace(/[^\d+]/g, "");

const ADDRESS = [APP_CONFIG.ADDRESS, APP_CONFIG.ADDRESS_LINE2]
    .filter(Boolean)
    .map((part) => part.trim().replace(/,+$/, ""))
    .join(", ");
const pagePath = (href) => href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

function BrandLogo({ onClick }) {
    const logo = APP_CONFIG.LOGO;

    return (
        <Link
            href={APP_CONFIG.HOME_URL || "/"}
            onClick={onClick}
            aria-label={`${APP_CONFIG.APPNAME || "Triumph Residential"} Home`}
            className="px-1 sm:px-2 relative z-30 flex h-full w-full items-center justify-center">
            {logo ? (
                <img
                    src={logo}
                    alt={APP_CONFIG.APPNAME || "Triumph Residential"}
                    width="280"
                    height="169"
                    className="sm:h-[46px] xl:h-[50px] 2xl:h-[54px] block h-[40px] w-auto max-w-full object-contain"
                />
            ) : (
                <div className="text-center leading-none">
                    <span className="font-serif font-bold text-primary sm:text-[24px] block text-[22px]">TRIUMPH</span>
                    <span className="mt-1 font-semibold text-secondary block text-[10px] tracking-[0.04em]">Residential Services, Inc.</span>
                </div>
            )}
        </Link>
    );
}
function NavbarArtwork() {
    return (
        <div aria-hidden="true" className="inset-0 pointer-events-none absolute h-full w-full overflow-visible">
            <div className="inset-0 bg-primary absolute overflow-hidden">
                <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="inset-0 absolute h-full w-full">
                    <path
                        d="
                            M0 86
                            C220 94 410 96 620 89
                            C850 79 1060 77 1240 83
                            C1320 86 1380 89 1440 91
                            L1440 100
                            H0
                            Z
                        "
                        className="fill-secondary"
                    />
                </svg>
            </div>
            <svg
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                className="left-0 sm:w-[185px] lg:w-[200px] xl:w-[225px] 2xl:w-[255px] absolute z-10 h-[calc(100%+18px)] w-[168px] overflow-visible">
                <path
                    d="
                        M0 0
                        H400
                        C365 8 342 40 320 78
                        C296 120 260 124 205 116
                        C140 109 65 96 0 94
                        Z
                    "
                    className="fill-white"
                />
                <path
                    d="
                        M400 0
                        C365 8 342 40 320 78
                        C296 120 260 124 205 116
                        C140 109 65 96 0 94
                    "
                    fill="none"
                    strokeWidth="1"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="stroke-secondary"
                />
            </svg>
        </div>
    );
}
function TourButton({ onClick, className = "" }) {
    return (
        <a
            href="https://ersila.com/rental-application"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClick}
            className={`group relative z-20 inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-white/25 bg-secondary px-4 py-2 font-serif text-[11px] font-semibold tracking-[0.02em] whitespace-nowrap text-white italic shadow-md shadow-secondary/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary hover:shadow-lg active:scale-[0.97] xl:gap-2.5 xl:px-5 xl:py-2.5 xl:text-[12px] 2xl:text-[13px] ${className}`}>
            <span>Apply Now</span>

            <ArrowRight size={16} strokeWidth={1.7} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
    );
}

export default function Navbar() {
    const { url, props } = usePage();

    const publicLinks = props.publicLinks ?? [];

    const BASE_NAV_LINKS =
        Array.isArray(publicLinks) && publicLinks.length > 0
            ? publicLinks.map((link) => ({
                id: link.id,
                label: link.label,
                href: link.url,
            }))
            : DEFAULT_NAV_LINKS;

    const filteredLinks = BASE_NAV_LINKS.filter((link) => (
        link.label?.trim().toLowerCase() !== "services" && !["/services", "/services-2"].includes(pagePath(link.href))
    ));
    const NAV_LINKS = [...filteredLinks];
    NAV_LINKS.splice(2, 0, SERVICES_LINK);
    const desktop = NAV_LINKS.length <= 7 && NAV_LINKS.reduce((total, link) => total + link.label.length, 0) <= 65;
    const mobileClose = useRef(null);
    const servicesTrigger = useRef(null);

    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const pathname = pagePath(url);

    const isActive = (href) => {
        const path = pagePath(href);
        return pathname === path || (path !== "/" && pathname.startsWith(path + "/"));
    };

    useEffect(() => {
        if (!menuOpen) setMobileServicesOpen(false);
    }, [menuOpen]);

    useEffect(() => {
        if (!servicesOpen) return;
        const close = (event) => {
            if (event.key === "Escape" || (event.type === "pointerdown" && !event.target.closest("[data-services-menu]"))) {
                if (event.key === "Escape") servicesTrigger.current?.focus();
                setServicesOpen(false);
            }
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", close);
        };
    }, [servicesOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 15);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
        setServicesOpen(false);
        setMobileServicesOpen(false);
    }, [url]);

    useEffect(() => {
        if (!desktop) return;
        const wide = window.matchMedia("(min-width: 1024px)");
        const clearMenu = () => setMenuOpen(false);
        wide.addEventListener("change", clearMenu);
        return () => wide.removeEventListener("change", clearMenu);
    }, [desktop]);

    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const frame = window.requestAnimationFrame(() => mobileClose.current?.focus());

        const onKeyDown = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);

        return () => {
            window.cancelAnimationFrame(frame);
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [menuOpen]);

    return (
        <>
            <header className={`top-0 bg-background sticky z-[100] w-full transition-all duration-300 ${scrolled ? "shadow-md" : ""} `}>
                <div className="sm:min-h-[68px] lg:min-h-[72px] xl:min-h-[76px] relative isolate min-h-[64px] w-full">
                    <NavbarArtwork />
                    <div className="gap-3 px-4 sm:min-h-[68px] sm:px-6 lg:min-h-[72px] xl:min-h-[76px] xl:px-8 2xl:px-10 relative z-20 flex min-h-[64px] w-full items-center justify-between">
                        <div className="relative z-30 flex h-full w-[112px] sm:w-[140px] lg:w-[150px] shrink-0 translate-y-[1px] sm:translate-y-[-2px] items-center justify-center">
                            <BrandLogo />
                        </div>
                        <nav aria-label="Main navigation" className={`gap-1 xl:gap-2 2xl:gap-3 relative z-20 hidden shrink-0 items-center justify-end ${desktop ? "lg:flex" : ""}`}>
                            {NAV_LINKS.map((link, index) => {
                                if (link.children) {
                                    const active = link.children.some((child) => isActive(child.href));
                                    return (
                                        <div
                                            key={link.href}
                                            data-services-menu
                                            className="relative"
                                            onMouseEnter={() => setServicesOpen(true)}
                                            onMouseLeave={() => setServicesOpen(false)}
                                            onBlur={(event) => {
                                                if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                                            }}>
                                            <button
                                                type="button"
                                                ref={servicesTrigger}
                                                aria-expanded={servicesOpen}
                                                aria-controls="desktop-services-menu"
                                                onClick={(event) => setServicesOpen((open) => (event.detail === 0 ? !open : true))}
                                                className={`group relative flex items-center gap-1 rounded-full px-3.5 py-2 font-sans text-[11px] leading-none font-medium tracking-[0.06em] whitespace-nowrap uppercase transition-all duration-300 xl:text-[12px] 2xl:text-[13px] ${active ? "bg-secondary text-white shadow-sm shadow-secondary/30" : "text-white/90 hover:bg-white/15 hover:text-white"}`}>
                                                <span>{link.label}</span>
                                                <ChevronDown size={13} className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                                                {!active && (
                                                    <span
                                                        aria-hidden="true"
                                                        className="pointer-events-none absolute inset-x-3.5 bottom-1 h-[1.5px] origin-center scale-x-0 rounded-full bg-secondary transition-transform duration-300 group-hover:scale-x-100"
                                                    />
                                                )}
                                                {index > 0 && !active && <span aria-hidden="true" className="-left-0.5 absolute h-3.5 w-px bg-white/20" />}
                                            </button>
                                                {servicesOpen && (
                                                    <div
                                                        id="desktop-services-menu"
                                                        className="left-0 pt-3 absolute top-full z-50 min-w-[245px] motion-safe:animate-[navMenuIn_200ms_ease-out_both]">
                                                        <div className="overflow-hidden rounded-2xl border border-primary/15 bg-white p-1.5 shadow-xl shadow-heading/15">
                                                            <div className="mb-1 h-[2px] w-full rounded-full bg-secondary/80" />
                                                            {link.children.map((child) => (
                                                                <Link
                                                                    key={child.href}
                                                                    href={child.href}
                                                                    onClick={() => setServicesOpen(false)}
                                                                    aria-current={pathname === child.href ? "page" : undefined}
                                                                    className={`group/item flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[12.5px] font-medium transition-all duration-200 ${isActive(child.href) ? "bg-secondary text-white shadow-sm" : "text-primary hover:bg-primary/[0.06] hover:pl-4 hover:text-secondary"}`}>
                                                                    <span>{child.label}</span>
                                                                    <ArrowRight
                                                                        size={14}
                                                                        strokeWidth={1.6}
                                                                        className="shrink-0 transition-transform duration-200 group-hover/item:translate-x-0.5"
                                                                    />
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                        </div>
                                    );
                                }
                                const active = isActive(link.href);
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        aria-current={pathname === pagePath(link.href) ? "page" : undefined}
                                        className={`group relative flex items-center rounded-full px-3.5 py-2 font-sans text-[11px] leading-none font-medium tracking-[0.06em] whitespace-nowrap uppercase transition-all duration-300 xl:text-[12px] 2xl:text-[13px] ${active ? "bg-secondary text-white shadow-sm shadow-secondary/30" : "text-white/90 hover:bg-white/15 hover:text-white"}`}>
                                        <span>{link.label}</span>
                                        {!active && (
                                            <span
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-x-3.5 bottom-1 h-[1.5px] origin-center scale-x-0 rounded-full bg-secondary transition-transform duration-300 group-hover:scale-x-100"
                                            />
                                        )}
                                        {index > 0 && !active && <span aria-hidden="true" className="-left-0.5 absolute h-3.5 w-px bg-white/20" />}
                                    </Link>
                                );
                            })}
                            <div className="lg:block relative z-20 hidden shrink-0">
                                <TourButton />
                            </div>
                        </nav>
                        <div className={`gap-2 relative z-20 flex shrink-0 items-center ${desktop ? "lg:hidden" : ""}`}>
                            <TourButton className="sm:inline-flex hidden" />
                            <button
                                type="button"
                                onClick={() => setMenuOpen((open) => !open)}
                                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                                aria-controls="mobile-navigation"
                                aria-expanded={menuOpen}
                                className="relative flex size-11 items-center justify-center rounded-full border border-background/30 bg-secondary text-white shadow-md shadow-secondary/25 transition hover:bg-primary active:scale-90">
                                <span className="relative flex h-4 w-5 flex-col items-center justify-between">
                                    <span
                                        className="block h-[2px] w-5 origin-center rounded-full bg-white"
                                    />
                                    <span
                                        className="block h-[2px] w-4 self-end rounded-full bg-white"
                                    />
                                    <span
                                        className="block h-[2px] w-5 origin-center rounded-full bg-white"
                                    />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

                {menuOpen && (
                    <div
                        id="mobile-navigation"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation"
                        className="fixed inset-0 z-[120] flex justify-end">
                        <div
                            aria-hidden="true"
                            onClick={() => setMenuOpen(false)}
                            className="fixed inset-0 bg-heading/55 backdrop-blur-[3px] motion-safe:animate-[navBackdropIn_280ms_ease-out_both]"
                        />

                        <div
                            className="relative z-10 flex h-dvh w-full max-w-[400px] flex-col overflow-y-auto overscroll-contain bg-background text-primary shadow-2xl motion-safe:animate-[navDrawerIn_360ms_cubic-bezier(0.22,1,0.36,1)_both]">
                            <div className="relative shrink-0 overflow-hidden border-b border-primary/15">
                                <NavbarArtwork />

                                <div className="relative z-10 flex min-h-[76px] items-center justify-between px-4 py-2.5">
                                    <div className="relative z-20 flex w-[112px] shrink-0 items-center justify-center">
                                        <BrandLogo onClick={() => setMenuOpen(false)} />
                                    </div>

                                    <button
                                        type="button"
                                        ref={mobileClose}
                                        aria-label="Close navigation"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-secondary text-white shadow-md transition-colors hover:bg-primary">
                                        <X size={19} strokeWidth={2} />
                                    </button>
                                </div>
                            </div>

                            <div className="relative flex flex-1 flex-col px-5 py-5">
                                <div
                                    className="mb-3 flex items-center gap-2.5">
                                    <Leaf size={15} strokeWidth={1.5} className="text-secondary" />
                                    <span className="text-[10.5px] font-semibold tracking-[0.2em] text-secondary uppercase">Explore</span>
                                    <span className="h-px flex-1 bg-primary/15" />
                                </div>

                                <nav aria-label="Mobile navigation links" className="space-y-1">
                                    {NAV_LINKS.map((link, index) => {
                                        if (link.children) {
                                            const active = link.children.some((child) => isActive(child.href));
                                            return (
                                                <div
                                                    key={link.href}
                                                    className="overflow-hidden rounded-xl">
                                                    <button
                                                        type="button"
                                                        aria-expanded={mobileServicesOpen}
                                                        aria-controls="mobile-services-menu"
                                                        onClick={() => setMobileServicesOpen((open) => !open)}
                                                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 transition-colors ${active ? "bg-primary text-white shadow-sm" : "text-primary hover:bg-primary/[0.06]"}`}>
                                                        <span className="flex items-center gap-3.5">
                                                            <span className={`font-serif text-[11px] font-semibold ${active ? "text-secondary" : "text-secondary"}`}>
                                                                {String(index + 1).padStart(2, "0")}
                                                            </span>
                                                            <span className="font-serif text-[18px] font-medium">{link.label}</span>
                                                        </span>
                                                        <span className={mobileServicesOpen ? "rotate-180 transition-transform" : "transition-transform"}>
                                                            <ChevronDown size={17} strokeWidth={1.6} className={active ? "text-white" : "text-secondary"} />
                                                        </span>
                                                    </button>
                                                        {mobileServicesOpen && (
                                                            <div
                                                                id="mobile-services-menu"
                                                                className="overflow-hidden">
                                                                <div className="mt-1 mb-2 ml-6 space-y-1 border-l-2 border-secondary/35 pl-3">
                                                                    {link.children.map((child) => {
                                                                        const childActive = isActive(child.href);
                                                                        return (
                                                                            <Link
                                                                                key={child.href}
                                                                                href={child.href}
                                                                                onClick={() => setMenuOpen(false)}
                                                                                aria-current={pathname === child.href ? "page" : undefined}
                                                                                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${childActive ? "bg-secondary text-white shadow-sm" : "text-primary hover:bg-primary/[0.08]"}`}>
                                                                                {child.label}
                                                                                <ArrowRight size={14} strokeWidth={1.6} />
                                                                            </Link>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </div>
                                                        )}
                                                </div>
                                            );
                                        }

                                        const active = isActive(link.href);

                                        return (
                                            <div
                                                key={link.href}>
                                                <Link
                                                    href={link.href}
                                                    onClick={() => setMenuOpen(false)}
                                                    aria-current={pathname === pagePath(link.href) ? "page" : undefined}
                                                    className={`group flex items-center justify-between rounded-xl px-3.5 py-3 transition-all active:scale-[0.99] ${active ? "bg-primary text-white shadow-sm" : "text-primary hover:bg-primary/[0.06] hover:text-secondary"}`}>
                                                    <span className="flex items-center gap-3.5">
                                                        <span className={`font-serif text-[11px] font-semibold ${active ? "text-secondary" : "text-secondary"}`}>
                                                            {String(index + 1).padStart(2, "0")}
                                                        </span>
                                                        <span className="font-serif text-[18px] font-medium">{link.label}</span>
                                                    </span>

                                                    <ArrowRight
                                                        size={16}
                                                        strokeWidth={1.6}
                                                        className={`transition-transform group-hover:translate-x-1 ${active ? "text-white" : "text-secondary"}`}
                                                    />
                                                </Link>
                                            </div>
                                        );
                                    })}
                                </nav>

                                <div
                                    className="mt-5">
                                    <TourButton onClick={() => setMenuOpen(false)} className="w-full py-3 text-[13.5px]" />
                                </div>

                                <div
                                    className="mt-5 space-y-2.5 rounded-2xl border border-primary/15 bg-white p-3.5 text-[12px] text-primary shadow-sm">
                                    {ADDRESS && (
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-start gap-3 rounded-lg p-1 transition-colors hover:bg-primary/[0.04]">
                                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                                                <MapPin size={14} strokeWidth={1.7} />
                                            </span>
                                            <span className="pt-0.5 leading-snug">{ADDRESS}</span>
                                        </a>
                                    )}

                                    {PHONE_LINK && (
                                        <a href={`tel:${PHONE_LINK}`} className="flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-primary/[0.04]">
                                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                                                <Phone size={14} strokeWidth={1.7} />
                                            </span>
                                            <span className="font-medium">{APP_CONFIG.PHONE}</span>
                                        </a>
                                    )}

                                    {APP_CONFIG.EMAIL && (
                                        <a href={`mailto:${APP_CONFIG.EMAIL}`} className="flex items-center gap-3 rounded-lg p-1 break-all transition-colors hover:bg-primary/[0.04]">
                                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                                                <Mail size={14} strokeWidth={1.7} />
                                            </span>
                                            <span>{APP_CONFIG.EMAIL}</span>
                                        </a>
                                    )}
                                </div>

                                <p
                                    className="mt-auto pt-5 text-center font-serif text-[12.5px] text-secondary italic">
                                    Welcome to {APP_CONFIG.APPNAME || "Triumph Residential Services"}
                                </p>
                            </div>

                            <div className="h-1.5 shrink-0 bg-gradient-to-r from-primary via-secondary to-accent" />
                        </div>
                    </div>
                )}
        </>
    );
}
