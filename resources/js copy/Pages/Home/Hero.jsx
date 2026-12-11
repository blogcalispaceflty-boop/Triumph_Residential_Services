import { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";

import { MapPin, Building2, Mail, ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";

import APP_CONFIG from "@/Pages/Config";

const SLIDE_DURATION = 3000;

const origin = APP_CONFIG.ORIGIN || "";

const properties = [
    {
        image: `${origin}/images/Hero/properties/GARLAND CITY LIGHTS.webp`,
        location: "Residential Community",
        name: "Garland City Lights",
        description: "Discover welcoming apartment homes designed for comfortable everyday living, with inviting spaces and a pleasant residential atmosphere.",
        href: "/properties",
    },
    {
        image: `${origin}/images/Hero/properties/Gateway City Lights.webp`,
        location: "Residential Community",
        name: "Gateway City Lights",
        description: "Experience a welcoming place to call home, where comfortable living spaces and everyday convenience come together.",
        href: "/properties",
    },
    {
        image: `${origin}/images/Hero/properties/GRANDVIEW CITY LIGHTS.webp`,
        location: "Apartment Community",
        name: "Grandview City Lights",
        description: "Explore inviting apartment residences that bring together comfortable living, practical spaces, and a welcoming community atmosphere.",
        href: "/properties",
    },
    {
        image: `${origin}/images/Hero/properties/HAPPY VALLEY CITY LIGHTS.webp`,
        location: "Apartment Community",
        name: "Happy Valley City Lights",
        description: "Find your next home in a welcoming residential community that offers a comfortable setting for your everyday lifestyle.",
        href: "/properties",
    },
    {
        image: `${origin}/images/Hero/properties/RAINTREE.webp`,
        location: "Residential Community",
        name: "Raintree",
        description: "Enjoy inviting residential spaces and a welcoming community environment designed to make everyday living feel comfortable and convenient.",
        href: "/properties",
    },
];

function DiamondLine({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 400 18" fill="none" stroke="currentColor" className={`text-secondary pointer-events-none h-[18px] w-full ${className} `}>
            <path d="M0 9H193M207 9H400" strokeWidth="1" />

            <path d="M200 2L207 9L200 16L193 9Z" strokeWidth="1.3" />
        </svg>
    );
}

function HeroBottomWave() {
    return (
        <div aria-hidden="true" className="inset-x-0 sm:h-[60px] lg:h-[85px] xl:h-[100px] pointer-events-none absolute bottom-[-1px] z-20 h-[45px] w-full">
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
        <div className="rounded-2xl border-white/70 bg-background/80 shadow-xl sm:p-[20px] lg:max-w-[500px] xl:max-w-[540px] relative isolate z-10 w-full max-w-[490px] overflow-hidden border p-[15px] backdrop-blur-[1px]">
            <span aria-hidden="true" className="inset-y-0 left-0 bg-secondary absolute w-[3px]" />

            <div key={property.image} className="relative motion-safe:animate-[heroContentIn_0.5s_ease-out_both]">
                <div className="gap-2 border-primary/15 bg-primary/10 px-3 py-1.5 font-semibold text-primary inline-flex w-fit items-center border text-[11px] tracking-[0.10em] uppercase">
                    <MapPin size={14} strokeWidth={1.8} className="shrink-0" />

                    {property.location}
                </div>

                <h1 className="mt-4 font-serif font-medium text-heading text-[clamp(26px,4vw,52px)] leading-[1.08] tracking-[-0.035em]">{property.name}</h1>

                <DiamondLine className="mt-3 max-w-[200px]" />

                <p className="mt-3 md:block text-text sm:text-[14px] lg:text-[15px] hidden max-w-[440px] text-[13px] leading-[1.8]">{property.description}</p>

                <div className="mt-5 gap-2 grid grid-cols-2 items-center">
                    <Link
                        href={property.href}
                        className="group gap-1 sm:gap-2 min-w-0 rounded-xl border-primary bg-primary px-1.5 sm:px-3 py-3 sm:text-[12px] font-semibold text-background hover:border-secondary hover:bg-secondary focus-visible:outline-primary inline-flex min-h-[44px] items-center justify-center border text-[11px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]">
                        <Building2 size={16} strokeWidth={1.7} className="hidden shrink-0 min-[360px]:block" />
                        Explore Properties
                        <ArrowUpRight size={15} className="sm:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5 hidden shrink-0 transition-transform" />
                    </Link>

                    <Link
                        href={APP_CONFIG.CONTACT_URL}
                        className="gap-1 sm:gap-2 min-w-0 rounded-xl border-accent bg-accent px-1.5 sm:px-3 py-3 sm:text-[12px] font-semibold text-heading hover:border-primary hover:bg-primary hover:text-background focus-visible:outline-primary inline-flex min-h-[44px] items-center justify-center border text-[11px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]">
                        <Mail size={16} strokeWidth={1.7} className="shrink-0" />
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
}

function SliderControls({ active, progress, paused, onPrevious, onNext, onSelect, onTogglePause }) {
    const buttonClass =
        "grid size-9 sm:size-10 shrink-0 place-items-center rounded-full border border-background/30 bg-primary text-background transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

    return (
        <div className="gap-2 sm:gap-3 lg:w-auto lg:justify-end flex w-full flex-nowrap items-center justify-between">
            <div className="min-w-0 gap-1.5 sm:gap-3 border-background/30 bg-primary/95 px-2 sm:px-4 py-2 shadow-lg flex items-center rounded-full border backdrop-blur-[1px]">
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
                                {active === index && <span className="inset-y-0 left-0 bg-secondary absolute rounded-full" style={{ width: `${Math.max(12, progress)}%` }} />}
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
    const [progress, setProgress] = useState(0);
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

    useEffect(() => {
        if (paused) return;

        const timer = window.setInterval(() => {
            setProgress((previous) => Math.min(previous + (50 / SLIDE_DURATION) * 100, 100));
        }, 50);

        return () => window.clearInterval(timer);
    }, [paused, active]);

    useEffect(() => {
        if (progress < 100 || paused) return;

        setActive((previous) => (previous + 1) % properties.length);

        setProgress(0);
    }, [progress, paused]);

    const goToSlide = (index) => {
        setActive((index + properties.length) % properties.length);

        setProgress(0);
    };

    const property = properties[active];

    return (
        <section aria-label="Featured residential properties" aria-roledescription="carousel" className="bg-background relative isolate w-full overflow-hidden">
            <div className="inset-0 absolute -z-20">
                {properties.map((item, index) => (
                    <img
                        key={item.image}
                        src={item.image}
                        alt={index === active ? item.name : ""}
                        aria-hidden={index !== active}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        className={`inset-0 absolute h-full w-full object-cover object-center transition-opacity duration-1000 motion-reduce:transition-none ${
                            index === active ? "opacity-100" : "opacity-0"
                        } `}
                    />
                ))}
            </div>

            <div className="gap-4 sm:min-h-[88svh] sm:px-[15px] sm:pb-[75px] lg:min-h-[93svh] lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:px-[20px] lg:pt-24 lg:pb-[100px] xl:pb-[115px] relative mx-auto flex min-h-[85svh] w-full flex-col items-start justify-end px-[10px] pt-[160px] pb-[55px]">
                <SquareBlurCard property={property} />

                <div className="lg:w-auto lg:max-w-none lg:shrink-0 relative z-10 w-full max-w-[490px]">
                    <SliderControls
                        active={active}
                        progress={progress}
                        paused={paused}
                        onPrevious={() => goToSlide(active - 1)}
                        onNext={() => goToSlide(active + 1)}
                        onSelect={goToSlide}
                        onTogglePause={() => setPaused((previous) => !previous)}
                    />
                </div>
            </div>

            <HeroBottomWave />

            <style>{`
                @keyframes heroContentIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </section>
    );
}
