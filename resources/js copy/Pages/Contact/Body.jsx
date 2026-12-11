import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Building2,
    Navigation,
    Images,
    ArrowRight,
    GraduationCap,
    Bus,
    ShoppingBag,
    CalendarDays,
    Leaf,
    Plane,
    Home,
    ArrowUpRight,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { Link } from "@inertiajs/react";
import APP_CONFIG from "@/Pages/Config";
import ContactForm from "@/Pages/ContactForm";
import { SEO } from "@/Components/PropertyUI";

const panel = "relative isolate min-w-0 overflow-hidden rounded-[24px] border border-primary/15 bg-white p-5 shadow-sm sm:p-6";
const primaryButton =
    "inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-background transition hover:bg-heading";
const outlineButton =
    "inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-primary/60 bg-background px-5 py-2.5 text-xs font-semibold text-primary transition hover:bg-primary/10";
function DiamondLine() {
    return (
        <svg aria-hidden="true" viewBox="0 0 300 16" className="my-3 h-4 text-primary/60 w-full max-w-[300px]" fill="none" stroke="currentColor">
            <path d="M0 8H144M156 8H300M150 2L156 8L150 14L144 8Z" />
        </svg>
    );
}
function Corner({ golden = false }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 220 100" preserveAspectRatio="none" className="bottom-0 right-0 h-16 w-28 pointer-events-none absolute -z-10">
            <path className={golden ? "fill-secondary" : "fill-secondary"} d="M0 100C95 95 130 55 175 35S210 12 220 0V100Z" />
            <path className="fill-background/50" d="M70 100C140 85 185 45 220 30V100Z" />
        </svg>
    );
}
function LeafIcon({ icon: Icon, golden = false }) {
    return (
        <span className={`h-12 w-12 relative isolate grid shrink-0 place-items-center ${golden ? "text-heading" : "text-background"}`}>
            <svg aria-hidden="true" viewBox="0 0 70 70" className="inset-0 absolute -z-10 h-full w-full">
                <path className={golden ? "fill-accent" : "fill-primary"} d="M3 67C0 45 0 22 18 10S50 3 68 2C64 25 70 48 49 61S18 67 3 67Z" />
                <path className="stroke-background/60" strokeWidth="1.2" fill="none" d="M9 59C4 30 15 12 45 9" />
            </svg>
            <Icon size={23} strokeWidth={1.6} />
        </span>
    );
}
function Heading({ icon: Icon, title, description }) {
    return (
        <>
            <div className="gap-3 flex items-center">
                {Icon && (
                    <span className="h-10 w-10 bg-primary text-background grid shrink-0 place-items-center rounded-full">
                        <Icon size={19} />
                    </span>
                )}
                <h2 className="font-serif text-2xl font-bold leading-tight text-heading sm:text-[28px] italic">{title}</h2>
            </div>
            {description && <p className="mt-2 text-sm leading-relaxed text-text">{description}</p>}
        </>
    );
}

function ContactCard({ item }) {
    const { icon: Icon, title, description, value, href } = item;

    return (
        <article className="group min-w-0 border-primary/10 bg-white p-5 pb-8 shadow-sm sm:p-6 sm:pb-9 hover:-translate-y-1 hover:shadow-md relative isolate flex min-h-[220px] flex-col overflow-hidden rounded-[22px] border transition-all duration-300">
            <Icon
                aria-hidden="true"
                strokeWidth={1.7}
                className="right-5 top-5 size-8 text-primary sm:right-6 sm:top-6 sm:size-9 pointer-events-none absolute transition-transform duration-300 group-hover:scale-110"
            />

            <div className="min-w-0 border-secondary pl-3 pr-10 relative z-10 border-l-[3px]">
                <h3 className="font-serif font-bold leading-tight text-heading sm:text-[25px] text-[23px]">{title}</h3>

                <p className="mt-2 text-text text-[13px] leading-[1.65]">{description}</p>
            </div>

            <div className="pt-6 relative z-10 mt-auto">
                <a
                    href={href}
                    className="gap-2 bg-secondary px-3.5 py-2.5 font-semibold text-white hover:bg-primary focus-visible:outline-primary inline-flex min-h-[36px] max-w-full items-center justify-center rounded-full text-left text-[12px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
                    {...(href.startsWith("https:")
                        ? {
                              target: "_blank",
                              rel: "noopener noreferrer",
                          }
                        : {})}>
                    <span className="min-w-0 [overflow-wrap:anywhere]">{value}</span>

                    <ArrowRight size={15} className="group-hover:translate-x-0.5 shrink-0 transition-transform duration-300" />
                </a>
            </div>

            <svg aria-hidden="true" viewBox="0 0 320 80" preserveAspectRatio="none" className="bottom-0 right-0 pointer-events-none absolute -z-10 h-[43px] w-[58%]">
                <path className="fill-secondary" d="M0 80C130 74 230 42 320 5V80Z" />

                <path className="fill-primary" d="M90 80C195 72 265 44 320 30V80Z" />
            </svg>
        </article>
    );
}

const nearby = [
    [ShoppingBag, "Shopping Centers", "Explore nearby"],
    [Bus, "Public Transit", "Explore nearby"],
    [GraduationCap, "Schools & Colleges", "Explore nearby"],
    [Plane, "Airports", "Explore nearby"],
];
export default function Body({ config = APP_CONFIG, mapEmbedUrl, onFormSubmit, galleryUrl }) {
    const addressQuery = encodeURIComponent(`${config.ADDRESS} ${config.ADDRESS_LINE2}`);
    const defaultMapUrl = `https://www.google.com/maps?q=${addressQuery}&output=embed`;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`;
    const amenities = config.AMENITIES_URL;
    const socials = [
        [FaFacebookF, config.FACEBOOK, "Facebook"],
        [FaInstagram, config.INSTAGRAM, "Instagram"],
        [FaXTwitter, config.TWITTER, "X"],
        [FaLinkedinIn, config.LINKEDIN, "LinkedIn"],
        [FaYoutube, config.YOUTUBE, "YouTube"],
    ].filter(([, url]) => url);
    const contactCards = [
        {
            icon: Phone,
            title: "Phone",
            description: "Speak with our leasing team directly.",
            value: config.PHONE,
            href: `tel:${config.PHONE_RAW.replace(/[^\d+]/g, "")}`,
        },
        {
            icon: Mail,
            title: "Email",
            description: "Send us your questions anytime.",
            value: config.EMAIL,
            href: `mailto:${config.EMAIL}`,
        },
        {
            icon: MapPin,
            title: "Location",
            description: `Visit us at ${config.ADDRESS} ${config.ADDRESS_LINE2}.`,
            value: config.ADDRESS,
            href: directionsUrl,
        },
        {
            icon: Clock,
            title: "Office Hours",
            description: "Find a convenient time to visit.",
            value: "View Office Hours",
            href: "#office-hours",
        },
    ];
    return (
        <div className="bg-white text-text">
            <SEO
                title={`Contact & Schedule a Tour | ${config.APPNAME}`}
                path={config.CONTACT_URL}
                description={`Contact ${config.APPNAME}. Ask about apartment availability, resident support, or schedule a tour.`}
            />
            <section className="bg-background px-4 py-12 sm:px-6 lg:px-8 lg:py-16 relative isolate overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="gap-4 sm:grid-cols-2 xl:grid-cols-4 grid">
                        {contactCards.map((item, index) => (
                            <ContactCard key={item.title} item={item} index={index} />
                        ))}
                    </div>
                    <div className="mt-7 gap-6 lg:grid-cols-[1fr_1fr] grid items-start">
                        <div id="contact-form" className={`${panel} scroll-mt-24`}>
                            <Heading title="Send Us an Inquiry" description="Fill out the form below and our leasing team will get back to you shortly." />
                            <DiamondLine />
                            <ContactForm interests={config.INTERESTS} onSubmit={onFormSubmit} />
                        </div>
                        <div className="min-w-0 gap-5 grid">
                            <div className="gap-5 sm:grid-cols-2 grid">
                                <article className={panel}>
                                    <Corner golden />
                                    <Heading icon={Building2} title="Leasing Office" />
                                    <DiamondLine />
                                    <h3 className="mb-3 font-semibold text-heading">{config.APPNAME}</h3>
                                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="gap-2 text-sm hover:text-primary flex items-start">
                                        <MapPin size={17} className="text-primary shrink-0" />
                                        <span>
                                            {config.ADDRESS}
                                            <br />
                                            {config.ADDRESS_LINE2}
                                        </span>
                                    </a>
                                    <a href={`tel:${config.PHONE_RAW.replace(/[^\d+]/g, "")}`} className="mt-3 gap-2 text-sm flex items-center">
                                        <Phone size={16} className="text-primary shrink-0" />
                                        {config.PHONE}
                                    </a>
                                    <a href={`mailto:${config.EMAIL}`} className="mt-3 gap-2 text-xs flex items-start break-all">
                                        <Mail size={16} className="text-primary shrink-0" />
                                        {config.EMAIL}
                                    </a>
                                    <p className="mt-3 text-xs">Managed by {config.MANAGED_BY}</p>
                                </article>
                                <article id="office-hours" className={`${panel} scroll-mt-24`}>
                                    <Corner />
                                    <Heading icon={Clock} title="Office Hours" />
                                    <DiamondLine />
                                    {[
                                        ["Monday – Friday", config.HOURS?.WEEKDAYS],
                                        ["Saturday", config.HOURS?.SATURDAY],
                                        ["Sunday", config.HOURS?.SUNDAY],
                                    ].map(([day, hours]) => (
                                        <div key={day} className="mb-3 gap-2 flex items-start">
                                            <CalendarDays size={17} className="mt-0.5 text-primary shrink-0" />
                                            <div>
                                                <p className="text-sm font-semibold text-heading">{day}</p>
                                                <p className="text-xs text-text">{hours || "Contact leasing office"}</p>
                                            </div>
                                        </div>
                                    ))}
                                </article>
                            </div>
                            <article className={panel}>
                                <Corner />
                                <Heading
                                    icon={CalendarDays}
                                    title="Schedule a Tour"
                                    description={`Choose a convenient time to explore ${config.APPNAME}. Contact our leasing team to request a visit.`}
                                />
                                <DiamondLine />
                                <div className="gap-3 flex flex-wrap">
                                    <a href="#contact-form" className={primaryButton}>
                                        Request a Tour <ArrowRight size={16} />
                                    </a>
                                    <a href={`tel:${config.PHONE_RAW.replace(/[^\d+]/g, "")}`} className={outlineButton}>
                                        <Phone size={16} /> Call Leasing Team
                                    </a>
                                </div>
                            </article>
                            {socials.length > 0 && (
                                <div className={`${panel} gap-3 flex flex-wrap items-center`}>
                                    <span className="text-sm font-semibold text-heading">Follow Us</span>
                                    {socials.map(([Icon, url, label]) => (
                                        <a
                                            key={label}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            className="h-10 w-10 border-primary/20 bg-secondary/10 text-primary hover:bg-primary hover:text-background grid place-items-center rounded-full border transition">
                                            <Icon size={17} />
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="mt-7 gap-6 lg:grid-cols-2 grid">
                        <div className={`${panel} p-2 sm:p-3`}>
                            <iframe
                                title={`${config.APPNAME} office location`}
                                src={mapEmbedUrl || defaultMapUrl}
                                className="sm:h-[390px] h-[330px] w-full rounded-[18px] border-0"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                            <div className="gap-3 p-3 flex flex-wrap items-center justify-between">
                                <span className="gap-2 text-sm font-semibold text-heading flex items-center">
                                    <MapPin size={19} className="text-primary shrink-0" />
                                    {config.ADDRESS}, {config.ADDRESS_LINE2}
                                </span>
                                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                                    <Navigation size={16} /> Get Directions
                                </a>
                            </div>
                        </div>
                        <article className={panel}>
                            <Corner golden />
                            <Heading title="Nearby Locations" description={`Explore the area around ${config.APPNAME}.`} />
                            <DiamondLine />
                            <div className="space-y-2">
                                {nearby.map(([Icon, label, distance]) => (
                                    <div key={label} className="gap-3 rounded-xl border-primary/15 bg-background px-3 py-3 flex items-center justify-between border">
                                        <span className="gap-3 text-sm font-medium flex items-center">
                                            <Icon size={19} className="text-primary shrink-0" />
                                            {label}
                                        </span>
                                        <span className="text-xs font-semibold text-primary shrink-0">{distance}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-3 text-xs text-text">Contact our team for local information.</p>
                            <a href={amenities} className={`${outlineButton} mt-16`}>
                                <Images size={16} /> View Amenities <ArrowRight size={15} />
                            </a>
                        </article>
                    </div>
                </div>
            </section>

            <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 relative isolate overflow-hidden">
                <div className="max-w-7xl border-primary/10 bg-background/50 shadow-sm relative isolate mx-auto overflow-hidden rounded-[24px] border">
                    <svg aria-hidden="true" viewBox="0 0 240 160" className="right-0 top-0 sm:w-[180px] lg:w-[240px] pointer-events-none absolute -z-10 w-[130px]">
                        <path
                            d="
                    M0 0H240V110
                    C198 103 175 78 141 60
                    C91 34 37 49 0 0Z
                "
                            className="fill-primary/15"
                        />

                        <path
                            d="
                    M118 0H240V160
                    C188 157 154 130 135 91
                    C118 56 122 25 118 0Z
                "
                            className="fill-primary/15"
                        />

                        <path
                            d="
                    M118 0H240V110
                    C197 104 167 80 135 62
                    C122 41 120 20 118 0Z
                "
                            className="fill-primary/10"
                        />
                    </svg>
                    <div className="gap-6 px-6 pt-8 pb-20 sm:px-9 sm:pt-10 sm:pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-12 lg:py-12 lg:pb-24 relative z-10 grid items-center">
                        <div>
                            <div className="size-14 rounded-2xl bg-primary/10 text-primary sm:size-16 flex items-center justify-center">
                                <Building2 size={27} strokeWidth={1.6} />
                            </div>

                            <span className="mt-5 font-semibold text-primary block text-[11px] tracking-[0.14em] uppercase">Find Your Home</span>

                            <h2 className="mt-2 font-serif font-bold tracking-tight text-heading sm:text-[36px] lg:text-[42px] max-w-[580px] text-[30px] leading-[1.12]">
                                Ready to Make
                                <span className="block">{config.APPNAME} Your Home?</span>
                            </h2>

                            <span aria-hidden="true" className="mt-4 w-16 bg-secondary block h-[2px] rounded-full" />
                        </div>

                        <div className="relative">
                            <p className="text-text sm:text-[15px] lg:text-[16px] max-w-[480px] text-[14px] leading-[1.85]">
                                Contact our leasing team to schedule a tour, ask questions, or learn about availability at {config.APPNAME}.
                            </p>

                            <div className="mt-6 gap-3 sm:flex sm:flex-wrap grid grid-cols-2">
                                <Link
                                    href={config.HOME_URL}
                                    className="group gap-2 border-primary bg-primary px-3 py-3 font-semibold text-background shadow-sm sm:px-5 sm:text-[12px] hover:-translate-y-0.5 hover:bg-heading hover:shadow-md inline-flex min-h-[46px] items-center justify-center rounded-full border text-[11px] transition-all duration-300 active:scale-[0.98]">
                                    <Home size={16} strokeWidth={1.8} className="shrink-0" />
                                    Back to Home
                                    <ArrowUpRight size={15} className="sm:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5 hidden shrink-0 transition-transform" />
                                </Link>

                                <Link
                                    href={`${config.ORIGIN}/about`}
                                    className="group gap-2 border-primary/25 bg-primary/5 px-3 py-3 font-semibold text-primary sm:px-5 sm:text-[12px] hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-background inline-flex min-h-[46px] items-center justify-center rounded-full border text-[11px] transition-all duration-300 active:scale-[0.98]">
                                    <Building2 size={16} strokeWidth={1.8} className="shrink-0" />
                                    About Us
                                    <ArrowUpRight size={15} className="sm:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5 hidden shrink-0 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 1440 120"
                        preserveAspectRatio="none"
                        className="inset-x-0 sm:h-[50px] lg:h-[65px] pointer-events-none absolute bottom-[-1px] z-20 h-[40px] w-full">
                        <path
                            d="
                    M0 47
                    C180 -20 330 0 540 46
                    S940 136 1440 26
                    V120H0Z
                "
                            className="fill-secondary"
                        />

                        <path
                            d="
                    M0 70
                    C180 2 350 24 560 61
                    S980 135 1440 32
                    V120H0Z
                "
                            className="fill-primary"
                        />

                        <path
                            d="
                    M760 120
                    C980 110 1220 25 1440 32
                    V120Z
                "
                            className="fill-accent/20"
                        />

                        <path
                            d="
                    M0 70
                    C180 2 350 24 560 61
                    S980 135 1440 32
                "
                            fill="none"
                            strokeWidth="1.5"
                            className="stroke-background/30"
                        />
                    </svg>
                </div>
            </section>
        </div>
    );
}
