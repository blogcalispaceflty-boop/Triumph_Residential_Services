import { useEffect, useState, useRef } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import APP_CONFIG from "@/Pages/Config";

const routePath = (href) => href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

const DEFAULT_NAVIGATION = [
    { label: "Home", href: APP_CONFIG.HOME_URL },
    { label: "Amenities", href: APP_CONFIG.AMENITIES_URL },
    { label: "Property", href: APP_CONFIG.PROPERTY },
    { label: "Contact", href: APP_CONFIG.CONTACT_URL },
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

const socials = [
    {
        label: "Facebook",
        url: APP_CONFIG.FACEBOOK,
        path: "M24 12.073C24 5.405 18.627.032 12 .032S0 5.405 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z",
    },
    {
        label: "Instagram",
        url: APP_CONFIG.INSTAGRAM,
        path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z",
    },
    {
        label: "Twitter",
        url: APP_CONFIG.TWITTER,
        path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.634 7.584H.478l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.486 3.24H4.298L17.61 20.643Z",
    },
    {
        label: "LinkedIn",
        url: APP_CONFIG.LINKEDIN,
        path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
    },
    {
        label: "YouTube",
        url: APP_CONFIG.YOUTUBE,
        path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z",
    },
];

export default function Footer() {
    const { url, props } = usePage();
    const publicLinks = props.publicLinks ?? [];
    const [servicesOpen, setServicesOpen] = useState(false);
    const servicesRef = useRef(null);
    const pathname = routePath(url);
    const isActive = (href) => {
        const path = routePath(href);
        return path === "/" ? pathname === "/" : Boolean(path && pathname && (pathname === path || pathname.startsWith(`${path}/`)));
    };

    useEffect(() => {
        setServicesOpen(false);
    }, [url]);

    useEffect(() => {
        if (!servicesOpen) return;
        const close = (event) => {
            if (event.key === "Escape" || (event.type === "pointerdown" && !servicesRef.current?.contains(event.target))) {
                setServicesOpen(false);
            }
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", close);
        const activeSocials = socials.filter((social) => social.url);

    return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", close);
        };
    }, [servicesOpen]);

    const baseNavigation =
        Array.isArray(publicLinks) && publicLinks.length > 0
            ? publicLinks.map((link) => ({
                  id: link.id,
                  label: link.label,
                  href: link.url,
              }))
            : DEFAULT_NAVIGATION;

    const navigation = [
        ...baseNavigation.filter((link) => link.label?.trim().toLowerCase() !== "services" && routePath(link.href) !== routePath(SERVICES_LINK.href)),
        SERVICES_LINK,
    ];
    const mapQuery = [APP_CONFIG.ADDRESS, APP_CONFIG.ADDRESS_LINE2]
        .filter(Boolean)
        .map((part) => part.trim().replace(/,+$/, ""))
        .join(", ");

    const mapUrl = mapQuery ? `https://maps.google.com/?q=${encodeURIComponent(mapQuery)}` : null;

    const activeSocials = socials.filter((social) => social.url);

    return (
        <footer className="bg-primary text-background relative isolate overflow-hidden">
            {/* Subtle top crimson accent line */}
            <div aria-hidden="true" className="inset-x-0 top-0 pointer-events-none absolute h-[3px] bg-secondary" />

            {/* Architectural wave & subtle geometric curve SVG */}
            <svg
                aria-hidden="true"
                viewBox="0 0 1440 320"
                preserveAspectRatio="none"
                className="inset-x-0 bottom-0 pointer-events-none absolute -z-10 h-[240px] w-full sm:h-[280px]">
                <path
                    className="fill-white/[0.035]"
                    d="M0 190 C280 120 520 260 840 195 C1100 142 1290 110 1440 155 L1440 320 L0 320 Z"
                />
                <path
                    className="fill-secondary/[0.09]"
                    d="M0 245 C240 200 460 295 760 245 C1060 195 1260 225 1440 185 L1440 320 L0 320 Z"
                />
                <path
                    d="M0 225 C310 160 560 285 880 220 C1140 165 1310 145 1440 175"
                    fill="none"
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                    className="stroke-secondary/35"
                />
            </svg>

            <div className="max-w-site px-4 pt-8 sm:px-8 sm:pt-14 lg:px-12 relative mx-auto">
                <div className="mb-6 gap-4 sm:mb-12 flex items-center">
                    <span className="bg-background/25 h-px flex-1" />
                    <svg aria-hidden="true" viewBox="0 0 48 16" className="h-4 w-12 text-secondary" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M0 8H16M32 8H48M24 1.5L30.5 8L24 14.5L17.5 8Z" />
                    </svg>
                    <span className="bg-background/25 h-px flex-1" />
                </div>

                <div
                    className={`grid grid-cols-2 gap-x-4 gap-y-6 border-b border-background/25 pb-8 sm:gap-x-8 sm:gap-y-10 sm:pb-12 lg:grid-cols-3 xl:gap-8 ${
                        activeSocials.length > 0 ? "xl:grid-cols-[1.25fr_1.25fr_0.7fr_0.9fr_1.2fr]" : "xl:grid-cols-[1.35fr_1.3fr_0.85fr_1.25fr]"
                    }`}>
                    <div className="col-span-2 min-w-0 lg:col-span-1">
                        <Link href={APP_CONFIG.HOME_URL} className="inline-flex items-center" aria-label="Go to home">
                            {APP_CONFIG.DARKLOGO ? (
                                <img src={APP_CONFIG.DARKLOGO} alt={APP_CONFIG.APPNAME} loading="lazy" decoding="async" width="280" height="169" className="h-14 sm:h-20 w-auto max-w-[170px] sm:max-w-[210px] object-contain" />
                            ) : (
                                <span className="font-serif text-2xl sm:text-3xl leading-tight text-background italic">{APP_CONFIG.APPNAME}</span>
                            )}
                        </Link>

                        <p className="mt-1.5 text-background/80 max-w-[340px] lg:max-w-[260px] text-[11.5px] sm:text-[12px] leading-[1.7] sm:leading-[1.9]">
                            Thoughtfully designed apartment homes and a welcoming community for comfortable everyday living.
                        </p>

                        <div className="mt-3 sm:mt-5 gap-2 flex items-center">
                            <span className="w-8 bg-secondary h-px" />
                            <span className="text-background/80 text-[9.5px] sm:text-[10px] tracking-[0.18em] uppercase">Experience Better Living</span>
                        </div>
                    </div>

                    <div className="min-w-0">
                        <h3 className="mb-3 sm:mb-5 border-background/20 pb-2 sm:pb-3 font-serif text-[17px] sm:text-xl font-semibold tracking-wide text-background border-b italic">Find Us</h3>

                        <div className="space-y-2.5 sm:space-y-4">
                            {mapUrl && (
                                <a
                                    href={mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group gap-2 sm:gap-3 leading-snug sm:leading-5 text-background/90 hover:text-background flex items-start text-[11.5px] sm:text-[13px] transition">
                                    <MapPin size={14} className="mt-0.5 text-secondary group-hover:text-white shrink-0 transition sm:size-4" />

                                    <span>
                                        {APP_CONFIG.ADDRESS}

                                        {APP_CONFIG.ADDRESS_LINE2 && (
                                            <>
                                                <br />
                                                {APP_CONFIG.ADDRESS_LINE2}
                                            </>
                                        )}
                                    </span>
                                </a>
                            )}

                            {APP_CONFIG.PHONE_RAW && (
                                <a
                                    href={`tel:${APP_CONFIG.PHONE_RAW.replace(/[^\d+]/g, "")}`}
                                    className="group gap-2 sm:gap-3 text-background/90 hover:text-background flex items-center text-[11.5px] sm:text-[13px] transition">
                                    <Phone size={14} className="text-secondary group-hover:text-white shrink-0 transition sm:size-4" />
                                    {APP_CONFIG.PHONE}
                                </a>
                            )}

                            {APP_CONFIG.EMAIL && (
                                <a
                                    href={`mailto:${APP_CONFIG.EMAIL}`}
                                    className="group gap-2 sm:gap-3 min-w-0 text-background/90 hover:text-background flex items-start text-[11.5px] sm:text-[13px] break-all transition">
                                    <Mail size={14} className="mt-0.5 text-secondary group-hover:text-white shrink-0 transition sm:size-4" />
                                    {APP_CONFIG.EMAIL}
                                </a>
                            )}

                            <nav aria-label="Legal navigation" className="gap-x-2 gap-y-1.5 border-background/20 pt-2.5 sm:pt-3 flex flex-wrap items-center border-t text-[10.5px] sm:text-[11px]">
                                <Link href={"/PrivacyPolicy"} className="text-background/90 hover:text-white whitespace-nowrap transition-colors">
                                    Privacy Policy
                                </Link>
                                <span aria-hidden="true" className="h-3 bg-background/30 w-px" />
                                <Link href={"/CCPACompliance"} className="text-background/90 hover:text-white whitespace-nowrap transition-colors">
                                    CCPA
                                </Link>
                            </nav>
                        </div>
                    </div>

                    <div className="min-w-0">
                        <h3 className="mb-3 sm:mb-5 border-background/20 pb-2 sm:pb-3 font-serif text-[17px] sm:text-xl font-semibold tracking-wide text-background border-b italic">Explore</h3>

                        <ul className="space-y-2 sm:space-y-3">
                            {navigation.map((item) =>
                                item.children ? (
                                    <li key={item.href} ref={servicesRef} className="relative">
                                        <button
                                            type="button"
                                            aria-expanded={servicesOpen}
                                            aria-controls="footer-services-menu"
                                            onClick={() => setServicesOpen((open) => !open)}
                                            className={`group gap-1.5 sm:gap-2 flex w-full items-center text-left text-[12px] sm:text-[13px] transition-colors ${servicesOpen || item.children.some((child) => isActive(child.href)) ? "text-white" : "text-background/90 hover:text-background"}`}>
                                            <span className="w-0 bg-accent group-hover:w-3 h-px transition-all duration-300" />
                                            {item.label}
                                            <ChevronDown size={13} className={`shrink-0 transition-transform duration-300 sm:size-3.5 ${servicesOpen ? "rotate-180" : ""}`} />
                                        </button>
                                        {servicesOpen && (
                                            <ul id="footer-services-menu" className="ml-1.5 sm:ml-2 mt-2 sm:mt-3 space-y-1.5 sm:space-y-2 border-accent/40 pl-2.5 sm:pl-3 border-l">
                                                {item.children.map((child) => (
                                                    <li key={child.href}>
                                                        <Link
                                                            href={child.href}
                                                            onClick={() => setServicesOpen(false)}
                                                            aria-current={isActive(child.href) ? "page" : undefined}
                                                            className={`group gap-1.5 sm:gap-2 rounded-md px-1.5 sm:px-2 py-1.5 sm:py-2 leading-snug sm:leading-relaxed flex items-center text-[11px] sm:text-[12px] transition-colors ${isActive(child.href) ? "bg-background/10 text-white" : "text-background/80 hover:bg-background/10 hover:text-white"}`}>
                                                            <ArrowRight size={11} className="text-accent shrink-0 sm:size-3" />
                                                            {child.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ) : (
                                    <li key={item.href}>
                                        <Link href={item.href} className="group gap-1.5 sm:gap-2 text-background/90 hover:text-background flex items-center text-[12px] sm:text-[13px] transition">
                                            <span className="w-0 bg-accent group-hover:w-3 h-px transition-all duration-300" />
                                            {item.label}
                                        </Link>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>

                    {activeSocials.length > 0 && (
                        <div className="col-span-1 min-w-0">
                            <h3 className="mb-3 sm:mb-5 border-background/20 pb-2 sm:pb-3 font-serif text-[17px] sm:text-xl font-semibold tracking-wide text-background border-b italic">Resources</h3>

                            <div className="space-y-1.5 sm:space-y-2">
                                {activeSocials.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group gap-2 sm:gap-3 text-background/90 hover:text-background flex items-center text-[12px] sm:text-[13px] transition">
                                        <span className="h-7 w-7 sm:h-9 sm:w-9 rounded-tr-md rounded-bl-md border-background/30 bg-background/10 group-hover:border-secondary group-hover:bg-secondary group-hover:text-white flex shrink-0 items-center justify-center rounded-tl-[12px] rounded-br-[12px] sm:rounded-tl-[16px] sm:rounded-br-[16px] border transition duration-300">
                                            <svg viewBox="0 0 24 24" className="h-3 w-3 sm:h-3.5 sm:w-3.5" fill="currentColor" aria-hidden="true">
                                                <path d={social.path} />
                                            </svg>
                                        </span>

                                        <span className="group-hover:text-background truncate transition-colors">{social.label}</span>

                                        <ArrowRight size={13} className="group-hover:translate-x-1 ml-auto hidden sm:block opacity-0 transition-all group-hover:opacity-100" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    <div
                        className={`${
                            activeSocials.length > 0 ? "col-span-1" : "col-span-2 lg:col-span-1"
                        } min-w-0 border-white/15 bg-white/[0.06] p-3.5 sm:p-5 rounded-[18px] sm:rounded-[24px] border backdrop-blur-[2px]`}>
                        <h3 className="mb-2.5 sm:mb-5 border-background/20 pb-2 sm:pb-3 font-serif text-[16px] sm:text-xl font-semibold tracking-wide text-background border-b italic">Get In Touch</h3>

                        <p className="text-background/80 sm:text-[12px] sm:leading-[1.9] max-w-[260px] text-[10.5px] leading-[1.55]">
                            Interested in finding your perfect home? Our team is here to help.
                        </p>

                        <div className="mt-3 gap-2 sm:mt-6 sm:gap-3 flex w-full flex-col">
                            <Link
                                href={APP_CONFIG.CONTACT_URL}
                                className="group flex min-h-9 sm:min-h-11 w-full items-center justify-center gap-1.5 sm:gap-2.5 rounded-full border border-white bg-white px-2.5 sm:px-4 py-2 sm:py-2.5 text-center text-[10px] sm:text-[12px] font-bold tracking-[0.06em] sm:tracking-[0.08em] text-primary uppercase shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary hover:bg-secondary hover:text-white hover:shadow-md active:scale-[0.98]">
                                <Mail size={13} className="shrink-0 sm:size-[15px]" />
                                <span>Contact Us</span>
                                <ArrowRight size={12} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:size-3.5" />
                            </Link>

                            {APP_CONFIG.PHONE_RAW && (
                                <a
                                    href={`tel:${APP_CONFIG.PHONE_RAW.replace(/[^\d+]/g, "")}`}
                                    className="group flex min-h-9 sm:min-h-11 w-full items-center justify-center gap-1.5 sm:gap-2.5 rounded-full border border-secondary bg-secondary px-2.5 sm:px-4 py-2 sm:py-2.5 text-center text-[10px] sm:text-[12px] font-bold tracking-[0.06em] sm:tracking-[0.08em] text-white uppercase shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary hover:shadow-md active:scale-[0.98]">
                                    <Phone size={13} className="shrink-0 sm:size-[15px]" />
                                    <span>Call Now</span>
                                    <ArrowRight size={12} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:size-3.5" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="gap-3 py-4 sm:py-6 flex flex-row items-center justify-between">
                    <div className="gap-4 flex flex-wrap items-center">
                        <p className="leading-5 text-background/80 text-left text-[11px] sm:text-[12px]">
                            © {new Date().getFullYear()} {APP_CONFIG.APPNAME}. All rights reserved.
                        </p>
                    </div>
                    <div className="gap-2.5 sm:gap-3 flex shrink-0 items-center justify-end">
                        <img
                            src={"/desgin/wheel.png"}
                            alt="Accessibility"
                            className="size-6 sm:size-8 object-contain opacity-70 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
                        />
                        <img
                            src={"/desgin/home.png"}
                            alt="Housing logo"
                            className="size-6 sm:size-8 object-contain opacity-70 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
}




