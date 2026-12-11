import { useState, useEffect, useCallback } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Images, Maximize2, Camera } from "lucide-react";
import { createPortal } from "react-dom";

/* =========================================
   AUTOMATIC IMAGE IMPORT
========================================= */

const modules = import.meta.glob("/public/images/Hero/web/*.{webp,png,jpg,jpeg,gif,avif}", {
    eager: true,
    query: "?url",
    import: "default",
});

const images = Object.keys(modules)
    .sort((a, b) =>
        a.localeCompare(b, undefined, {
            numeric: true,
            sensitivity: "base",
        }),
    )
    .map((path) => {
        const fileName = path.split("/").pop();

        const name = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");

        return {
            name,
            src: `${import.meta.env.BASE_URL}images/Hero/web/${encodeURIComponent(fileName)}`,
        };
    });

function DiamondLine({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 220 16" fill="none" stroke="currentColor" className={`h-4 text-primary/40 w-[220px] ${className}`}>
            <path d="M0 8H104M116 8H220" />

            <path d="M110 2L116 8L110 14L104 8Z" />
        </svg>
    );
}

function GalleryCard({ image, index, onClick }) {
    const featured = index % 6 === 0;

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={`Open ${image.name}`}
            className={`group min-w-0 border-primary/10 bg-white hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 focus-visible:ring-primary sm:rounded-[18px] relative isolate flex w-full cursor-pointer flex-col overflow-hidden rounded-[20px] border text-left transition-all duration-500 focus-visible:ring-2 focus-visible:outline-none ${
                featured ? "sm:col-span-2 lg:row-span-2" : ""
            } `}>
            <div
                className={`bg-white sm:rounded-[22px] relative isolate w-full flex-1 overflow-hidden rounded-[15px] ${
                    featured ? `sm:aspect-[16/10] lg:min-h-[390px] lg:aspect-auto aspect-[5/4]` : "aspect-[5/4]"
                } `}>
                <img
                    src={image.src}
                    alt={image.name}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                    className="p-2 sm:rounded-[28px] inset-0 ease-out absolute h-full w-full rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />

                <span className="left-2 top-2 h-8 w-8 border-background/70 bg-background/90 font-semibold text-heading backdrop-blur-sm sm:left-3 sm:top-3 sm:h-10 sm:w-10 sm:text-xs absolute flex items-center justify-center rounded-full border text-[10px]">
                    {String(index + 1).padStart(2, "0")}
                </span>

                <span className="right-2 top-2 h-8 w-8 bg-background/90 text-primary backdrop-blur-sm group-hover:bg-primary group-hover:text-background sm:right-3 sm:top-3 sm:h-10 sm:w-10 absolute flex items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-12">
                    <Maximize2 size={16} strokeWidth={1.6} />
                </span>
                {featured && (
                    <span className="bottom-3 left-3 gap-2 bg-background/90 px-3 py-2 font-semibold tracking-wider text-primary backdrop-blur-sm sm:inline-flex absolute hidden items-center rounded-full text-[10px] uppercase">
                        <span className="h-1.5 w-1.5 bg-accent rotate-45" />
                        Featured Photograph
                    </span>
                )}
            </div>

            <div className="gap-2 px-2 py-3 sm:gap-4 sm:px-4 sm:py-4 relative isolate flex shrink-0 items-center justify-between overflow-hidden">
                <div className="min-w-0 relative z-10">
                    <p className="mb-1 font-semibold text-primary sm:text-[10px] text-[9px] tracking-[0.12em] uppercase">Property Gallery</p>

                    <h3 className={`font-serif text-heading truncate capitalize ${featured ? "text-base sm:text-xl" : "text-sm sm:text-base"} `}>{image.name}</h3>
                </div>

                <span className="h-8 w-8 border-primary/20 bg-background text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-background sm:h-11 sm:w-11 relative z-10 flex shrink-0 items-center justify-center rounded-full border transition-all duration-300">
                    <ArrowUpRight size={17} strokeWidth={1.6} className="transition-transform duration-300 group-hover:rotate-12" />
                </span>
            </div>
        </button>
    );
}

/* =========================================
   MAIN GALLERY COMPONENT
========================================= */

export default function Body() {
    const [activeIndex, setActiveIndex] = useState(null);

    const isOpen = activeIndex !== null;

    const active = activeIndex !== null ? images[activeIndex] : null;

    const close = useCallback(() => {
        setActiveIndex(null);
    }, []);

    const prev = useCallback(() => {
        setActiveIndex((index) => (index === null || images.length === 0 ? null : (index - 1 + images.length) % images.length));
    }, []);

    const next = useCallback(() => {
        setActiveIndex((index) => (index === null || images.length === 0 ? null : (index + 1) % images.length));
    }, []);
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                close();
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                prev();
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();
                next();
            }
        };

        document.body.style.overflow = "hidden";

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;

            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, close, prev, next]);

    return (
        <>
            <section className="bg-background py-14 sm:py-20 lg:py-24 relative isolate overflow-hidden">
                <div className="max-w-7xl px-4 sm:px-6 lg:px-8 relative mx-auto w-full">
                    <div className="mb-10 gap-7 lg:mb-14 lg:grid-cols-[1fr_auto] grid items-end">
                        <div className="max-w-2xl">
                            <div className="mb-4 gap-3 flex items-center">
                                <span className="w-8 bg-primary h-px" />

                                <Camera size={15} className="text-primary" strokeWidth={1.5} />

                                <span className="font-semibold text-primary text-[11px] tracking-[0.18em] uppercase">A Closer Look</span>
                            </div>

                            <h2 className="font-serif text-4xl text-heading sm:text-5xl lg:text-[64px] leading-[1.08]">
                                Explore Our
                                <span className="mt-1 text-primary block italic">Photo Gallery</span>
                            </h2>

                            <DiamondLine className="my-5" />

                            <p className="max-w-xl text-sm leading-7 text-text/80 sm:text-base">
                                Discover inviting spaces, thoughtfully designed interiors, and the surroundings that make our apartment community feel like home.
                            </p>
                        </div>

                        <div className="border-primary/15 bg-white p-5 shadow-sm sm:w-fit sm:min-w-[230px] sm:p-6 relative isolate w-full overflow-hidden rounded-[24px] border">
                            <div className="gap-4 relative z-10 flex items-center">
                                <span className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex shrink-0 items-center justify-center">
                                    <Images size={26} strokeWidth={1.4} />
                                </span>

                                <div>
                                    <p className="font-serif text-4xl text-heading leading-none">{String(images.length).padStart(2, "0")}</p>

                                    <p className="mt-2 font-semibold tracking-wider text-text/80 text-[11px] uppercase">Gallery Photos</p>
                                </div>
                            </div>

                            <div className="mt-5 gap-2 border-primary/10 pt-3 relative z-10 flex items-center border-t">
                                <span className="h-1.5 w-1.5 bg-accent rotate-45" />

                                <span className="tracking-wider text-text/70 text-[10px] uppercase">Explore Our Community</span>
                            </div>
                        </div>
                    </div>

                    <div className="mb-6 gap-3 rounded-2xl border-primary/10 bg-white px-3 py-3 sm:mb-8 sm:px-5 sm:py-4 flex items-center justify-between border">
                        <div className="gap-3 flex items-center">
                            <span className="h-9 w-9 rounded-xl bg-primary text-background flex shrink-0 items-center justify-center">
                                <Images size={17} strokeWidth={1.6} />
                            </span>

                            <div>
                                <p className="font-semibold text-heading sm:text-xs text-[10px] tracking-[0.12em] uppercase">All Photographs</p>

                                <p className="mt-0.5 text-text/70 sm:block hidden text-[11px]">{images.length} images to explore</p>
                            </div>
                        </div>

                        <span className="gap-2 font-medium text-primary sm:text-xs flex shrink-0 items-center text-[10px]">
                            <Maximize2 size={14} />

                            <span className="sm:inline hidden">Click any image to explore</span>

                            <span className="sm:hidden">Tap to view</span>
                        </span>
                    </div>

                    {images.length === 0 ? (
                        <div className="border-primary/25 bg-white p-8 relative isolate flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[30px] border border-dashed text-center">
                            <div className="mb-5 h-20 w-20 border-primary/10 bg-background text-primary flex items-center justify-center rounded-[26px] border">
                                <Images size={34} strokeWidth={1.3} />
                            </div>

                            <h3 className="font-serif text-3xl text-heading">Gallery Coming Soon</h3>

                            <DiamondLine className="my-4" />

                            <p className="text-sm text-text/70">No images are available at the moment.</p>
                        </div>
                    ) : (
                        <div className="gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:grid-flow-dense lg:gap-5 grid grid-cols-2">
                            {images.map((image, index) => (
                                <GalleryCard key={image.src} image={image} index={index} onClick={() => setActiveIndex(index)} />
                            ))}
                        </div>
                    )}

                    <div className="mt-12 gap-4 sm:mt-16 flex items-center">
                        <span className="bg-primary/15 h-px flex-1" />

                        <div className="gap-3 border-primary/15 bg-white px-4 py-3 text-primary flex items-center rounded-full border">
                            <span className="h-1.5 w-1.5 bg-accent rotate-45" />

                            <Camera size={18} strokeWidth={1.5} />

                            <span className="h-1.5 w-1.5 bg-accent rotate-45" />
                        </div>

                        <span className="bg-primary/15 h-px flex-1" />
                    </div>
                </div>
            </section>

            {isOpen &&
                active &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={active.name}
                        onClick={(event) => {
                            event.stopPropagation();

                            if (event.target === event.currentTarget) {
                                close();
                            }
                        }}
                        className="inset-0 bg-heading/65 p-2 backdrop-blur-lg sm:p-5 lg:p-8 fixed z-[99999] flex h-dvh items-center justify-center overflow-hidden">
                        <div
                            onClick={(event) => event.stopPropagation()}
                            className="border-primary/20 bg-background shadow-2xl sm:rounded-[30px] relative isolate flex h-full w-full max-w-[1500px] flex-col overflow-hidden rounded-[20px] border">
                            <div className="gap-3 border-primary/10 px-3 py-3 sm:px-6 sm:py-4 relative isolate flex shrink-0 items-center justify-between overflow-hidden border-b">
                                <div className="min-w-0 gap-3 relative z-10 flex items-center">
                                    <span className="h-12 w-12 rounded-2xl bg-primary/10 text-primary sm:flex hidden shrink-0 items-center justify-center">
                                        <Images size={23} strokeWidth={1.5} />
                                    </span>

                                    <div className="min-w-0">
                                        <p className="font-semibold text-primary sm:text-[10px] text-[9px] tracking-[0.15em] uppercase">Photo Gallery</p>

                                        <h3 className="mt-1 font-serif text-lg text-heading sm:text-2xl truncate capitalize">{active.name}</h3>
                                    </div>
                                </div>

                                <div className="gap-2 sm:gap-4 relative z-10 flex shrink-0 items-center">
                                    <span className="border-primary/15 bg-background px-3 py-2 font-semibold text-primary sm:px-5 sm:text-xs rounded-full border text-[11px]">
                                        {String(activeIndex + 1).padStart(2, "0")}

                                        <span className="mx-1.5 text-text/40">/</span>

                                        {String(images.length).padStart(2, "0")}
                                    </span>
                                    <button
                                        type="button"
                                        autoFocus
                                        onClick={close}
                                        aria-label="Close gallery"
                                        className="group h-9 w-9 bg-primary text-background hover:bg-heading sm:h-11 sm:w-11 flex cursor-pointer items-center justify-center rounded-full transition-all duration-300">
                                        <X size={20} strokeWidth={1.7} className="transition-transform duration-300 group-hover:rotate-90" />
                                    </button>
                                </div>
                            </div>

                            <div className="min-h-0 bg-white px-10 py-4 sm:px-20 sm:py-5 lg:px-24 relative isolate flex flex-1 items-center justify-center">
                                {images.length > 1 && (
                                    <button
                                        type="button"
                                        aria-label="Previous image"
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            prev();
                                        }}
                                        className="group left-1.5 h-8 w-8 border-primary/20 bg-background text-primary shadow-md hover:bg-primary hover:text-background sm:left-4 sm:h-12 sm:w-12 lg:left-7 absolute top-1/2 z-20 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border transition-all duration-300">
                                        <ChevronLeft size={22} strokeWidth={1.6} className="group-hover:-translate-x-0.5 transition-transform" />
                                    </button>
                                )}

                                {/* Active Image */}

                                <div className="min-h-0 min-w-0 max-w-6xl flex h-full w-full items-center justify-center">
                                    <img
                                        key={active.src}
                                        src={active.src}
                                        alt={active.name}
                                        className="rounded-lg border-primary/10 shadow-lg sm:rounded-2xl block max-h-full max-w-full border object-contain"
                                    />
                                </div>

                                {/* Next Button */}

                                {images.length > 1 && (
                                    <button
                                        type="button"
                                        aria-label="Next image"
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            next();
                                        }}
                                        className="group right-1.5 h-8 w-8 border-primary/20 bg-background text-primary shadow-md hover:bg-primary hover:text-background sm:right-4 sm:h-12 sm:w-12 lg:right-7 absolute top-1/2 z-20 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border transition-all duration-300">
                                        <ChevronRight size={22} strokeWidth={1.6} className="group-hover:translate-x-0.5 transition-transform" />
                                    </button>
                                )}
                            </div>

                            {/* =====================================
                                IMAGE PROGRESS
                            ===================================== */}

                            <div className="bg-primary/10 h-[3px] w-full shrink-0">
                                <div
                                    className="bg-primary h-full rounded-full transition-all duration-500"
                                    style={{
                                        width: `${((activeIndex + 1) / images.length) * 100}%`,
                                    }}
                                />
                            </div>

                            {/* =====================================
                                THUMBNAIL NAVIGATION
                            ===================================== */}

                            <div className="bg-background px-3 py-3 sm:px-6 sm:py-4 shrink-0">
                                <div className="mb-3 gap-3 flex items-center justify-between">
                                    <div className="gap-2 flex items-center">
                                        <span className="h-1.5 w-1.5 bg-accent rotate-45" />

                                        <p className="font-semibold tracking-wider text-heading text-[10px] uppercase">Browse Photographs</p>
                                    </div>

                                    <span className="text-text/70 sm:block hidden text-[10px]">Use arrow keys to navigate · Press ESC to close</span>
                                </div>

                                <div className="max-w-6xl pb-2 mx-auto overflow-x-auto">
                                    <div className="gap-2 sm:gap-3 flex w-max min-w-full justify-center">
                                        {images.map((image, index) => (
                                            <button
                                                key={image.src}
                                                type="button"
                                                aria-label={`View ${image.name}`}
                                                aria-current={activeIndex === index ? "true" : undefined}
                                                onClick={() => setActiveIndex(index)}
                                                className={`group rounded-xl p-0.5 sm:h-[70px] sm:w-[100px] relative h-[54px] w-[72px] shrink-0 cursor-pointer overflow-hidden border-2 transition-all duration-300 ${
                                                    activeIndex === index ? `border-primary bg-primary/10 opacity-100` : `border-transparent opacity-60 hover:opacity-100`
                                                } `}>
                                                <img src={image.src} alt={image.name} loading="lazy" className="rounded-lg h-full w-full object-cover" />

                                                {activeIndex === index && (
                                                    <span className="bottom-1 right-1 bg-primary px-2 py-0.5 font-semibold text-background absolute rounded-full text-[9px]">
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
        </>
    );
}
