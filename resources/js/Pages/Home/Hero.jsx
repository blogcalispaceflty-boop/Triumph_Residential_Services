import { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";

import { MapPin, Mail, ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";

import APP_CONFIG from "@/Pages/Config";
import ResponsiveHeroImage from "@/Components/ResponsiveHeroImage";
import heroImages from "@/Components/hero-image-sources.json";

const SLIDE_DURATION = 6500;


const properties = [
    {
        image: heroImages.featured,
        location: "Residential Community",
        name: "Gateway City Lights",
        description: "Experience a welcoming place to call home, where comfortable living spaces and everyday convenience come together.",
        href: "/properties",
    },
    {
        image: `/images/hero/properties/GARLAND CITY LIGHTS.webp`,
        location: "Residential Community",
        name: "Garland City Lights",
        description: "Discover welcoming apartment homes designed for comfortable everyday living, with inviting spaces and a pleasant residential atmosphere.",
        href: "/properties",
    },
    {
        image: `/images/hero/properties/GRANDVIEW CITY LIGHTS.webp`,
        location: "Apartment Community",
        name: "Grandview City Lights",
        description: "Explore inviting apartment residences that bring together comfortable living, practical spaces, and a welcoming community atmosphere.",
        href: "/properties",
    },
    {
        image: `/images/hero/properties/HAPPY VALLEY CITY LIGHTS.webp`,
        location: "Apartment Community",
        name: "Happy Valley City Lights",
        description: "Find your next home in a welcoming residential community that offers a comfortable setting for your everyday lifestyle.",
        href: "/properties",
    },
    {
        image: `/images/hero/properties/RAINTREE.webp`,
        location: "Residential Community",
        name: "Raintree",
        description: "Enjoy inviting residential spaces and a welcoming community environment designed to make everyday living feel comfortable and convenient.",
        href: "/properties",
    },
];

function DiamondLine({ className = "" }) {
    return (
        <div aria-hidden="true" className={`pointer-events-none flex w-full items-center ${className}`}>
            <span className="h-px flex-1 bg-secondary/75" />
            <span className="size-2 shrink-0 rotate-45 border-[1.5px] border-secondary bg-white" />
            <span className="h-px flex-1 bg-secondary/75" />
        </div>
    );
}

function HeroBottomWave() {
    return (
        <div aria-hidden="true" className="inset-x-0 sm:h-[60px] lg:h-[85px] xl:h-[100px] pointer-events-none absolute bottom-[-1px] z-20 h-[36px] w-full">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-full w-full" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="
                        M0 0
                        C90 70 180 79 320 73
                        C470 66 570 54 720 70
                        L720 120
                        L0 120Z
                    "
                    fill="currentColor"
                    className="text-primary"
                />

                <path
                    d="
                        M720 83
                        C890 76 1020 72 1140 47
                        C1250 24 1340 -2 1440 18
                        L1440 120
                        L720 120Z
                    "
                    fill="currentColor"
                    className="text-secondary"
                />

                <path
                    d="
                        M0 93
                        C120 52 220 55 360 68
                        C520 82 670 59 820 72
                        C980 85 1100 45 1220 29
                        C1310 17 1380 12 1440 34
                    "
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-accent"
                />

                <path
                    d="
                        M0 108
                        C100 56 220 63 360 76
                        C520 91 650 66 810 80
                        C960 94 1080 61 1190 51
                        C1300 40 1380 47 1440 76
                        L1440 120
                        L0 120Z
                    "
                    fill="currentColor"
                    className="text-background"
                />
            </svg>
        </div>
    );
}

function SquareBlurCard({ property }) {
    return (
        <div className="relative isolate z-10 w-full max-w-none overflow-hidden rounded-[18px] border-[1.5px] border-primary bg-white py-3 pr-3.5 pl-4 shadow-[0_14px_35px_-10px_rgba(19,35,48,0.26)] sm:rounded-[20px] sm:py-4 sm:pr-5 sm:pl-6 lg:max-w-[450px] lg:py-5 xl:max-w-[465px]">
            <span aria-hidden="true" className="inset-y-0 left-0 absolute w-[5px] bg-secondary" />

            <div key={property.image} className="relative">
                <div className="inline-flex w-fit items-center gap-1.5 rounded-md bg-primary/[0.08] px-2 py-0.5 text-[9.5px] font-medium tracking-[0.12em] text-heading uppercase sm:px-2.5 sm:py-1 sm:text-[10.5px]">
                    <MapPin size={12} strokeWidth={1.7} className="shrink-0 text-heading" />
                    {property.location}
                </div>

                <h1 className="mt-1.5 text-balance font-serif text-[20px] leading-[1.12] font-bold tracking-[-0.02em] text-heading sm:mt-2.5 sm:text-[26px] lg:text-[clamp(24px,2.8vw,34px)]">
                    Affordable Apartments in Los Angeles
                </h1>
                <p className="mt-1 font-serif text-[13.5px] leading-snug font-bold text-secondary sm:mt-1.5 sm:text-[16px] lg:text-[17px]">{property.name}</p>

                <DiamondLine className="mt-2 sm:mt-2.5" />

                <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-[1.45] text-text sm:mt-2.5 sm:line-clamp-none sm:text-[13px] sm:leading-[1.55]">{property.description}</p>

                <div className="mt-2.5 grid grid-cols-2 items-center gap-2 sm:mt-3.5 sm:gap-3">
                    <Link
                        href={property.href}
                        className="group inline-flex min-h-[36px] min-w-0 items-center justify-center gap-1.5 rounded-full bg-primary px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white transition-all duration-300 hover:bg-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-[12.5px]">
                        <span>Explore Properties</span>
                        <ArrowUpRight size={14} strokeWidth={2} className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    <Link
                        href={APP_CONFIG.CONTACT_URL}
                        className="inline-flex min-h-[36px] min-w-0 items-center justify-center gap-1.5 rounded-full bg-secondary px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white transition-all duration-300 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary active:scale-[0.98] sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-[12.5px]">
                        <Mail size={14} strokeWidth={1.7} className="shrink-0" />
                        <span>Contact Us</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}

function SliderControls({ active, paused, waiting, onPrevious, onNext, onSelect, onTogglePause }) {
    const buttonClass =
        "grid size-9 sm:size-11 shrink-0 place-items-center rounded-full border border-background/30 bg-primary text-background transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

    return (
        <div className="gap-2 sm:gap-3 lg:w-auto lg:justify-end flex w-full flex-nowrap items-center justify-between">
            <div className="min-w-0 gap-1.5 sm:gap-3 border-background/30 bg-primary/95 px-2.5 sm:px-4 py-1.5 sm:py-2 shadow-lg flex items-center rounded-full border backdrop-blur-[1px]">
                <span className="font-semibold text-background text-[12px] whitespace-nowrap tabular-nums">
                    {String(active + 1).padStart(2, "0")}
                    <span className="text-background/60"> / {String(properties.length).padStart(2, "0")}</span>
                </span>
                <span className="h-4 bg-background/25 w-px" />
                <div className="gap-1.5 flex items-center">
                    {properties.map((property, index) => (
                        <button
                            key={property.image}
                            type="button"
                            onClick={() => onSelect(index)}
                            aria-label={`Show ${property.name}`}
                            aria-current={active === index ? "true" : undefined}
                            className="h-6 focus-visible:outline-background flex items-center justify-center rounded-full focus-visible:outline-2">
                            <span
                                className={`h-2 relative block overflow-hidden rounded-full transition-all duration-300 ${active === index ? "w-8 bg-secondary/50" : "w-2 bg-background/40"}`}>
                                {active === index && (
                                    <span
                                        className="absolute inset-0 origin-left rounded-full bg-secondary"
                                        onAnimationEnd={onNext}
                                        style={{
                                            animation: "carouselProgress " + SLIDE_DURATION + "ms linear both",
                                            animationPlayState: paused || waiting ? 'paused' : 'running',
                                        }}
                                    />
                                )}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="gap-1.5 flex shrink-0 items-center">
                <button type="button" onClick={onTogglePause} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className={buttonClass}>
                    {paused ? <Play size={14} /> : <Pause size={14} />}
                </button>
                <button type="button" onClick={onPrevious} aria-label="Previous property" className={buttonClass}>
                    <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={onNext} aria-label="Next property" className={buttonClass}>
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
}

export default function Hero() {
    const [active, setActive] = useState(0);
    const [requested, setRequested] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");

        const updatePreference = () => {
            setPaused(media.matches);
        };

        updatePreference();

        media.addEventListener("change", updatePreference);

        return () => {
            media.removeEventListener("change", updatePreference);
        };
    }, []);

    const goToSlide = (index) => {
        setRequested((index + properties.length) % properties.length);
    };

    const property = properties[active];

    return (
        <section aria-label="Featured residential properties" aria-roledescription="carousel" className="bg-background relative isolate w-full overflow-hidden">
            <div className="inset-0 absolute -z-20">
                {properties.map((item, index) => {
                    if (index !== active && index !== requested) return null;

                    return (
                        <ResponsiveHeroImage
                            key={item.image}
                            src={item.image}
                            alt={index === active ? item.name : ""}
                            aria-hidden={index !== active}
                            priority={index === 0}
                            draggable={false}
                            onLoad={() => {
                                if (index === requested) setActive(index);
                            }}
                            onError={() => {
                                if (index === requested) setRequested(active);
                            }}
                            className={`inset-0 absolute h-full w-full object-cover object-[center_25%] lg:object-center ${index === active ? "opacity-100" : "opacity-0"}`}
                        />
                    );
                })}
                <div aria-hidden="true" className="inset-0 pointer-events-none absolute bg-gradient-to-t from-heading/60 via-heading/15 to-transparent lg:from-heading/30 lg:via-transparent" />
            </div>

            <div className="relative mx-auto flex min-h-[calc(100svh-64px)] w-full flex-col items-stretch justify-end gap-3 px-3 pt-36 pb-[48px] sm:min-h-[calc(100svh-68px)] sm:gap-4 sm:px-5 sm:pt-44 sm:pb-[75px] lg:min-h-[min(780px,calc(100svh-72px))] lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:px-6 lg:pt-24 lg:pb-[100px] xl:pb-[115px]">
                <SquareBlurCard property={property} />

                <div className="relative z-10 w-full max-w-none lg:w-auto lg:shrink-0">
                    <SliderControls
                        active={active}
                        waiting={requested !== active}
                        paused={paused}
                        onPrevious={() => goToSlide(requested - 1)}
                        onNext={() => goToSlide(requested + 1)}
                        onSelect={goToSlide}
                        onTogglePause={() => setPaused((previous) => !previous)}
                    />
                </div>
            </div>

            <HeroBottomWave />

            <style>{`
                @keyframes carouselProgress {
                    from { transform: scaleX(0.12); }
                    to { transform: scaleX(1); }
                }
            `}</style>
        </section>
    );
}
