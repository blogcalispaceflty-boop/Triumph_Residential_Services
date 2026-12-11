import React, { useEffect, useState, useRef } from "react";
import { Head, Link } from "@inertiajs/react";
import {
    ArrowLeft,
    ArrowUpRight,
    MapPin,
    Phone,
    Globe,
    DollarSign,
    Images,
    X,
    Building2,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Maximize2,
    House,
    LayoutGrid,
    Info,
    Waves,
    Car,
    Wifi,
    Dumbbell,
    LockKeyhole,
    WashingMachine,
    PawPrint,
    Wind,
    Trees,
    Mail,
    CalendarDays,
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
function phoneUrl(value) {
    const number = String(value || "").replace(/[^\d+]/g, "");
    return number.replace(/\D/g, "").length >= 7 ? `tel:${number}` : null;
}
const primaryButton =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-semibold text-white transition hover:bg-heading focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const secondaryButton =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/20 bg-background px-5 py-3 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
function CornerShape({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 180 130" className={`right-0 top-0 h-20 w-28 pointer-events-none absolute ${className}`}>
            <path d="M0 0H180V78C145 92 123 55 88 48C45 40 20 32 0 0Z" fill="currentColor" className="text-primary/15" />
            <path d="M92 0H180V130C119 123 83 79 92 0Z" fill="currentColor" className="text-primary/20" />
            <path d="M144 0H180V85C147 74 129 37 144 0Z" fill="currentColor" className="text-primary/10" />
        </svg>
    );
}
function BottomWave() {
    return (
        <svg aria-hidden="true" viewBox="0 0 420 42" preserveAspectRatio="none" className="bottom-0 left-0 h-7 pointer-events-none absolute w-full">
            <path d="M0 19C120 -22 186 43 310 33C355 30 395 17 420 12V42H0Z" fill="currentColor" className="text-secondary" />
            <path d="M0 27C125 -11 194 48 315 35C360 31 396 20 420 15V42H0Z" fill="currentColor" className="text-primary" />
        </svg>
    );
}
function SectionHeading({ icon: Icon, eyebrow, title, description }) {
    return (
        <div className="mb-6 relative z-10">
            <div className="mb-3 gap-2 font-semibold tracking-widest text-primary flex items-center text-[11px] uppercase">
                <Icon size={16} /> {eyebrow}
            </div>
            <h2 className="font-serif text-2xl font-bold leading-tight text-heading sm:text-3xl">{title}</h2>
            <div className="my-3 gap-2 flex items-center" aria-hidden="true">
                <span className="w-12 bg-secondary h-px" />
                <span className="h-1.5 w-1.5 bg-secondary rotate-45" />
                <span className="w-5 bg-secondary/40 h-px" />
            </div>
            {description && <p className="max-w-2xl text-sm leading-relaxed text-text/80">{description}</p>}
        </div>
    );
}
function Panel({ children, className = "", id }) {
    return (
        <section id={id} className={`border-primary/10 bg-white p-5 shadow-sm sm:p-7 relative isolate overflow-hidden rounded-[26px] border ${className}`}>
            <CornerShape />
            <div className="relative z-10">{children}</div>
        </section>
    );
}
function InfoCard({ icon: Icon, title, value, href, external }) {
    return (
        <div className="min-w-0 border-primary/10 bg-primary/[0.035] p-4 pb-6 hover:bg-primary/[0.07] relative isolate flex flex-col overflow-hidden rounded-[20px] border transition">
            <CornerShape className="!h-12 !w-16" />
            <div className="mb-3 h-11 w-11 rounded-xl bg-primary/10 text-primary relative flex items-center justify-center">
                <Icon size={21} strokeWidth={1.7} />
            </div>
            <p className="mb-1 font-semibold tracking-wide text-text/70 relative text-[11px] uppercase">{title}</p>
            {href ? (
                <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="text-sm font-semibold text-primary relative break-words hover:underline">
                    {value}
                    {external && <ArrowUpRight size={13} className="ml-1 inline" />}
                </a>
            ) : (
                <p className="text-sm font-semibold text-heading relative break-words">{value}</p>
            )}
            <span className="mt-3 w-8 bg-secondary h-[2px] rounded-full" />
        </div>
    );
}
function amenityIcon(name) {
    const text = name.toLowerCase();
    if (/pool|spa|swim/.test(text)) return Waves;
    if (/parking|garage|carport/.test(text)) return Car;
    if (/wifi|wi-fi|internet/.test(text)) return Wifi;
    if (/fitness|gym/.test(text)) return Dumbbell;
    if (/gated|security|access/.test(text)) return LockKeyhole;
    if (/laundry|washer|dryer/.test(text)) return WashingMachine;
    if (/pet|dog|cat/.test(text)) return PawPrint;
    if (/air condition|heating|ventilation/.test(text)) return Wind;
    if (/garden|park|outdoor|courtyard/.test(text)) return Trees;
    return CheckCircle2;
}
function AmenityCard({ name }) {
    const Icon = amenityIcon(name);
    return (
        <div className="min-h-24 gap-3 rounded-2xl border-primary/10 bg-primary/[0.035] p-4 hover:bg-primary/10 relative isolate flex items-center overflow-hidden border transition">
            <CornerShape className="!h-10 !w-14" />
            <span className="h-10 w-10 rounded-xl bg-primary/10 text-primary relative flex shrink-0 items-center justify-center">
                <Icon size={20} strokeWidth={1.7} />
            </span>
            <span className="text-sm font-semibold text-heading relative break-words">{name}</span>
        </div>
    );
}
function ImagePreview({ images, index, setIndex, name }) {
    const closeRef = useRef(null);
    const active = index !== null;
    useEffect(() => {
        if (!active) return;
        const previousFocus = document.activeElement;
        const oldOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        function keydown(event) {
            if (event.key === "Escape") setIndex(null);
            if (event.key === "ArrowLeft") setIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
            if (event.key === "ArrowRight") setIndex((i) => (i === null ? null : (i + 1) % images.length));
            if (event.key === "Tab") {
                const buttons = Array.from(closeRef.current?.closest('[role="dialog"]')?.querySelectorAll("button:not([disabled])") || []);
                if (!buttons.length) return;
                const first = buttons[0],
                    last = buttons[buttons.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        }
        window.addEventListener("keydown", keydown);
        return () => {
            document.body.style.overflow = oldOverflow;
            window.removeEventListener("keydown", keydown);
            previousFocus?.focus();
        };
    }, [active, images.length, setIndex]);
    if (!active || !images[index]) return null;
    const navClass = "absolute top-1/2 -translate-y-1/2 rounded-full bg-background p-3 text-primary shadow-md hover:bg-primary hover:text-white";
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${name} photo preview`}
            className="inset-0 bg-black/90 p-4 sm:p-10 fixed z-[999] flex items-center justify-center"
            onClick={() => setIndex(null)}>
            <div className="max-w-6xl gap-3 relative flex max-h-[90vh] w-full flex-col items-center" onClick={(event) => event.stopPropagation()}>
                <div className="text-sm text-white flex w-full items-center justify-between">
                    <span>
                        {index + 1} / {images.length}
                    </span>
                    <button ref={closeRef} type="button" aria-label="Close preview" onClick={() => setIndex(null)} className="bg-background p-2.5 text-heading rounded-full">
                        <X size={21} />
                    </button>
                </div>
                <div className="relative w-full">
                    <img src={images[index]} alt={`${name} photo ${index + 1}`} className="rounded-2xl mx-auto max-h-[75vh] w-full object-contain" />
                    {images.length > 1 && (
                        <>
                            <button
                                type="button"
                                aria-label="Previous photo"
                                className={`${navClass} left-2`}
                                onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}>
                                <ChevronLeft size={22} />
                            </button>
                            <button type="button" aria-label="Next photo" className={`${navClass} right-2`} onClick={() => setIndex((i) => (i + 1) % images.length)}>
                                <ChevronRight size={22} />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
export default function Show({ property }) {
    const [previewIndex, setPreviewIndex] = useState(null);

    const name = property.name || "Residential Community";
    const cover = photoUrl(property.cover_photo);
    const gallery = (Array.isArray(property.gallery_photos) ? property.gallery_photos : []).map(photoUrl).filter(Boolean);
    const images = [...new Set([cover, ...gallery].filter(Boolean))];
    const amenities = (Array.isArray(property.amenities) ? property.amenities : String(property.amenities || "").split(",")).map((a) => String(a).trim()).filter(Boolean);
    const website = websiteUrl(property.website_url);
    const rent = rentLabel(property.starting_rent);
    const phone = phoneUrl(property.leasing_contact);
    const contact = localUrl(APP_CONFIG.CONTACT_URL);
    const status = property.status || "Contact for Availability";
    const description = String(property.description || "").trim();
    const seoDescription = (property.meta_description || description || `Explore ${name}, property information, amenities and leasing details with ${APP_CONFIG.APPNAME}.`)
        .replace(/\s+/g, " ")
        .slice(0, 160);
    const virtualTours = Array.isArray(property.virtual_tours) ? property.virtual_tours : [];
    const hasVirtualTour = virtualTours.length > 0;
    const virtualTourUrl = hasVirtualTour ? route("properties.virtual-tour", property.id) + "?tour=0" : null;
    return (
        <PublicLayout>
            <Head title={property.meta_title || `${name} | ${APP_CONFIG.APPNAME}`}>
                <meta head-key="description" name="description" content={seoDescription} />
                {property.meta_keywords && <meta head-key="keywords" name="keywords" content={property.meta_keywords} />}
                <meta head-key="og:title" property="og:title" content={property.meta_title || `${name} | ${APP_CONFIG.APPNAME}`} />
                <meta head-key="og:description" property="og:description" content={seoDescription} />
                <meta head-key="og:image" property="og:image" content={cover || localUrl(APP_CONFIG.SEO.IMAGE)} />
            </Head>
            <Hero property={property} />
            <div className="bg-background text-text relative isolate overflow-hidden">
                <div aria-hidden="true" className="-left-40 top-48 h-96 w-96 bg-primary/5 pointer-events-none absolute rounded-full" />
                <div aria-hidden="true" className="-right-40 h-96 w-96 bg-secondary/5 pointer-events-none absolute top-1/2 rounded-full" />
                <div className="max-w-7xl space-y-7 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 relative mx-auto">
                    <nav aria-label="Breadcrumb" className="gap-2 text-xs font-medium text-text/70 flex flex-wrap items-center">
                        <Link href={APP_CONFIG.HOME_URL} className="gap-1.5 hover:text-primary inline-flex items-center">
                            <House size={14} /> Home
                        </Link>
                        <ChevronRight size={13} />
                        <Link href={route("properties.index")} className="hover:text-primary">
                            Properties
                        </Link>
                        <ChevronRight size={13} />
                        <span aria-current="page" className="text-primary">
                            {name}
                        </span>
                    </nav>
                    <Link href={route("properties.index")} className={secondaryButton}>
                        <ArrowLeft size={16} /> All Properties
                    </Link>
                    <Panel>
                        <SectionHeading icon={Building2} eyebrow="Residential Community" title={name} description={property.neighborhood || undefined} />
                        <div className="gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start grid">
                            <div className="min-w-0 rounded-2xl bg-primary/5 relative overflow-hidden">
                                {cover ? (
                                    <button
                                        type="button"
                                        onClick={() => setPreviewIndex(images.indexOf(cover))}
                                        className="group relative block w-full overflow-hidden"
                                        aria-label={`Enlarge ${name} cover photo`}>
                                        <img src={cover} alt={name} className="h-72 sm:h-[380px] w-full object-cover transition duration-700 group-hover:scale-105" />
                                        <span className="bottom-3 right-3 bg-background/95 p-3 text-primary absolute rounded-full">
                                            <Maximize2 size={18} />
                                        </span>
                                    </button>
                                ) : (
                                    <div className="h-72 sm:h-[380px] flex items-center justify-center">
                                        <Building2 size={64} className="text-primary/30" />
                                    </div>
                                )}
                                <span className="left-3 top-3 gap-1.5 bg-background/95 px-3 py-2 text-xs font-semibold text-primary absolute inline-flex items-center rounded-full">
                                    <Info size={14} /> {status}
                                </span>
                            </div>
                            <div className="min-w-0 gap-3 sm:grid-cols-2 grid grid-cols-1">
                                <InfoCard icon={MapPin} title="Neighborhood" value={property.neighborhood || "Contact for Location"} />
                                <InfoCard icon={DollarSign} title="Starting Rent" value={rent || "Contact for Pricing"} />
                                <InfoCard icon={Phone} title="Leasing Contact" value={property.leasing_contact || "Contact Our Team"} href={phone} />
                                <InfoCard icon={Globe} title="Property Website" value={website ? "Visit Official Website" : "Website Not Listed"} href={website} external />
                                <InfoCard icon={Info} title="Property Status" value={status} />
                                <InfoCard icon={Building2} title="Property Type" value="Residential Community" />
                            </div>
                        </div>
                        <div className="mt-6 gap-3 flex flex-wrap">
                            {phone ? (
                                <a href={phone} className={primaryButton}>
                                    <Phone size={16} /> Contact Leasing
                                </a>
                            ) : (
                                <Link href={contact} className={primaryButton}>
                                    <Mail size={16} /> Contact Leasing
                                </Link>
                            )}

                            {virtualTourUrl && (
                                <Link
                                    href={virtualTourUrl}
                                    className="min-h-11 gap-2 bg-secondary px-5 py-3 text-xs font-semibold text-white hover:bg-heading focus-visible:outline-primary inline-flex items-center justify-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-4"
                                    aria-label="Open virtual tour"
                                    title="Virtual Tour">
                                    <Globe size={18} strokeWidth={1.8} />
                                    Virtual Tour
                                </Link>
                            )}

                            {website ? (
                                <a href={website} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                                    <Globe size={16} /> View Website <ArrowUpRight size={14} />
                                </a>
                            ) : (
                                <a href="#property-information" className={secondaryButton}>
                                    <LayoutGrid size={16} /> Property Information
                                </a>
                            )}
                        </div>
                    </Panel>
                    <Panel id="property-information" className="scroll-mt-28">
                        <div className="min-w-0 gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-0 grid grid-cols-1">
                            <div className="min-w-0 lg:pr-8 xl:pr-10 relative">
                                <SectionHeading icon={Info} eyebrow="Get to Know Us" title="About the Community" />
                                <p className="text-sm text-text sm:text-[15px] leading-[1.9] break-words whitespace-pre-line">
                                    {description || "Contact our leasing team for more information about this residential community."}
                                </p>
                            </div>
                            <div className="min-w-0 border-primary/15 pt-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 xl:pl-10 relative border-t">
                                <SectionHeading
                                    icon={LayoutGrid}
                                    eyebrow="Community Features"
                                    title="Property Amenities"
                                    description="Explore the amenities listed for this community."
                                />
                                {amenities.length ? (
                                    <div className="gap-3 grid grid-cols-1 min-[420px]:grid-cols-2">
                                        {amenities.map((name, i) => (
                                            <AmenityCard key={`${name}-${i}`} name={name} />
                                        ))}
                                    </div>
                                ) : (
                                    <p className="rounded-xl bg-primary/5 p-4 text-sm text-text/80">Contact leasing for the latest amenity information.</p>
                                )}
                            </div>
                        </div>
                    </Panel>

                    <Panel>
                        <SectionHeading
                            icon={Images}
                            eyebrow="Explore the Community"
                            title="Property Gallery"
                            description={
                                gallery.length
                                    ? `${gallery.length} photos — select an image to view it in full size.`
                                    : "Additional property photos will appear here when available."
                            }
                        />
                        {gallery.length > 0 ? (
                            <div className="gap-3 sm:grid-cols-3 lg:grid-cols-4 grid grid-cols-2">
                                {gallery.map((image, i) => (
                                    <button
                                        key={`${image}-${i}`}
                                        type="button"
                                        onClick={() => setPreviewIndex(images.indexOf(image))}
                                        aria-label={`View property photo ${i + 1}`}
                                        className="group h-32 rounded-2xl border-primary/10 bg-primary/5 sm:h-44 lg:h-48 relative overflow-hidden border">
                                        <img
                                            src={image}
                                            alt={`${name} gallery photo ${i + 1}`}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                        <span className="bottom-2 right-2 rounded-lg bg-background/90 p-2 text-primary absolute">
                                            <Maximize2 size={15} />
                                        </span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="gap-3 rounded-xl bg-primary/5 p-4 text-sm text-text/70 flex items-center">
                                <Images size={22} className="text-primary" /> No additional gallery photos listed.
                            </div>
                        )}
                    </Panel>

                    <section className="border-primary/10 bg-white p-6 pb-12 sm:p-10 sm:pb-14 relative isolate overflow-hidden rounded-[28px] border">
                        <CornerShape className="!h-36 !w-48" />
                        <div className="gap-5 lg:flex-row lg:items-center lg:justify-between relative z-10 flex flex-col">
                            <div className="max-w-xl">
                                <SectionHeading
                                    icon={CalendarDays}
                                    eyebrow="Leasing Information"
                                    title="Interested in This Community?"
                                    description={`Connect with the leasing team to learn more about ${name}, rental availability and scheduling a tour.`}
                                />
                                <div className="gap-3 sm:grid-cols-2 grid">
                                    <InfoCard
                                        icon={Phone}
                                        title="Leasing Contact"
                                        value={property.leasing_contact || APP_CONFIG.PHONE}
                                        href={phone || phoneUrl(APP_CONFIG.PHONE_RAW)}
                                    />
                                    <InfoCard icon={CheckCircle2} title="Availability" value={status} />
                                </div>
                            </div>
                            <div className="gap-3 flex flex-wrap">
                                <Link href={contact} className={primaryButton}>
                                    Contact Our Team <ArrowUpRight size={16} />
                                </Link>
                                {website ? (
                                    <a href={website} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
                                        View Website <Globe size={16} />
                                    </a>
                                ) : (
                                    <Link href={route("properties.index")} className={secondaryButton}>
                                        All Properties <ArrowUpRight size={16} />
                                    </Link>
                                )}
                            </div>
                        </div>
                        <BottomWave />
                    </section>
                </div>
            </div>
            <ImagePreview images={images} index={previewIndex} setIndex={setPreviewIndex} name={name} />
        </PublicLayout>
    );
}
