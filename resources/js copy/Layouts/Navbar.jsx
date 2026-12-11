import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ArrowRight, ChevronDown, MapPin, Phone, Leaf, Menu, X, MoreHorizontal, Mail } from "lucide-react";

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
        { label: "Property Operations", href: "/property-operations" },
        { label: "Regulatory Compliance", href: "/regulatory-compliance" },
    ],
};

const PHONE_LINK = (APP_CONFIG.PHONE_RAW || APP_CONFIG.PHONE || "").replace(/[^\d+]/g, "");

const ADDRESS = [APP_CONFIG.ADDRESS, APP_CONFIG.ADDRESS_LINE2].filter(Boolean).join(", ");

function BrandLogo({ onClick }) {
    const logo = APP_CONFIG.LOGO;

    return (
        <Link
            href={APP_CONFIG.HOME_URL || "/"}
            onClick={onClick}
            aria-label={`${APP_CONFIG.APPNAME || "Triumph Residential"} Home`}
            className="px-2 relative z-30 flex h-full w-full items-center justify-center">
            {logo ? (
                <img
                    src={logo}
                    alt={APP_CONFIG.APPNAME || "Triumph Residential"}
                    className="sm:h-[46px] xl:h-[50px] 2xl:h-[54px] block h-[42px] w-auto max-w-full object-contain"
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
            {/* Navy Navbar Background */}
            <div className="inset-0 bg-primary absolute overflow-hidden rounded-t-[22px]">
                {/* Golden Bottom Wave */}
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

            {/* Logo Curved Background — ab exactly navbar height */}
            <svg
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                className="left-0 sm:w-[185px] lg:w-[200px] xl:w-[225px] 2xl:w-[255px] absolute z-10 h-[calc(100%+18px)] w-[150px] overflow-visible">
                <path
                    d="
                        M0 22
                        Q0 0 25 0
                        H400
                        C365 8 342 40 320 78
                        C296 120 260 124 205 116
                        C140 109 65 96 0 94
                        Z
                    "
                    className="fill-white"
                />
            </svg>
        </div>
    );
}
function TourButton({ onClick, className = "" }) {
    return (
        <Link
            href="/contact"
            onClick={onClick}
            className={`group gap-2 border-primary/20 from-secondary via-secondary to-secondary px-4 py-2 font-serif font-normal text-background shadow-md hover:from-secondary/90 hover:to-secondary/90 hover:shadow-lg xl:gap-3 xl:px-6 xl:py-2.5 xl:text-[12px] 2xl:text-[13px] relative z-20 inline-flex shrink-0 items-center justify-center rounded-full border bg-gradient-to-r text-[11px] tracking-[0.01em] whitespace-nowrap italic transition-all duration-300 ${className} `}>
            <span>Schedule a Tour</span>

            <ArrowRight size={17} strokeWidth={1.4} className="group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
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

    const filteredLinks = BASE_NAV_LINKS.filter((link) => link.label?.trim().toLowerCase() !== "services" && link.href?.replace(/\/$/, "") !== SERVICES_LINK.href);
    const NAV_LINKS = [...filteredLinks];
    NAV_LINKS.splice(2, 0, SERVICES_LINK);

    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const pathname = url.split(/[?#]/)[0];

    const isActive = (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

    useEffect(() => {
        if (!menuOpen) setMobileServicesOpen(false);
    }, [menuOpen]);

    useEffect(() => {
        if (!servicesOpen) return;
        const close = (event) => {
            if (event.key === "Escape" || (event.type === "pointerdown" && !event.target.closest("[data-services-menu]"))) {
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
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;

            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    return (
        <>
            <header className={`top-0 bg-background sticky z-[100] w-full transition-all duration-300 ${scrolled ? "shadow-md" : ""} `}>
                {/* Wrapper: height kam, SVG isi ke hisaab se */}
                <div className="sm:min-h-[68px] lg:min-h-[72px] xl:min-h-[76px] relative isolate min-h-[64px] w-full">
                    {/* SVG artwork — poori navbar height */}
                    <NavbarArtwork />

                    {/* Content row */}
                    <div className="gap-3 px-4 sm:min-h-[68px] sm:px-6 lg:min-h-[72px] xl:min-h-[76px] xl:px-8 2xl:px-10 relative z-20 flex min-h-[64px] w-full items-center justify-between">
                        {/* Logo — SVG ke curved background ke CENTER */}
                        <div className="relative z-30 flex h-full w-[150px] shrink-0 translate-y-[-2px] items-center justify-center">
                            <BrandLogo />
                        </div>
                        {/* Desktop nav (same) */}
                        <nav aria-label="Main navigation" className="gap-1 lg:flex xl:gap-2 2xl:gap-3 relative z-20 hidden shrink-0 items-center justify-end">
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
                                                aria-expanded={servicesOpen}
                                                aria-controls="desktop-services-menu"
                                                onClick={(event) => setServicesOpen((open) => (event.detail === 0 ? !open : true))}
                                                className={`group gap-1 px-3 py-2 font-sans font-medium xl:text-[12px] 2xl:text-[13px] relative flex items-center rounded-full text-[11px] leading-none whitespace-nowrap uppercase transition-colors duration-300 ${active ? "bg-secondary text-white" : "text-background hover:bg-white/10 hover:text-accent"}`}>
                                                {link.label}
                                                <ChevronDown size={13} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                                                {index > 0 && <span aria-hidden="true" className="-left-0.5 h-4 bg-background/25 absolute w-px" />}
                                            </button>
                                            {servicesOpen && (
                                                <div id="desktop-services-menu" className="left-0 pt-3 absolute top-full z-50 min-w-[240px]">
                                                    <div className="rounded-xl border-primary/15 bg-background p-2 shadow-lg overflow-hidden border">
                                                        {link.children.map((child) => (
                                                            <Link
                                                                key={child.href}
                                                                href={child.href}
                                                                onClick={() => setServicesOpen(false)}
                                                                aria-current={isActive(child.href) ? "page" : undefined}
                                                                className={`gap-3 rounded-lg px-3 py-3 font-medium flex items-center justify-between text-[12px] transition-colors ${isActive(child.href) ? "bg-secondary text-white" : "text-primary hover:bg-primary/10 hover:text-secondary"}`}>
                                                                {child.label}
                                                                <ArrowRight size={14} strokeWidth={1.4} />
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
                                        aria-current={active ? "page" : undefined}
                                        className={`group px-3 py-2 font-sans font-medium xl:text-[12px] 2xl:text-[13px] relative flex items-center rounded-full text-[11px] leading-none whitespace-nowrap uppercase transition-colors duration-300 ${
                                            active ? "bg-secondary text-white" : "text-background hover:bg-white/10 hover:text-accent"
                                        } `}>
                                        {link.label}
                                        {index > 0 && <span aria-hidden="true" className="-left-0.5 h-4 bg-background/25 absolute w-px" />}
                                    </Link>
                                );
                            })}
                            <div className="lg:block relative z-20 hidden shrink-0">
                                <TourButton />
                            </div>
                        </nav>

                        {/* Mobile buttons (same) */}
                        <div className="gap-2 lg:hidden relative z-20 flex shrink-0 items-center">
                            <TourButton className="sm:inline-flex hidden" />
                            <button
                                type="button"
                                onClick={() => setMenuOpen(true)}
                                aria-label="Open navigation menu"
                                aria-expanded={menuOpen}
                                className="h-9 w-9 border-background/30 bg-secondary text-background hover:bg-primary sm:h-10 sm:w-10 flex items-center justify-center rounded-full border transition-colors">
                                <Menu size={20} strokeWidth={1.5} />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {menuOpen && (
                <div role="dialog" aria-modal="true" aria-label="Mobile navigation" className="inset-0 bg-background lg:hidden fixed z-[200] flex h-dvh flex-col overflow-y-auto">
                    <div className="border-primary/20 relative shrink-0 overflow-hidden border-b">
                        <NavbarArtwork />

                        <div className="px-5 py-3 relative z-10 flex min-h-[85px] items-center justify-between">
                            <BrandLogo onClick={() => setMenuOpen(false)} />

                            <button
                                type="button"
                                autoFocus
                                aria-label="Close navigation"
                                onClick={() => setMenuOpen(false)}
                                className="h-10 w-10 bg-primary text-background hover:bg-primary flex items-center justify-center rounded-full">
                                <X size={20} strokeWidth={1.5} />
                            </button>
                        </div>
                    </div>

                    <div className="px-6 py-7 relative flex flex-1 flex-col">
                        <div className="mb-5 gap-3 flex items-center">
                            <Leaf size={18} strokeWidth={1.2} className="text-secondary" />

                            <span className="font-medium text-secondary text-[11px] tracking-[0.2em] uppercase">Explore</span>

                            <span className="bg-primary/10 h-px flex-1" />
                        </div>

                        <nav aria-label="Mobile navigation links">
                            {NAV_LINKS.map((link, index) => {
                                if (link.children) {
                                    return (
                                        <div key={link.href} className="border-primary/15 border-b">
                                            <button
                                                type="button"
                                                aria-expanded={mobileServicesOpen}
                                                aria-controls="mobile-services-menu"
                                                onClick={() => setMobileServicesOpen((open) => !open)}
                                                className="py-3.5 text-primary hover:text-secondary flex w-full items-center justify-between">
                                                <span className="gap-5 flex items-center">
                                                    <span className="font-serif text-secondary text-[11px]">{String(index + 1).padStart(2, "0")}</span>
                                                    <span className="font-serif text-[20px]">{link.label}</span>
                                                </span>
                                                <ChevronDown
                                                    size={17}
                                                    strokeWidth={1.3}
                                                    className={`text-secondary transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                                                />
                                            </button>
                                            {mobileServicesOpen && (
                                                <div id="mobile-services-menu" className="mb-3 ml-8 space-y-1 border-primary/20 pl-4 border-l">
                                                    {link.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            onClick={() => setMenuOpen(false)}
                                                            aria-current={isActive(child.href) ? "page" : undefined}
                                                            className={`rounded-lg px-3 py-3 flex items-center justify-between text-[13px] ${isActive(child.href) ? "bg-secondary text-white" : "text-primary hover:bg-primary/10"}`}>
                                                            {child.label}
                                                            <ArrowRight size={14} />
                                                        </Link>
                                                    ))}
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
                                        onClick={() => setMenuOpen(false)}
                                        aria-current={active ? "page" : undefined}
                                        className={`group border-primary/15 py-3.5 flex items-center justify-between border-b transition-colors ${
                                            active ? "text-primary" : "text-primary hover:text-secondary"
                                        } `}>
                                        <span className="gap-5 flex items-center">
                                            <span className="font-serif text-secondary text-[11px]">{String(index + 1).padStart(2, "0")}</span>

                                            <span className="font-serif text-[20px]">{link.label}</span>
                                        </span>

                                        <ArrowRight size={17} strokeWidth={1.3} className="text-secondary group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="mt-7">
                            <TourButton onClick={() => setMenuOpen(false)} className="py-3.5 w-full text-[14px]" />
                        </div>

                        <div className="mt-6 space-y-3 border-primary/20 bg-secondary/10 p-4 text-primary rounded-[14px] border text-[12px]">
                            {ADDRESS && (
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="gap-3 flex items-start">
                                    <MapPin size={15} className="mt-0.5 shrink-0" strokeWidth={1.5} />

                                    <span>{ADDRESS}</span>
                                </a>
                            )}

                            {PHONE_LINK && (
                                <a href={`tel:${PHONE_LINK}`} className="gap-3 flex items-center">
                                    <Phone size={15} strokeWidth={1.5} />

                                    {APP_CONFIG.PHONE}
                                </a>
                            )}

                            {APP_CONFIG.EMAIL && (
                                <a href={`mailto:${APP_CONFIG.EMAIL}`} className="gap-3 flex items-center break-all">
                                    <Mail size={15} strokeWidth={1.5} />

                                    {APP_CONFIG.EMAIL}
                                </a>
                            )}
                        </div>

                        <p className="mt-6 font-serif text-secondary text-center text-[13px] italic">Welcome to {APP_CONFIG.APPNAME || "Triumph Residential Services"}</p>
                    </div>

                    <div className="h-2 from-primary via-secondary/40 to-accent shrink-0 bg-gradient-to-r" />
                </div>
            )}
        </>
    );
}
