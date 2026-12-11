import { useState, useEffect, useRef } from "react";
import { Head, Link, router } from "@inertiajs/react";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Globe,
    MapPin,
    Phone,
    CalendarDays,
    Maximize,
    Minimize,
    ChevronLeft,
    ChevronRight,
    LoaderCircle,
    RotateCw,
    Check,
    ExternalLink,
    Layers,
    Compass,
    Building2,
    Monitor,
    History,
} from "lucide-react";

import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";
import Hero from "@/Pages/Properties/Hero";

const viewerButton = `
    inline-flex h-10 items-center justify-center
    gap-2 rounded-lg border border-background/20
    bg-background/10 px-3 text-sm font-medium
    text-background transition duration-300
    hover:bg-background/20
    disabled:cursor-not-allowed disabled:opacity-30
`;

const outlineButton = `
    inline-flex items-center justify-center gap-2
    rounded-lg border border-primary/20
    bg-white px-4 py-2.5 text-xs font-semibold
    text-primary transition duration-300
    hover:border-primary hover:bg-primary/5
`;

function CurveArtwork({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 240 240" preserveAspectRatio="none" className={`right-0 top-0 w-36 pointer-events-none absolute -z-10 h-full ${className} `}>
            <path d="M0 0H240V240C140 210 170 85 0 0Z" className="fill-primary/5" />

            <path d="M55 0H240V180C170 145 190 45 55 0Z" className="fill-secondary/10" />

            <path d="M110 0H240V115C205 90 215 30 110 0Z" className="fill-accent/20" />

            <path d="M35 0C180 75 135 195 240 230" fill="none" strokeWidth="1" className="stroke-primary/10" />
        </svg>
    );
}

function DiamondLine({ className = "" }) {
    return (
        <div className={`flex items-center ${className}`}>
            <span className="bg-primary/15 h-px flex-1" />

            <span className="mx-2 h-2 w-2 border-primary/40 rotate-45 border" />

            <span className="bg-primary/15 h-px flex-1" />
        </div>
    );
}

function BackButton({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="group gap-3 rounded-xl border-primary/15 bg-white py-2 pl-2 pr-4 hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-primary sm:pr-5 inline-flex w-fit items-center border text-left transition-all duration-300 focus-visible:outline-2">
            <span className="h-10 w-10 rounded-lg bg-primary text-white group-hover:-translate-x-0.5 flex shrink-0 items-center justify-center transition-all duration-300">
                <ArrowLeft size={20} />
            </span>

            <span>
                <span className="font-medium text-text/60 block text-[10px]">Previous Page</span>

                <span className="text-xs font-bold text-heading sm:text-sm block">Go Back</span>
            </span>

            <History size={17} className="ml-2 text-primary/50 group-hover:text-primary sm:block hidden transition-colors" />
        </button>
    );
}

export default function VirtualTour({ property }) {
    const name = property?.name || "Residential Community";

    const virtualTours = Array.isArray(property?.virtual_tours) ? property.virtual_tours : [];

    const tourCount = virtualTours.length;

    const propertyUrl = property?.id ? route("properties.show", property.id) : route("properties.index");

    const [activeIndex, setActiveIndex] = useState(() => {
        if (typeof window === "undefined") return 0;

        const params = new URLSearchParams(window.location.search);

        const index = parseInt(params.get("tour") || "0", 10);

        return Number.isInteger(index) && index >= 0 && index < tourCount ? index : 0;
    });

    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [reloadKey, setReloadKey] = useState(0);

    const viewerRef = useRef(null);
    const iframeRef = useRef(null);

    const currentTour = virtualTours[activeIndex];

    const expanded = isFullscreen || isExpanded;

    const handleBack = () => {
        if (typeof window === "undefined") return;

        const navigation = window.navigation;

        if (navigation && typeof navigation.canGoBack === "boolean") {
            const previousEntry = navigation.entries().find((entry) => entry.index === navigation.currentEntry?.index - 1);

            if (navigation.canGoBack && previousEntry?.url) {
                try {
                    const previousUrl = new URL(previousEntry.url, window.location.origin);

                    if (previousUrl.origin === window.location.origin) {
                        window.history.back();
                        return;
                    }
                } catch {
                    router.visit(propertyUrl, {
                        replace: true,
                    });

                    return;
                }
            }
        } else if (window.history.length > 1) {
            window.history.back();
            return;
        }

        router.visit(propertyUrl, {
            replace: true,
        });
    };

    const toggleFullscreen = async () => {
        const element = viewerRef.current;

        if (!element) return;

        if (isExpanded) {
            setIsExpanded(false);
            return;
        }

        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
                return;
            }

            if (document.webkitFullscreenElement) {
                await document.webkitExitFullscreen?.();
                return;
            }

            if (element.requestFullscreen) {
                await element.requestFullscreen();
                return;
            }

            if (element.webkitRequestFullscreen) {
                await element.webkitRequestFullscreen();
                return;
            }

            setIsExpanded(true);
        } catch {
            setIsExpanded(true);
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            const element = document.fullscreenElement || document.webkitFullscreenElement;

            setIsFullscreen(Boolean(element && viewerRef.current && (element === viewerRef.current || viewerRef.current.contains(element))));
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);

        document.addEventListener("webkitfullscreenchange", handleFullscreenChange);

        return () => {
            document.removeEventListener("fullscreenchange", handleFullscreenChange);

            document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
        };
    }, []);

    useEffect(() => {
        if (!isExpanded) return;

        const previousBodyOverflow = document.body.style.overflow;

        const previousHtmlOverflow = document.documentElement.style.overflow;

        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsExpanded(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousBodyOverflow;

            document.documentElement.style.overflow = previousHtmlOverflow;

            window.removeEventListener("keydown", handleEscape);
        };
    }, [isExpanded]);

    useEffect(() => {
        const handleHistoryChange = () => {
            const params = new URLSearchParams(window.location.search);

            const index = parseInt(params.get("tour") || "0", 10);

            const nextIndex = Number.isInteger(index) && index >= 0 && index < tourCount ? index : 0;

            if (nextIndex !== activeIndex) {
                setIsLoading(true);
                setActiveIndex(nextIndex);
            }
        };

        window.addEventListener("popstate", handleHistoryChange);

        return () => {
            window.removeEventListener("popstate", handleHistoryChange);
        };
    }, [tourCount, activeIndex]);

    useEffect(() => {
        if (activeIndex >= tourCount && tourCount > 0) {
            setIsLoading(true);
            setActiveIndex(0);
        }
    }, [activeIndex, tourCount]);

    const changeTour = (index) => {
        if (index < 0 || index >= tourCount || index === activeIndex) {
            return;
        }

        setIsLoading(true);
        setActiveIndex(index);

        const url = new URL(window.location.href);

        url.searchParams.set("tour", String(index));

        window.history.replaceState(window.history.state, "", url.toString());
    };

    const reloadTour = () => {
        if (!currentTour?.url) return;

        setIsLoading(true);
        setReloadKey((previous) => previous + 1);
    };

    return (
        <PublicLayout>
            <Head title={`Virtual Tour: ${name} | ${APP_CONFIG.APPNAME}`}>
                <meta head-key="description" name="description" content={property?.meta_description || `Experience ${name} through an immersive virtual property tour.`} />

                {property?.meta_keywords && <meta head-key="keywords" name="keywords" content={property.meta_keywords} />}
            </Head>

            <Hero property={property} virtualTour />

            <div className="bg-background min-h-screen">
                <section className="border-primary/10 bg-white border-b">
                    <div className="gap-4 px-4 py-4 sm:px-6 lg:px-8 mx-auto flex max-w-[1600px] flex-wrap items-center justify-between">
                        <BackButton onClick={handleBack} />

                        <div className="min-w-0 gap-3 flex flex-1 items-center justify-end">
                            <Link href={propertyUrl} className={` ${outlineButton} sm:inline-flex hidden`}>
                                <Building2 size={16} />
                                Property Details
                                <ArrowUpRight size={14} />
                            </Link>

                            <div className="gap-2 rounded-xl border-primary/10 bg-primary/5 px-3 py-2 sm:px-4 flex shrink-0 items-center border">
                                <span className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                                    <Layers size={19} />
                                </span>

                                <div>
                                    <p className="text-lg font-bold text-heading leading-none">{String(tourCount).padStart(2, "0")}</p>

                                    <p className="mt-1 text-text/70 text-[10px]">Available Tours</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {!tourCount ? (
                    <section className="px-4 py-16 sm:py-24">
                        <div className="max-w-xl rounded-2xl border-primary/10 bg-white p-8 sm:p-12 relative isolate mx-auto overflow-hidden border text-center">
                            <CurveArtwork />

                            <div className="mb-6 h-20 w-20 bg-primary/10 text-primary mx-auto flex items-center justify-center rounded-full">
                                <Globe size={36} strokeWidth={1.4} />
                            </div>

                            <p className="font-bold tracking-widest text-primary text-[11px] uppercase">Virtual Experience</p>

                            <h1 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">No Virtual Tours Available</h1>

                            <p className="mt-3 text-sm leading-relaxed text-text/70">
                                Virtual tours are currently unavailable for {name}. Explore our property details to learn more about the community.
                            </p>

                            <DiamondLine className="my-6" />

                            <div className="gap-3 flex flex-wrap justify-center">
                                <button type="button" onClick={handleBack} className={outlineButton}>
                                    <ArrowLeft size={16} />
                                    Go Back
                                </button>

                                <Link
                                    href={propertyUrl}
                                    className="gap-2 rounded-lg bg-primary px-5 py-3 text-xs font-semibold text-white hover:bg-primary/90 inline-flex items-center justify-center transition">
                                    <Building2 size={16} />
                                    View Property
                                </Link>
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className="px-3 py-8 sm:px-6 lg:px-8 lg:py-12 mx-auto max-w-[1600px]">
                        <div className="mb-7 gap-4 flex flex-wrap items-end justify-between">
                            <div>
                                <div className="mb-2 gap-2 flex items-center">
                                    <span className="w-8 bg-secondary h-px" />

                                    <span className="font-bold text-primary text-[11px] tracking-[0.18em] uppercase">Interactive Experience</span>
                                </div>

                                <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">Discover Your Next Home</h2>

                                <p className="mt-2 max-w-xl text-sm leading-relaxed text-text/70">
                                    Explore the community, discover available spaces and experience
                                    {` ${name} `}at your own pace.
                                </p>
                            </div>

                            {property?.neighborhood && (
                                <div className="gap-2 rounded-lg border-primary/10 bg-white px-4 py-3 text-xs font-semibold text-heading inline-flex items-center border">
                                    <MapPin size={17} className="text-primary shrink-0" />

                                    {property.neighborhood}
                                </div>
                            )}
                        </div>

                        <div className="min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_350px] 2xl:grid-cols-[minmax(0,1fr)_370px] grid items-start">
                            <div className="min-w-0">
                                <div
                                    ref={viewerRef}
                                    className={`virtual-tour-viewer min-w-0 bg-heading flex flex-col ${
                                        isExpanded
                                            ? "inset-0 fixed z-[99999] h-[100dvh] w-screen"
                                            : isFullscreen
                                              ? "h-full w-full"
                                              : "rounded-2xl border-primary/10 shadow-sm overflow-hidden border"
                                    } `}>
                                    <div className="gap-3 border-background/10 px-3 py-3 sm:px-5 flex shrink-0 flex-wrap items-center justify-between border-b">
                                        <div className="min-w-0 gap-3 flex flex-1 items-center">
                                            <span className="h-10 w-10 rounded-lg bg-background/10 text-background flex shrink-0 items-center justify-center">
                                                <Compass size={21} />
                                            </span>

                                            <div className="min-w-0">
                                                <p className="font-semibold tracking-widest text-background/60 text-[10px] uppercase">Interactive Viewer</p>

                                                <h2 className="text-sm font-semibold text-background sm:text-base truncate">
                                                    {currentTour?.title || `Virtual Tour ${activeIndex + 1}`}
                                                </h2>
                                            </div>
                                        </div>

                                        <div className="gap-2 flex shrink-0 items-center">
                                            <button
                                                type="button"
                                                onClick={reloadTour}
                                                disabled={!currentTour?.url}
                                                title="Reload virtual tour"
                                                aria-label="Reload virtual tour"
                                                className={viewerButton}>
                                                <RotateCw size={17} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={toggleFullscreen}
                                                aria-label={expanded ? "Exit fullscreen" : "Enter fullscreen"}
                                                aria-pressed={expanded}
                                                title={expanded ? "Exit fullscreen" : "Fullscreen"}
                                                className="h-10 gap-2 rounded-lg bg-background px-3 text-xs font-semibold text-heading hover:bg-background/90 sm:text-sm inline-flex items-center justify-center transition">
                                                {expanded ? <Minimize size={18} /> : <Maximize size={18} />}

                                                <span className="sm:inline hidden">{expanded ? "Exit Fullscreen" : "Fullscreen"}</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div
                                        className={`min-h-0 bg-heading relative w-full overflow-hidden ${
                                            expanded ? "flex-1" : "sm:h-[65vh] lg:h-[72vh] h-[55svh] min-h-[340px]"
                                        } `}>
                                        {isLoading && currentTour?.url && (
                                            <div className="inset-0 bg-heading absolute z-20 flex items-center justify-center">
                                                <div className="px-5 text-center">
                                                    <div className="h-16 w-16 border-background/20 mx-auto flex items-center justify-center rounded-full border">
                                                        <LoaderCircle size={30} className="animate-spin text-accent" />
                                                    </div>

                                                    <p className="mt-5 text-base font-semibold text-background">Loading Virtual Tour</p>

                                                    <p className="mt-2 text-xs text-background/60">Preparing your interactive experience</p>
                                                </div>
                                            </div>
                                        )}

                                        {currentTour?.url ? (
                                            <iframe
                                                key={`${activeIndex}-${reloadKey}`}
                                                ref={iframeRef}
                                                src={currentTour.url}
                                                title={currentTour.title || `Virtual Tour ${activeIndex + 1}`}
                                                className="inset-0 absolute block h-full w-full border-0"
                                                allowFullScreen
                                                allow="fullscreen *; xr-spatial-tracking; accelerometer; gyroscope"
                                                loading="eager"
                                                onLoad={() => setIsLoading(false)}
                                            />
                                        ) : (
                                            <div className="inset-0 gap-3 px-5 absolute flex flex-col items-center justify-center text-center">
                                                <Globe size={40} className="text-background/50" />

                                                <p className="text-sm text-background/70">No URL provided for this tour.</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="gap-3 border-background/10 px-3 py-3 sm:px-5 flex shrink-0 items-center justify-between border-t">
                                        <button
                                            type="button"
                                            onClick={() => changeTour(activeIndex - 1)}
                                            disabled={activeIndex === 0}
                                            aria-label="Previous tour"
                                            className={viewerButton}>
                                            <ChevronLeft size={19} />

                                            <span className="sm:inline hidden">Previous</span>
                                        </button>

                                        <div className="min-w-0 px-2 max-w-[240px] flex-1 text-center">
                                            <p className="text-xs font-semibold text-background">
                                                {String(activeIndex + 1).padStart(2, "0")}

                                                <span className="mx-1.5 text-background/40">/</span>

                                                {String(tourCount).padStart(2, "0")}
                                            </p>

                                            <div className="mt-2 h-1 bg-background/15 overflow-hidden rounded-full">
                                                <div
                                                    className="bg-accent h-full rounded-full transition-all duration-500"
                                                    style={{
                                                        width: `${((activeIndex + 1) / tourCount) * 100}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => changeTour(activeIndex + 1)}
                                            disabled={activeIndex === tourCount - 1}
                                            aria-label="Next tour"
                                            className={viewerButton}>
                                            <span className="sm:inline hidden">Next</span>

                                            <ChevronRight size={19} />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-5 gap-4 rounded-xl border-primary/10 bg-white p-4 sm:flex-row sm:items-center sm:p-5 relative isolate flex flex-col justify-between overflow-hidden border">
                                    <CurveArtwork />

                                    <div className="gap-3 flex items-start">
                                        <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                                            <Globe size={24} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="font-bold tracking-widest text-primary text-[10px] uppercase">Currently Exploring</p>

                                            <h3 className="mt-1 text-lg font-bold text-heading">{currentTour?.title || `Virtual Tour ${activeIndex + 1}`}</h3>

                                            {currentTour?.description && <p className="mt-1 text-sm leading-relaxed text-text/70">{currentTour.description}</p>}
                                        </div>
                                    </div>

                                    <button type="button" onClick={toggleFullscreen} className={` ${outlineButton} shrink-0`}>
                                        <Maximize size={16} />
                                        Expand Tour
                                    </button>
                                </div>

                                <div className="mt-5 gap-3 sm:grid-cols-3 grid">
                                    {[
                                        {
                                            icon: Compass,
                                            title: "Interactive Tour",
                                            description: "Explore at your own pace.",
                                        },
                                        {
                                            icon: Monitor,
                                            title: "Fullscreen View",
                                            description: "Enjoy a larger viewing area.",
                                        },
                                        {
                                            icon: Layers,
                                            title: "Multiple Spaces",
                                            description: `${tourCount} virtual ${tourCount === 1 ? "tour" : "tours"} available.`,
                                        },
                                    ].map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <div key={item.title} className="gap-3 rounded-xl border-primary/10 bg-white p-4 flex items-center border">
                                                <span className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                                                    <Icon size={20} />
                                                </span>

                                                <div>
                                                    <h3 className="text-xs font-bold text-heading">{item.title}</h3>

                                                    <p className="mt-1 leading-relaxed text-text/70 text-[11px]">{item.description}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <aside className="min-w-0 space-y-5">
                                <div className="rounded-2xl border-primary/10 bg-white overflow-hidden border">
                                    <div className="border-primary/10 px-5 py-5 relative isolate overflow-hidden border-b">
                                        <CurveArtwork />

                                        <div className="gap-2 text-primary flex items-center">
                                            <Layers size={18} />

                                            <span className="font-bold tracking-widest text-[10px] uppercase">Discover More</span>
                                        </div>

                                        <div className="mt-2 gap-3 flex items-center justify-between">
                                            <h2 className="text-xl font-bold text-heading">Available Tours</h2>

                                            <span className="h-8 min-w-8 rounded-lg bg-primary/10 px-2 text-sm font-bold text-primary flex items-center justify-center">
                                                {String(tourCount).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <p className="mt-1 text-xs leading-relaxed text-text/70">Choose a space to begin exploring.</p>
                                    </div>

                                    <div className="space-y-3 p-3 sm:p-4 max-h-[440px] overflow-y-auto [scrollbar-color:rgb(var(--color-primary)/0.3)_transparent] [scrollbar-width:thin]">
                                        {virtualTours.map((tour, index) => {
                                            const isActive = index === activeIndex;

                                            return (
                                                <button
                                                    type="button"
                                                    key={index}
                                                    onClick={() => changeTour(index)}
                                                    aria-pressed={isActive}
                                                    className={`group gap-3 rounded-xl p-3 relative flex w-full items-start overflow-hidden border text-left transition-all duration-300 ${
                                                        isActive
                                                            ? "border-primary/30 bg-primary/5"
                                                            : "border-primary/10 bg-background/60 hover:border-primary/30 hover:bg-primary/5"
                                                    } `}>
                                                    {isActive && <span className="bottom-0 left-0 top-0 bg-primary absolute w-[3px]" />}

                                                    <span
                                                        className={`h-11 w-11 rounded-lg text-sm font-bold flex shrink-0 items-center justify-center transition-colors ${
                                                            isActive ? "bg-primary text-white" : "bg-primary/10 text-primary"
                                                        } `}>
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>

                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="text-sm font-bold leading-snug text-heading">{tour.title || `Virtual Tour ${index + 1}`}</h3>

                                                        {tour.description && <p className="mt-1 text-xs leading-relaxed text-text/70 line-clamp-2">{tour.description}</p>}

                                                        <span
                                                            className={`mt-2 gap-1 font-semibold inline-flex items-center text-[10px] ${
                                                                isActive ? "text-primary" : "text-text/60"
                                                            } `}>
                                                            {isActive ? (
                                                                <>
                                                                    <Check size={12} />
                                                                    Currently Viewing
                                                                </>
                                                            ) : (
                                                                <>
                                                                    Explore Tour
                                                                    <ArrowRight size={12} />
                                                                </>
                                                            )}
                                                        </span>
                                                    </div>

                                                    <ArrowUpRight
                                                        size={16}
                                                        className="text-primary/60 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0 transition-transform"
                                                    />
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="rounded-2xl border-primary/10 bg-white p-5 relative isolate overflow-hidden border">
                                    <CurveArtwork />

                                    <div className="gap-3 flex items-start">
                                        <span className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                                            <Building2 size={23} />
                                        </span>

                                        <div className="min-w-0">
                                            <span className="font-bold tracking-widest text-primary text-[10px] uppercase">Property Information</span>

                                            <h3 className="mt-1 text-xl font-bold leading-tight text-heading">{name}</h3>
                                        </div>
                                    </div>

                                    {property?.neighborhood && (
                                        <p className="mt-4 gap-2 text-xs text-text/70 flex items-start">
                                            <MapPin size={15} className="text-primary shrink-0" />

                                            {property.neighborhood}
                                        </p>
                                    )}

                                    <DiamondLine className="my-5" />

                                    <div className="space-y-4">
                                        {property?.starting_rent && (
                                            <div className="rounded-xl border-primary/10 bg-primary/5 p-4 border">
                                                <p className="text-xs text-text/70">Starting Rent</p>

                                                <p className="mt-1 text-2xl font-bold text-primary">${Number(property.starting_rent).toLocaleString("en-US")}</p>
                                            </div>
                                        )}

                                        {property?.status && (
                                            <div className="gap-2 flex items-center justify-between">
                                                <span className="text-xs font-medium text-text/70">Property Status</span>

                                                <span className="bg-primary/10 px-3 py-1.5 font-semibold text-primary rounded-full text-[11px]">{property.status}</span>
                                            </div>
                                        )}

                                        {property?.leasing_contact && (
                                            <div className="gap-3 rounded-xl border-primary/10 bg-background/70 p-3 flex items-center border">
                                                <span className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                                                    <Phone size={18} />
                                                </span>

                                                <div className="min-w-0">
                                                    <p className="text-text/60 text-[10px]">Leasing Contact</p>

                                                    <p className="text-sm font-semibold text-heading break-words">{property.leasing_contact}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <Link
                                        href={propertyUrl}
                                        className="group mt-5 gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary/90 flex w-full items-center justify-center transition">
                                        <CalendarDays size={17} />
                                        View Full Property
                                        <ArrowUpRight size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                </div>

                                <div className="rounded-xl border-primary/10 bg-primary/5 p-4 relative isolate overflow-hidden border">
                                    <CurveArtwork />

                                    <div className="gap-3 flex items-start">
                                        <span className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                                            <Maximize size={21} />
                                        </span>

                                        <div>
                                            <h3 className="text-sm font-bold text-heading">Enjoy a Bigger View</h3>

                                            <p className="mt-1 text-xs leading-relaxed text-text/70">Expand the virtual tour to fullscreen for a more immersive experience.</p>

                                            <button
                                                type="button"
                                                onClick={toggleFullscreen}
                                                className="mt-3 gap-1.5 text-xs font-bold text-primary inline-flex items-center hover:underline">
                                                Enter Fullscreen
                                                <ArrowUpRight size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </section>
                )}

                <section className="border-primary/10 bg-white border-t">
                    <div className="gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8 mx-auto flex max-w-[1600px] flex-col items-start justify-between">
                        <div>
                            <h3 className="text-base font-bold text-heading">Continue Exploring</h3>

                            <p className="mt-1 text-xs text-text/70">Discover more about our residential communities.</p>
                        </div>

                        <div className="gap-3 sm:w-auto flex w-full flex-wrap items-center">
                            <button type="button" onClick={handleBack} className={outlineButton}>
                                <ArrowLeft size={16} />
                                Previous Page
                            </button>

                            <Link
                                href={route("properties.index")}
                                className="gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary/90 inline-flex items-center justify-center transition">
                                All Properties
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </section>
            </div>

            <style>{`
                .virtual-tour-viewer:fullscreen {
                    display: flex !important;
                    flex-direction: column !important;
                    width: 100% !important;
                    height: 100% !important;
                    max-width: none !important;
                    max-height: none !important;
                    border: none !important;
                    border-radius: 0 !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    overflow: hidden !important;
                }

                .virtual-tour-viewer:-webkit-full-screen {
                    display: flex !important;
                    flex-direction: column !important;
                    width: 100% !important;
                    height: 100% !important;
                    max-width: none !important;
                    max-height: none !important;
                    border: none !important;
                    border-radius: 0 !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    overflow: hidden !important;
                }
            `}</style>
        </PublicLayout>
    );
}
