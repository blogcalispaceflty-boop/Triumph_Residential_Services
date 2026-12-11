import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import {
    ArrowRight,
    MapPin,
    Phone,
    Leaf,
    Menu,
    X,
    MoreHorizontal,
    Mail,
} from "lucide-react";

import APP_CONFIG from "@/Pages/Config";

const DEFAULT_NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Amenities", href: "/amenities" },
    { label: "Contact", href: "/contact" },
];

const PHONE_LINK = (APP_CONFIG.PHONE_RAW || APP_CONFIG.PHONE || "").replace(
    /[^\d+]/g,
    "",
);

const ADDRESS = [APP_CONFIG.ADDRESS, APP_CONFIG.ADDRESS_LINE2]
    .filter(Boolean)
    .join(", ");

function BrandLogo({ onClick }) {
    const logo = APP_CONFIG.LOGO;

    return (
        <Link
            href={APP_CONFIG.HOME_URL || "/"}
            onClick={onClick}
            aria-label={`${APP_CONFIG.APPNAME || "Triumph Residential"} Home`}
            className="
                relative z-30
                flex shrink-0
                items-center justify-center

                w-[150px]
                sm:w-[185px]
                lg:w-[200px]
                xl:w-[225px]
                2xl:w-[255px]

                pb-2
            "
        >
            {logo ? (
                <img
                    src={logo}
                    alt={APP_CONFIG.APPNAME || "Triumph Residential"}
                    className="
                        block
                        h-[58px]
                        w-full
                        object-contain

                        sm:h-[65px]
                        xl:h-[75px]
                        2xl:h-[80px]
                    "
                />
            ) : (
                <div className="text-center leading-none">
                    <span
                        className="
                            block font-serif
                            text-[28px]
                            font-bold
                            text-primary
                        "
                    >
                        TRIUMPH
                    </span>

                    <span
                        className="
                            mt-1 block
                            text-[11px]
                            font-semibold
                            tracking-[0.04em]
                            text-secondary
                        "
                    >
                        Residential Services, Inc.
                    </span>
                </div>
            )}
        </Link>
    );
}
function BuildingSkyline() {
    return (
        <svg
            viewBox="0 0 280 100"
            fill="none"
            aria-hidden="true"
            preserveAspectRatio="xMidYMax meet"
            className="
                pointer-events-none
                relative z-20
                hidden shrink-0
                self-end

                lg:block
                lg:h-[55px]
                lg:w-[130px]

                xl:h-[68px]
                xl:w-[180px]

                2xl:h-[78px]
                2xl:w-[230px]

                text-accent/80
            "
        >
            <g
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
                strokeLinecap="round"
            >
                <path d="M0 96H280" />

                <path
                    d="
                    M5 96V78H25V96
                    M25 96V59H46V96
                    M30 64H40V89H30Z
                "
                />

                <path
                    d="
                    M46 96V40
                    L60 33
                    L74 40V96
                    M60 33V96
                    M52 46H56V88H52Z
                    M64 46H68V88H64Z
                "
                />

                <path
                    d="
                    M74 96V66H88V96
                "
                />

                <path
                    d="
                    M88 96V26
                    L107 17
                    L126 26V96
                    M107 17V96
                    M95 34H102V89H95Z
                    M112 34H119V89H112Z
                "
                />

                <path
                    d="
                    M126 96V51
                    L140 43
                    L154 51V96
                    M140 43V96
                    M132 57H136V89H132Z
                    M144 57H148V89H144Z
                "
                />

                <path
                    d="
                    M154 96V17
                    L174 6
                    L194 17V96
                    M174 6V96

                    M160 25H168V89H160Z
                    M180 25H188V89H180Z

                    M160 40H168
                    M160 56H168
                    M160 72H168

                    M180 40H188
                    M180 56H188
                    M180 72H188
                "
                />

                <path
                    d="
                    M194 96V39
                    L211 30
                    L228 39V96
                    M211 30V96
                    M201 46H206V89H201Z
                    M216 46H221V89H216Z
                "
                />

                <path
                    d="
                    M228 96V63
                    L241 56
                    L254 63V96
                    M241 56V96
                "
                />

                <path
                    d="
                    M254 96V79H274V96
                "
                />
            </g>
        </svg>
    );
}

function NavbarArtwork() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none
                absolute inset-0
                overflow-visible
            "
        >
            {/* Navy Navbar Background */}

            <div
                className="
                    absolute inset-0
                    overflow-hidden
                    rounded-t-[22px]
                    bg-primary
                "
            >
                {/* Golden Bottom Wave */}

                <svg
                    viewBox="0 0 1440 100"
                    preserveAspectRatio="none"
                    className="
                        absolute inset-0
                        h-full w-full
                    "
                >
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
                        className="fill-accent"
                    />
                </svg>
            </div>

            {/* Logo Curved Background */}

            <svg
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                className="
                    absolute left-0 top-0
                    z-10
                    overflow-visible

                    h-[calc(100%+20px)]
                    w-[200px]

                    sm:h-[calc(100%+24px)]
                    sm:w-[245px]

                    lg:w-[270px]

                    xl:h-[calc(100%+30px)]
                    xl:w-[300px]

                    2xl:w-[340px]
                "
            >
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
                    className="fill-background"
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
            className={`
                group relative z-20
                inline-flex shrink-0
                items-center justify-center
                gap-2 whitespace-nowrap
                rounded-full
                border border-primary/20
                bg-gradient-to-r
                from-secondary
                via-secondary
                to-secondary
                px-4 py-2
                font-serif text-[11px]
                font-normal italic
                tracking-[0.01em]
                text-background
                shadow-md
                transition-all duration-300
                hover:from-secondary/90
                hover:to-secondary/90
                hover:shadow-lg
                xl:gap-3
                xl:px-6 xl:py-2.5
                xl:text-[12px]
                2xl:text-[13px]
                ${className}
            `}
        >
            <span>Schedule a Tour</span>

            <ArrowRight
                size={17}
                strokeWidth={1.4}
                className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                "
            />
        </Link>
    );
}

export default function Navbar() {
    const { url, props } = usePage();

    const publicLinks = props.publicLinks ?? [];

    const NAV_LINKS =
        Array.isArray(publicLinks) && publicLinks.length > 0
            ? publicLinks.map((link) => ({
                  id: link.id,
                  label: link.label,
                  href: link.url,
              }))
            : DEFAULT_NAV_LINKS;

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const pathname = url.split(/[?#]/)[0];

    const isActive = (href) =>
        href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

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
            <header
                className={`
        sticky top-0 z-[100]
        w-full
        bg-background
        transition-all duration-300

        ${scrolled ? "shadow-md" : ""}
    `}
            >
                <div className="relative isolate w-full">
                    <div
                        className="
                            relative isolate
                            flex w-full
                            items-center justify-between

                            min-h-[80px]
                            gap-3 px-4

                            sm:min-h-[85px] sm:px-6
                            lg:min-h-[90px]
                            xl:min-h-[95px] xl:px-8
                            2xl:px-10
                        "
                    >
                        <NavbarArtwork />

                        <div
                            className="
                                relative z-20
                                flex shrink-0 items-center
                                gap-4 lg:gap-6
                                xl:gap-8 2xl:gap-10 pb-4
                            "
                        >
                            <BrandLogo />
                            {/* <BuildingSkyline /> */}
                        </div>
                        <nav
                            aria-label="Main navigation"
                            className="
                                relative z-20 hidden
                                shrink-0
                                items-center justify-end
                                gap-1
                                lg:flex
                                xl:gap-2
                                2xl:gap-3
                            "
                        >
                            {NAV_LINKS.map((link, index) => {
                                const active = isActive(link.href);

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        aria-current={
                                            active ? "page" : undefined
                                        }
                                        className={`
                                            group relative
                                            flex items-center
                                            whitespace-nowrap
                                            rounded-full px-3 py-3
                                            uppercase font-sans
                                            text-[11px]
                                            font-medium
                                            leading-none
                                            transition-colors
                                            duration-300
                                            xl:text-[12px]
                                            2xl:text-[13px]
                                            ${
                                                active
                                                    ? "bg-secondary text-white"
                                                    : "text-background hover:bg-white/10 hover:text-accent"
                                            }
                                        `}
                                    >
                                        {link.label}
                                        {index > 0 && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute -left-0.5 h-4 w-px bg-background/25"
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                            <div className="relative z-20 hidden shrink-0 lg:block">
                                <TourButton />
                            </div>
                        </nav>

                        <div
                            className="
                                relative z-20 flex
                                shrink-0 items-center
                                gap-2 lg:hidden
                            "
                        >
                            <TourButton className="hidden sm:inline-flex" />

                            <button
                                type="button"
                                onClick={() => setMenuOpen(true)}
                                aria-label="Open navigation menu"
                                aria-expanded={menuOpen}
                                className="
                                    flex h-9 w-9
                                    items-center justify-center
                                    rounded-full
                                    border border-background/30
                                    bg-secondary
                                    text-background
                                    transition-colors
                                    hover:bg-primary
                                    sm:h-10 sm:w-10
                                "
                            >
                                <Menu size={20} strokeWidth={1.5} />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {menuOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                    className="
                        fixed inset-0 z-[200]
                        flex h-dvh flex-col
                        overflow-y-auto
                        bg-background
                        lg:hidden
                    "
                >
                    <div className="relative shrink-0 overflow-hidden border-b border-primary/20">
                        <NavbarArtwork />

                        <div
                            className="
                                relative z-10 flex
                                min-h-[85px]
                                items-center justify-between
                                px-5 py-3
                            "
                        >
                            <BrandLogo onClick={() => setMenuOpen(false)} />

                            <button
                                type="button"
                                autoFocus
                                aria-label="Close navigation"
                                onClick={() => setMenuOpen(false)}
                                className="
                                    flex h-10 w-10
                                    items-center justify-center
                                    rounded-full
                                    bg-primary
                                    text-background
                                    hover:bg-primary
                                "
                            >
                                <X size={20} strokeWidth={1.5} />
                            </button>
                        </div>
                    </div>

                    <div className="relative flex flex-1 flex-col px-6 py-7">
                        <div className="mb-5 flex items-center gap-3">
                            <Leaf
                                size={18}
                                strokeWidth={1.2}
                                className="text-secondary"
                            />

                            <span
                                className="
                                    text-[11px] font-medium
                                    uppercase tracking-[0.2em]
                                    text-secondary
                                "
                            >
                                Explore
                            </span>

                            <span className="h-px flex-1 bg-primary/10" />
                        </div>

                        <nav aria-label="Mobile navigation links">
                            {NAV_LINKS.map((link, index) => {
                                const active = isActive(link.href);

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        aria-current={
                                            active ? "page" : undefined
                                        }
                                        className={`
                                            group flex items-center
                                            justify-between
                                            border-b
                                            border-primary/15
                                            py-3.5
                                            transition-colors
                                            ${
                                                active
                                                    ? "text-primary"
                                                    : "text-primary hover:text-secondary"
                                            }
                                        `}
                                    >
                                        <span className="flex items-center gap-5">
                                            <span
                                                className="
                                                    font-serif
                                                    text-[11px]
                                                    text-secondary
                                                "
                                            >
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0",
                                                )}
                                            </span>

                                            <span className="font-serif text-[20px]">
                                                {link.label}
                                            </span>
                                        </span>

                                        <ArrowRight
                                            size={17}
                                            strokeWidth={1.3}
                                            className="
                                                text-secondary
                                                transition-transform
                                                group-hover:translate-x-1
                                            "
                                        />
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="mt-7">
                            <TourButton
                                onClick={() => setMenuOpen(false)}
                                className="w-full py-3.5 text-[14px]"
                            />
                        </div>

                        <div
                            className="
                                mt-6 space-y-3
                                rounded-[14px]
                                border border-primary/20
                                bg-secondary/10
                                p-4
                                text-[12px]
                                text-primary
                            "
                        >
                            {ADDRESS && (
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                        ADDRESS,
                                    )}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-start gap-3"
                                >
                                    <MapPin
                                        size={15}
                                        className="mt-0.5 shrink-0"
                                        strokeWidth={1.5}
                                    />

                                    <span>{ADDRESS}</span>
                                </a>
                            )}

                            {PHONE_LINK && (
                                <a
                                    href={`tel:${PHONE_LINK}`}
                                    className="flex items-center gap-3"
                                >
                                    <Phone size={15} strokeWidth={1.5} />

                                    {APP_CONFIG.PHONE}
                                </a>
                            )}

                            {APP_CONFIG.EMAIL && (
                                <a
                                    href={`mailto:${APP_CONFIG.EMAIL}`}
                                    className="flex items-center gap-3 break-all"
                                >
                                    <Mail size={15} strokeWidth={1.5} />

                                    {APP_CONFIG.EMAIL}
                                </a>
                            )}
                        </div>

                        <p
                            className="
                                mt-6 text-center
                                font-serif text-[13px]
                                italic text-secondary
                            "
                        >
                            Welcome to{" "}
                            {APP_CONFIG.APPNAME ||
                                "Triumph Residential Services"}
                        </p>
                    </div>

                    <div
                        className="
                            h-2 shrink-0
                            bg-gradient-to-r
                            from-primary
                            via-secondary/40
                            to-accent
                        "
                    />
                </div>
            )}
        </>
    );
}
