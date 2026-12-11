import { useEffect, useState, useRef } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import APP_CONFIG from "@/Pages/Config";

const ORIGIN = APP_CONFIG.ORIGIN;

function localUrl(path) {
    return new URL(path, `${ORIGIN}/`).href;
}

function routePath(href) {
    try {
        const parsed = new URL(href, `${ORIGIN}/`);
        return parsed.origin === ORIGIN ? parsed.pathname.replace(/\/+$/, "") || "/" : null;
    } catch {
        return null;
    }
}

const DEFAULT_NAVIGATION = [
    { label: "Home", href: APP_CONFIG.HOME_URL },
    { label: "Amenities", href: localUrl(APP_CONFIG.AMENITIES_URL) },
    { label: "Property", href: localUrl(APP_CONFIG.PROPERTY) },
    { label: "Contact", href: localUrl(APP_CONFIG.CONTACT_URL) },
];
const SERVICES_LINK = {
    label: "Services",
    href: localUrl("/services"),
    children: [
        { label: "Property Operations", href: localUrl("/property-operations") },
        { label: "Regulatory Compliance", href: localUrl("/regulatory-compliance") },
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
                  href: localUrl(link.url),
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

    return (
        <footer className="bg-primary text-background relative isolate overflow-hidden">
            <svg aria-hidden="true" viewBox="0 0 280 230" className="bottom-0 left-0 w-40 sm:w-56 pointer-events-none absolute -z-10">
                <path className="fill-secondary/15" d="M0 0C75 20 30 100 120 145S210 210 280 230H0Z" />
                <path className="fill-accent/15" d="M0 65C50 55 48 140 115 165S170 215 220 230H0Z" />
            </svg>

            <div className="max-w-site px-5 pt-12 sm:px-8 sm:pt-14 lg:px-12 relative mx-auto">
                <div className="mb-9 gap-4 sm:mb-12 flex items-center">
                    <span className="bg-background/30 h-px flex-1" />
                    <svg aria-hidden="true" viewBox="0 0 48 16" className="h-4 w-12 text-accent" fill="none" stroke="currentColor">
                        <path d="M0 8H16M32 8H48M24 1L31 8L24 15L17 8Z" />
                    </svg>
                    <span className="bg-background/30 h-px flex-1" />
                </div>

                <div className="gap-x-8 gap-y-10 border-background/25 pb-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.25fr_1.25fr_0.7fr_0.9fr_1.2fr] xl:gap-7 grid grid-cols-1 border-b">
                    <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                        <Link href={APP_CONFIG.HOME_URL} className="inline-flex items-center" aria-label="Go to home">
                            {APP_CONFIG.DARKLOGO ? (
                                <img src={APP_CONFIG.DARKLOGO} alt={APP_CONFIG.APPNAME} className="h-20 sm:h-24 w-auto max-w-[200px] object-contain" />
                            ) : (
                                <span className="font-serif text-3xl leading-tight text-background italic">{APP_CONFIG.APPNAME}</span>
                            )}
                        </Link>

                        <p className="mt-1 text-background/80 max-w-[260px] text-[12px] leading-[1.9]">
                            Thoughtfully designed apartment homes and a welcoming community for comfortable everyday living.
                        </p>

                        <div className="mt-5 gap-2 flex items-center">
                            <span className="w-8 bg-accent h-px" />
                            <span className="text-background/80 text-[10px] tracking-[0.18em] uppercase">Experience Better Living</span>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-5 border-background/20 pb-3 font-serif text-xl font-semibold tracking-wide text-background border-b italic">Find Us</h3>

                        <div className="space-y-4">
                            {mapUrl && (
                                <a
                                    href={mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group gap-3 leading-5 text-background/90 hover:text-background flex items-start text-[13px] transition">
                                    <MapPin size={16} className="mt-0.5 text-accent group-hover:text-background shrink-0 transition" />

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
                                    className="group gap-3 text-background/90 hover:text-background flex items-center text-[13px] transition">
                                    <Phone size={16} className="text-accent group-hover:text-background shrink-0 transition" />
                                    {APP_CONFIG.PHONE}
                                </a>
                            )}

                            {APP_CONFIG.EMAIL && (
                                <a
                                    href={`mailto:${APP_CONFIG.EMAIL}`}
                                    className="group gap-3 min-w-0 text-background/90 hover:text-background flex items-start text-[13px] break-all transition">
                                    <Mail size={16} className="mt-0.5 text-accent group-hover:text-background shrink-0 transition" />
                                    {APP_CONFIG.EMAIL}
                                </a>
                            )}

                            <nav aria-label="Legal navigation" className="gap-x-2 gap-y-2 border-background/20 pt-3 flex flex-wrap items-center border-t text-[11px]">
                                <Link href={localUrl("/PrivacyPolicy")} className="text-background/90 hover:text-accent whitespace-nowrap transition-colors">
                                    Privacy Policy
                                </Link>
                                <span aria-hidden="true" className="h-3 bg-background/30 w-px" />
                                <Link href={localUrl("/CCPACompliance")} className="text-background/90 hover:text-accent whitespace-nowrap transition-colors">
                                    CCPA
                                </Link>
                            </nav>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-5 border-background/20 pb-3 font-serif text-xl font-semibold tracking-wide text-background border-b italic">Explore</h3>

                        <ul className="space-y-3">
                            {navigation.map((item) =>
                                item.children ? (
                                    <li key={item.href} ref={servicesRef} className="relative">
                                        <button
                                            type="button"
                                            aria-expanded={servicesOpen}
                                            aria-controls="footer-services-menu"
                                            onClick={() => setServicesOpen((open) => !open)}
                                            className={`group gap-2 flex w-full items-center text-left text-[13px] transition-colors ${servicesOpen || item.children.some((child) => isActive(child.href)) ? "text-accent" : "text-background/90 hover:text-background"}`}>
                                            <span className="w-0 bg-accent group-hover:w-3 h-px transition-all duration-300" />
                                            {item.label}
                                            <ChevronDown size={14} className={`shrink-0 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                                        </button>
                                        {servicesOpen && (
                                            <ul id="footer-services-menu" className="ml-2 mt-3 space-y-2 border-accent/40 pl-3 border-l">
                                                {item.children.map((child) => (
                                                    <li key={child.href}>
                                                        <Link
                                                            href={child.href}
                                                            onClick={() => setServicesOpen(false)}
                                                            aria-current={isActive(child.href) ? "page" : undefined}
                                                            className={`group gap-2 rounded-md px-2 py-2 leading-relaxed flex items-center text-[12px] transition-colors ${isActive(child.href) ? "bg-background/10 text-accent" : "text-background/80 hover:bg-background/10 hover:text-accent"}`}>
                                                            <ArrowRight size={12} className="text-accent shrink-0" />
                                                            {child.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ) : (
                                    <li key={item.href}>
                                        <Link href={item.href} className="group gap-2 text-background/90 hover:text-background flex items-center text-[13px] transition">
                                            <span className="w-0 bg-accent group-hover:w-3 h-px transition-all duration-300" />
                                            {item.label}
                                        </Link>
                                    </li>
                                ),
                            )}
                        </ul>
                    </div>

                    <div className="col-span-1">
                        <h3 className="mb-5 border-background/20 pb-3 font-serif text-xl font-semibold tracking-wide text-background border-b italic">Resources</h3>

                        <div className="space-y-2">
                            {socials
                                .filter((social) => social.url)
                                .map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group gap-3 text-background/90 hover:text-background flex items-center text-[13px] transition">
                                        <span className="h-9 w-9 rounded-tr-md rounded-bl-md border-background/30 bg-background/10 group-hover:border-accent group-hover:bg-accent group-hover:text-heading flex shrink-0 items-center justify-center rounded-tl-[16px] rounded-br-[16px] border transition duration-300">
                                            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                                                <path d={social.path} />
                                            </svg>
                                        </span>

                                        <span className="group-hover:text-background transition-colors">{social.label}</span>

                                        <ArrowRight size={14} className="group-hover:translate-x-1 ml-auto opacity-0 transition-all group-hover:opacity-100" />
                                    </a>
                                ))}
                        </div>
                    </div>

                    <div className="min-w-0 border-background/20 bg-background/10 p-5 col-span-1 rounded-[24px] border">
                        <h3 className="mb-5 border-background/20 pb-3 font-serif text-xl font-semibold tracking-wide text-background border-b italic">Get In Touch</h3>

                        <p className="text-background/80 sm:text-[12px] sm:leading-[1.9] max-w-[260px] text-[11px] leading-[1.8]">
                            Interested in finding your perfect home? Our team is here to help.
                        </p>

                        <div className="mt-4 gap-2.5 sm:mt-6 sm:gap-3 flex w-full flex-col">
                            <Link
                                href={localUrl(APP_CONFIG.CONTACT_URL)}
                                className="group min-h-10 gap-2 border-accent bg-background px-2.5 py-2.5 font-bold text-heading hover:bg-accent sm:gap-3 sm:px-4 sm:py-3 sm:text-[12px] sm:tracking-wider flex w-full items-center justify-center rounded-full border text-center text-[10px] tracking-[0.08em] uppercase transition duration-300">
                                <Mail size={14} className="sm:h-[15px] sm:w-[15px] shrink-0" />
                                <span>Contact Us</span>
                                <ArrowRight size={14} className="group-hover:translate-x-1 sm:h-[15px] sm:w-[15px] shrink-0 transition-transform duration-300" />
                            </Link>

                            {APP_CONFIG.PHONE_RAW && (
                                <a
                                    href={`tel:${APP_CONFIG.PHONE_RAW.replace(/[^\d+]/g, "")}`}
                                    className="group min-h-10 gap-2 border-accent/60 bg-accent px-2.5 py-2.5 font-bold text-heading hover:bg-background sm:gap-3 sm:px-4 sm:py-3 sm:text-[12px] sm:tracking-wider flex w-full items-center justify-center rounded-full border text-center text-[10px] tracking-[0.08em] uppercase transition duration-300">
                                    <Phone size={14} className="sm:h-[15px] sm:w-[15px] shrink-0" />
                                    <span>Call Now</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-1 sm:h-[15px] sm:w-[15px] shrink-0 transition-transform duration-300" />
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="gap-4 py-6 sm:flex-row flex flex-col items-center justify-between">
                    <div className="gap-4 sm:justify-start flex flex-wrap items-center justify-center">
                        <p className="leading-5 text-background/80 sm:text-left text-center text-[12px]">
                            © {new Date().getFullYear()} {APP_CONFIG.APPNAME}. All rights reserved.
                        </p>
                    </div>
                    <div className="gap-3 sm:justify-end flex shrink-0 items-center justify-center">
                        <img
                            src={localUrl("/desgin/wheel.png")}
                            alt="Accessibility"
                            className="size-8 object-contain opacity-70 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
                        />
                        <img
                            src={localUrl("/desgin/home.png")}
                            alt="Housing logo"
                            className="size-8 object-contain opacity-70 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
}
