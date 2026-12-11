import React from "react";
import { Head, Link } from "@inertiajs/react";

import {
    Box,
    Building2,
    Globe,
    MapPin,
    DollarSign,
    ArrowUpRight,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    House,
    LayoutGrid,
    SearchX,
    CheckCircle2,
    Wrench,
    Clock3,
} from "lucide-react";

import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";
import Hero from "./Hero";
const ORIGIN = APP_CONFIG.ORIGIN;

function localUrl(path = "") {
    return `${ORIGIN}/${String(path).replace(/^\/+/, "")}`;
}

function photoUrl(photo) {
    if (typeof photo !== "string" || !photo.trim()) return null;
    const value = photo.trim();
    if (/^https?:\/\//i.test(value)) return value;
    if (value.startsWith("/") || value.startsWith("storage/") || value.startsWith("images/")) return localUrl(value);
    return localUrl(`storage/${value}`);
}

function websiteUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
        const raw = value.trim();
        const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : `https://${raw}`);
        return ["http:", "https:"].includes(url.protocol) && url.hostname ? url.href : null;
    } catch {
        return null;
    }
}

function rentLabel(value) {
    if (value == null || String(value).trim() === "" || !Number.isFinite(Number(value))) return null;
    return Number(value).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
}

// ==================================================
// TOP CORNER SVG SHAPES
// ==================================================

function CornerShape({ className = "" }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 180 130"
            preserveAspectRatio="xMaxYMin meet"
            className={`right-0 top-0 pointer-events-none absolute h-[100px] w-[140px] ${className} `}>
            <path
                d="
                    M0 0
                    H180
                    V78
                    C145 92 123 55 88 48
                    C45 40 20 32 0 0
                    Z
                "
                fill="currentColor"
                className="text-primary/15"
            />

            <path
                d="
                    M92 0
                    H180
                    V130
                    C119 123 83 79 92 0
                    Z
                "
                fill="currentColor"
                className="text-primary/20"
            />

            <path
                d="
                    M144 0
                    H180
                    V85
                    C147 74 129 37 144 0
                    Z
                "
                fill="currentColor"
                className="text-primary/10"
            />
        </svg>
    );
}

// ==================================================
// BOTTOM CARD WAVE
// ==================================================

function BottomWave() {
    return (
        <svg aria-hidden="true" viewBox="0 0 420 42" preserveAspectRatio="none" className="bottom-0 left-0 pointer-events-none absolute h-[35px] w-full">
            <path
                d="
                    M0 19
                    C120 -22 186 43 310 33
                    C355 30 395 17 420 12
                    V42
                    H0
                    Z
                "
                fill="currentColor"
                className="text-secondary"
            />

            <path
                d="
                    M0 27
                    C125 -11 194 48 315 35
                    C360 31 396 20 420 15
                    V42
                    H0
                    Z
                "
                fill="currentColor"
                className="text-primary"
            />

            <path
                d="
                    M245 38
                    C315 34 370 31 420 15
                    V42
                    H245
                    Z
                "
                fill="currentColor"
                className="text-background/10"
            />
        </svg>
    );
}

// ==================================================
// BACKGROUND DECORATIVE SHAPES
// ==================================================

function BackgroundShapes() {
    return (
        <div aria-hidden="true" className="inset-0 pointer-events-none absolute overflow-hidden">
            <svg viewBox="0 0 500 500" className="-left-48 top-20 text-primary/5 absolute h-[450px] w-[450px]">
                <path
                    fill="currentColor"
                    d="
                        M250 20
                        C400 -10 490 120 450 250
                        C420 390 300 490 150 440
                        C20 390 -20 280 30 150
                        C60 60 150 35 250 20Z
                    "
                />
            </svg>

            <svg viewBox="0 0 500 500" className="-right-52 text-secondary/5 absolute top-[40%] h-[500px] w-[500px]">
                <path
                    fill="currentColor"
                    d="
                        M220 35
                        C370 -10 490 110 470 270
                        C450 420 290 490 150 440
                        C20 390 -20 220 55 120
                        C90 65 150 50 220 35Z
                    "
                />
            </svg>

            <div className="-bottom-32 h-80 w-80 bg-accent/10 blur-3xl absolute left-1/3 rounded-full" />
        </div>
    );
}

// ==================================================
// PROPERTY STATUS BADGE
// ==================================================

function StatusBadge({ status }) {
    const normalizedStatus = String(status || "Contact for Availability").toLowerCase();

    const isAvailable = normalizedStatus === "available";

    const isMaintenance = normalizedStatus === "maintenance";

    const Icon = isAvailable ? CheckCircle2 : isMaintenance ? Wrench : Clock3;

    return (
        <span className="gap-1.5 border-background/50 bg-background/95 px-3 py-1.5 font-semibold text-heading shadow-sm backdrop-blur-md inline-flex items-center rounded-full border text-[11px]">
            <Icon size={13} className={isAvailable ? "text-primary" : isMaintenance ? "text-secondary" : "text-heading/60"} />

            {status || "Contact for Availability"}
        </span>
    );
}

// ==================================================
// DECORATIVE HEADING LINE
// ==================================================

function DiamondLine({ className = "" }) {
    return (
        <div aria-hidden="true" className={`gap-2 flex items-center ${className} `}>
            <span className="w-12 bg-secondary h-px" />

            <span className="h-1.5 w-1.5 bg-secondary rotate-45" />

            <span className="w-5 bg-secondary/40 h-px" />
        </div>
    );
}

// ==================================================
// PROPERTY CARD
// ==================================================

function PropertyCard({ property, index }) {
    const image = photoUrl(property.cover_photo);
    const website = websiteUrl(property.website_url);
    const detailsUrl = route("properties.show", property.id);
    const formattedRent = rentLabel(property.starting_rent);

    // Virtual tour availability
    const virtualTours = Array.isArray(property.virtual_tours) ? property.virtual_tours : [];
    const hasVirtualTour = virtualTours.length > 0;
    const virtualTourUrl = hasVirtualTour ? route("properties.virtual-tour", property.id) + "?tour=0" : null;

    return (
        <article className="group min-w-0 border-primary/10 bg-white shadow-sm hover:shadow-xl hover:shadow-primary/10 relative isolate flex h-full flex-col overflow-hidden rounded-[26px] border transition-shadow duration-500">
            <div className="mx-2.5 mt-2.5 bg-primary/5 sm:h-[220px] relative h-[210px] shrink-0 overflow-hidden rounded-t-[19px] rounded-b-[8px]">
                {image ? (
                    <img
                        src={image}
                        alt={`${property.name} apartment community`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                ) : (
                    <div className="gap-3 bg-primary/5 flex h-full w-full flex-col items-center justify-center">
                        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                            <Building2 size={30} strokeWidth={1.4} className="text-primary/60" />
                        </div>

                        <span className="text-xs font-medium text-text/60">Property Image</span>
                    </div>
                )}

                {/* Availability */}
                <div className="left-3 top-3 absolute">
                    <StatusBadge status={property.status} />
                </div>
                {/* Virtual Tour */}
                {hasVirtualTour ? (
                    <Link
                        href={virtualTourUrl}
                        className="group/vt top-3 right-3 h-10 gap-0 bg-primary text-white shadow-lg shadow-primary/30 hover:gap-2 hover:bg-heading hover:px-4 focus-visible:outline-primary absolute z-20 inline-flex items-center justify-center overflow-hidden rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
                        aria-label="Open virtual tour"
                        title="Virtual Tour">
                        <span className="h-10 w-10 flex shrink-0 items-center justify-center">
                            <Box size={18} strokeWidth={1.8} />
                        </span>

                        <span className="max-w-0 font-semibold tracking-wider text-[11px] whitespace-nowrap uppercase opacity-0 transition-all duration-300 group-hover/vt:max-w-[120px] group-hover/vt:opacity-100">
                            Virtual Tour
                        </span>
                    </Link>
                ) : (
                    <button
                        type="button"
                        disabled
                        aria-label="Virtual tour unavailable"
                        title="Virtual Tour Unavailable"
                        className="top-3 right-3 h-10 w-10 border-primary/10 bg-background/90 text-primary/40 shadow-sm backdrop-blur-sm absolute z-20 inline-flex cursor-not-allowed items-center justify-center rounded-full border">
                        <Globe size={18} strokeWidth={1.8} />
                    </button>
                )}

                {/* Property number */}
                <div className="bottom-3 right-3 h-9 w-9 rounded-xl bg-background/95 text-xs font-semibold text-primary backdrop-blur-sm absolute flex items-center justify-center">
                    {String(index + 1).padStart(2, "0")}
                </div>
            </div>

            {/* ======================================
                PROPERTY CONTENT
            ====================================== */}

            <div className="px-3 pt-6 pb-14 sm:px-4 lg:px-5 relative flex flex-1 flex-col overflow-hidden">
                <CornerShape />

                {/* Icon and category — single row */}
                <div className="mb-4 gap-3 relative z-10 flex items-center">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background flex shrink-0 items-center justify-center transition-colors duration-300">
                        <Building2 size={22} strokeWidth={1.6} />
                    </div>
                    <span className="font-semibold tracking-wide text-primary/80 sm:text-[11px] text-[10px] whitespace-nowrap uppercase">Residential Community</span>
                </div>

                {/* Property Name */}
                <h2 className="font-serif font-bold tracking-tight text-heading sm:text-[18px] relative z-10 text-[15px] leading-[1.12]">{property.name}</h2>

                {/* Decorative Line */}
                <span className="my-4 w-14 bg-secondary group-hover:w-20 block h-[2px] rounded-full transition-all duration-500" />

                {/* Neighborhood */}
                {property.neighborhood && (
                    <div className="mb-3 gap-2 font-medium text-text flex items-start text-[13px]">
                        <MapPin size={16} strokeWidth={1.8} className="mt-0.5 text-primary shrink-0" />

                        <span>{property.neighborhood}</span>
                    </div>
                )}

                {/* Description */}
                <p className="mb-5 text-text/80 sm:text-sm line-clamp-3 text-[13px] leading-[1.85]">
                    {property.description || "Discover comfortable apartment living in a thoughtfully maintained residential community."}
                </p>

                <div className="gap-1.5 relative z-10 mt-auto grid shrink-0 grid-cols-2">
                    <Link
                        href={detailsUrl}
                        className="group/button min-h-11 gap-1 bg-primary px-1.5 py-3 xl:text-[11px] font-semibold text-white hover:bg-heading inline-flex items-center justify-center rounded-full text-center text-[10px] whitespace-nowrap transition">
                        Explore Property
                        <ArrowUpRight size={13} className="group-hover/button:-translate-y-0.5 shrink-0 transition-transform" />
                    </Link>
                    {website ? (
                        <a
                            href={website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-11 gap-1 border-primary/20 bg-primary/5 px-1.5 py-3 xl:text-[11px] font-semibold text-primary hover:bg-primary hover:text-white inline-flex items-center justify-center rounded-full border text-center text-[10px] whitespace-nowrap transition">
                            <Globe size={13} className="shrink-0" /> View Website
                        </a>
                    ) : (
                        <Link
                            href={detailsUrl}
                            className="min-h-11 gap-1 border-primary/20 bg-primary/5 px-1.5 py-3 xl:text-[11px] font-semibold text-primary hover:bg-primary hover:text-white inline-flex items-center justify-center rounded-full border text-center text-[10px] whitespace-nowrap transition">
                            <LayoutGrid size={13} className="shrink-0" /> View Units
                        </Link>
                    )}
                </div>
            </div>

            {/* Bottom Wave */}
            <BottomWave />
        </article>
    );
}

// ==================================================
// EMPTY PROPERTY STATE
// ==================================================

function EmptyState() {
    return (
        <div className="border-primary/10 bg-background px-5 py-20 relative isolate overflow-hidden rounded-[26px] border text-center">
            <CornerShape />

            <div className="mb-5 h-20 w-20 bg-primary/10 mx-auto flex items-center justify-center rounded-[24px]">
                <SearchX size={34} strokeWidth={1.4} className="text-primary" />
            </div>

            <h3 className="mb-3 font-serif text-2xl font-bold text-heading">No Properties Found</h3>

            <p className="mb-6 max-w-sm text-sm leading-relaxed text-text/70 mx-auto">
                There are currently no properties to display. Please check back soon to discover our residential communities.
            </p>

            <Link
                href={APP_CONFIG.HOME_URL}
                className="gap-2 bg-primary px-6 py-3 text-xs font-semibold text-white hover:bg-heading inline-flex items-center justify-center rounded-full transition-colors">
                Return to Home
                <ArrowRight size={15} />
            </Link>

            <BottomWave />
        </div>
    );
}

// ==================================================
// PAGINATION
// ==================================================

function Pagination({ links = [] }) {
    if (links.length <= 3) return null;

    return (
        <nav aria-label="Property pagination" className="mt-12 gap-2 flex flex-wrap items-center justify-center">
            {links.map((link, index) => {
                const isPrevious = index === 0;

                const isNext = index === links.length - 1;

                const className = `
                    inline-flex min-h-10 min-w-10
                    items-center justify-center
                    gap-2 rounded-xl border
                    px-3 py-2
                    text-xs font-semibold
                    transition-all duration-300

                    ${link.active ? "border-primary bg-primary text-white" : "border-primary/10 bg-background text-heading hover:bg-primary/10"}

                    ${!link.url ? "cursor-not-allowed opacity-40" : ""}
                `;

                const content = isPrevious ? (
                    <ChevronLeft size={17} />
                ) : isNext ? (
                    <ChevronRight size={17} />
                ) : (
                    <span
                        dangerouslySetInnerHTML={{
                            __html: link.label,
                        }}
                    />
                );

                const label = isPrevious ? "Previous page" : isNext ? "Next page" : `Page ${link.label}`;

                return link.url ? (
                    <Link key={index} href={link.url} aria-label={label} aria-current={link.active ? "page" : undefined} className={className}>
                        {content}
                    </Link>
                ) : (
                    <span key={index} aria-disabled="true" aria-label={label} className={className}>
                        {content}
                    </span>
                );
            })}
        </nav>
    );
}

function PropertiesCTA() {
    return (
        <section className="mt-16 border-primary/10 bg-white px-6 py-10 pb-14 sm:px-10 lg:px-12 lg:py-12 lg:pb-16 relative isolate overflow-hidden rounded-[28px] border">
            <CornerShape className="!h-[180px] !w-[250px]" />

            {/* Decorative circle */}
            <div aria-hidden="true" className="-bottom-24 -left-20 h-64 w-64 border-primary/5 absolute rounded-full border-[35px]" />

            <div className="gap-7 lg:flex-row lg:items-center lg:justify-between relative z-10 flex flex-col items-start">
                <div className="max-w-xl">
                    <span className="gap-2 bg-primary/10 px-3 py-1.5 font-semibold tracking-wider text-primary inline-flex items-center rounded-full text-[11px] uppercase">
                        <House size={13} />
                        We're Here to Help
                    </span>

                    <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-heading sm:text-4xl">Your Next Home Starts Here.</h2>

                    <DiamondLine className="my-4" />

                    <p className="text-sm text-text/80 leading-[1.85]">
                        Have questions about our properties or apartment availability? Connect with our team to learn more about finding your next home with Triumph Residential.
                    </p>
                </div>

                <Link
                    href={localUrl(APP_CONFIG.CONTACT_URL)}
                    className="group/cta gap-3 bg-primary px-6 py-3.5 font-semibold text-white hover:bg-heading inline-flex shrink-0 items-center justify-center rounded-full text-[13px] transition-colors duration-300">
                    Contact Our Team
                    <ArrowUpRight
                        size={17}
                        className="motion-safe:group-hover/cta:-translate-y-0.5 motion-safe:group-hover/cta:translate-x-0.5 transition-transform duration-300"
                    />
                </Link>
            </div>

            <BottomWave />
        </section>
    );
}

export default function Index({ properties }) {
    const propertyList = properties?.data ?? [];

    const paginationLinks = properties?.links ?? [];

    const totalProperties = properties?.total ?? propertyList.length;

    const firstProperty = properties?.from ?? 1;

    return (
        <PublicLayout>
            <Head title="Our Properties | Triumph Residential">
                <meta
                    head-key="description"
                    name="description"
                    content="Explore Triumph Residential apartment communities. Discover residential properties, apartment availability, rental information and your next place to call home."
                />
            </Head>

            <Hero />

            <section className="bg-background relative isolate overflow-hidden">
                <BackgroundShapes />

                <div className="max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative z-10 mx-auto">
                    <div className="mb-9 gap-5 sm:flex-row sm:items-end sm:justify-between flex flex-col">
                        <div>
                            <div className="mb-3 gap-2 flex items-center">
                                <span className="w-7 bg-secondary h-px" />

                                <span className="font-semibold text-primary text-[11px] tracking-[0.18em] uppercase">Explore Our Portfolio</span>
                            </div>

                            <h2 className="font-serif text-3xl font-bold leading-tight text-heading sm:text-4xl">Our Residential Communities</h2>

                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-text/70">Discover our communities and explore the features that make each property unique.</p>
                        </div>

                        <div className="gap-2 rounded-xl border-primary/10 bg-primary/5 px-4 py-2.5 inline-flex w-fit shrink-0 items-center border">
                            <LayoutGrid size={16} strokeWidth={1.7} className="text-primary" />

                            <span className="text-xs font-medium text-text">
                                Showing <strong className="text-heading">{propertyList.length}</strong> of {totalProperties}
                            </span>
                        </div>
                    </div>

                    {propertyList.length === 0 ? (
                        <EmptyState />
                    ) : (
                        <div className="gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7 grid grid-cols-1 items-stretch">
                            {propertyList.map((property, index) => (
                                <PropertyCard key={property.id} property={property} index={firstProperty - 1 + index} />
                            ))}
                        </div>
                    )}

                    <Pagination links={paginationLinks} />
                    <PropertiesCTA />
                </div>
            </section>
        </PublicLayout>
    );
}
