import { Link } from "@inertiajs/react";
import { House, LayoutGrid, CheckCircle2, Building2, MapPin, GraduationCap, Mountain, ShoppingBag, CalendarDays, Mail, ScanLine, ArrowRight } from "lucide-react";

import APP_CONFIG from "@/Pages/Config";
import { SEO } from "@/Components/PropertyUI";

const origin = APP_CONFIG.ORIGIN || "";
const imagePath = `${origin}/images/hero`;

const features = ["Variety of floorplan options", "Convenient location", "Smoke-free living options", "Recycling program", "High-speed internet", "Everyday convenience"];

const statistics = [
    {
        icon: Building2,
        value: APP_CONFIG.BEDROOMS,
        label: "Apartment Homes",
    },
    {
        icon: ScanLine,
        value: "Modern",
        label: "Apartment Features",
    },
    {
        icon: MapPin,
        value: APP_CONFIG.ADDRESS_LINE2.match(/\b\d{5}\b/)?.[0] || APP_CONFIG.ADDRESS_LINE2,
        label: APP_CONFIG.ADDRESS_LINE2.replace(/\s*\d{5}\s*$/, "").trim(),
    },
    {
        icon: GraduationCap,
        value: "Nearby",
        label: "Schools & Colleges",
    },
];

const neighborhood = [
    {
        icon: Mountain,
        title: "Scenic",
        subtitle: "Surroundings",
    },
    {
        icon: ShoppingBag,
        title: "Shopping",
        subtitle: "& Dining Nearby",
    },
    {
        icon: GraduationCap,
        title: "Education",
        subtitle: "Options",
    },
];

const lifestyles = [
    {
        icon: House,
        title: "Comfortable Apartment Living",
        description: "Well-designed apartment homes with practical features for everyday living, including smoke-free options for a cleaner living environment.",
        image: `${imagePath}/web/kitchen.webp`,
        color: "secondary",
    },
    {
        icon: Mountain,
        title: "Convenient Location",
        description: "Explore a connected location with access to work, school, and recreation.",
        image: `${imagePath}/web/Kitchen Interior.webp`,
        color: "accent",
    },
    {
        icon: ShoppingBag,
        title: "Everyday Essentials Nearby",
        description: "A convenient location close to shopping, schools, dining, and daily needs — so you can spend less time traveling and more time enjoying home.",
        image: `${imagePath}/web/Dining Room.webp`,
        color: "secondary",
    },
];

const primaryButton = `
    inline-flex min-h-[42px]
    items-center justify-center
    gap-2.5 rounded-full
    border border-primary
    bg-primary px-6 py-2.5
    text-[12px] font-semibold
    text-background
    transition-all duration-300
    hover:-translate-y-0.5
    hover:bg-heading
    active:scale-[0.98]
`;

const outlineButton = `
    inline-flex min-h-[42px]
    items-center justify-center
    gap-2.5 rounded-full
    border border-primary/70
    bg-background px-6 py-2.5
    text-[12px] font-semibold
    text-primary
    transition-all duration-300
    hover:-translate-y-0.5
    hover:bg-primary/10
    active:scale-[0.98]
`;

function DiamondLine({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 400 18" fill="none" stroke="currentColor" className={`text-primary/60 pointer-events-none h-[18px] w-full ${className} `}>
            <path d="M0 9H193M207 9H400" strokeWidth="1" />

            <path d="M200 3L206 9L200 15L194 9Z" className="fill-primary/80" strokeWidth="1" />
        </svg>
    );
}

function SectionTitle({ title, description, italic = false }) {
    return (
        <div className="mb-8 lg:mb-10 relative text-center">
            <div className="gap-4 sm:gap-6 flex items-center justify-center">
                <span className="w-16 bg-primary/40 sm:block lg:w-28 hidden h-px" />

                <h2 className={`font-serif font-bold leading-tight tracking-tight text-heading sm:text-[38px] lg:text-[44px] text-[32px] ${italic ? "italic" : ""} `}>{title}</h2>

                <span className="w-16 bg-primary/40 sm:block lg:w-28 hidden h-px" />
            </div>

            <DiamondLine className="mt-1 mx-auto max-w-[300px]" />

            {description && <p className="mt-2.5 max-w-2xl leading-relaxed text-text mx-auto text-[14px]">{description}</p>}
        </div>
    );
}

function BotanicalLeaf({ className = "", golden = false }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 180 200" className={`pointer-events-none ${golden ? "text-accent/60" : "text-secondary/70"} ${className} `}>
            <path
                d="
                    M18 190
                    C35 140 63 103 91 67
                    S126 25 155 10
                "
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />

            <path
                d="
                    M42 145
                    C7 132 5 98 12 76
                    C42 94 58 116 42 145Z
                "
                fill="currentColor"
            />

            <path d="M42 145Q25 113 15 87" className="stroke-background/80" fill="none" strokeWidth="1.2" />

            <path
                d="
                    M57 125
                    C65 83 108 83 134 82
                    C117 111 90 132 57 125Z
                "
                fill="currentColor"
            />

            <path d="M57 125Q90 100 125 86" className="stroke-background/80" fill="none" strokeWidth="1.2" />

            <path
                d="
                    M82 88
                    C51 71 52 38 61 18
                    C89 36 96 67 82 88Z
                "
                fill="currentColor"
            />

            <path d="M82 88Q69 51 64 27" className="stroke-background/80" fill="none" strokeWidth="1.2" />

            <path
                d="
                    M104 58
                    C114 23 145 10 176 3
                    C164 36 139 58 104 58Z
                "
                fill="currentColor"
            />

            <path d="M104 58Q139 30 167 10" className="stroke-background/80" fill="none" strokeWidth="1.2" />
        </svg>
    );
}

function WelcomeRibbon() {
    return (
        <div className="gap-2.5 px-8 text-background relative isolate inline-flex h-[42px] min-w-[200px] items-center justify-center">
            <svg aria-hidden="true" viewBox="0 0 260 65" preserveAspectRatio="none" className="inset-0 pointer-events-none absolute -z-10 h-full w-full">
                <path className="fill-secondary" d="M0 12H95V58H0L17 35Z" />

                <path
                    className="fill-primary"
                    d="
                        M20 60
                        C36 25 45 5 90 5
                        H260L239 38
                        C230 55 216 60 190 60Z
                    "
                />

                <path
                    className="fill-secondary/20"
                    d="
                        M45 15Q65 5 90 5
                        H260L254 15Z
                    "
                />
            </svg>

            <House size={17} strokeWidth={1.6} />

            <span className="font-semibold text-[12px]">Welcome Home</span>
        </div>
    );
}

function PropertyImages() {
    return (
        <div className="min-w-0 pb-1 pr-3 pt-12 sm:pr-6 sm:pt-16 lg:pt-12 relative isolate">
            <div
                aria-hidden="true"
                className="bottom-4 left-0 top-8 bg-secondary sm:rounded-tl-[210px] sm:rounded-tr-[180px] lg:rounded-tl-[230px] absolute -z-10 w-[82%] rounded-tl-[150px] rounded-tr-[130px]"
            />

            <div className="group ml-3 mt-5 border-background shadow-md sm:ml-5 sm:h-[400px] sm:rounded-tl-[190px] lg:h-[460px] xl:h-[490px] relative h-[300px] overflow-hidden rounded-tl-[140px] rounded-tr-[90px] rounded-b-[30px] border-[4px]">
                <img
                    src={`${imagePath}/Home0.webp`}
                    alt={`${APP_CONFIG.APPNAME} exterior`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="group right-0 top-0 border-background bg-background shadow-xl sm:h-[190px] sm:rounded-[32px] lg:h-[210px] xl:h-[225px] absolute z-10 h-[145px] w-[51%] overflow-hidden rounded-[25px] border-[4px]">
                <img
                    src={`${imagePath}/Home2.webp`}
                    alt={`${APP_CONFIG.APPNAME} community courtyard`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>
        </div>
    );
}

function PropertyIntroduction() {
    return (
        <section className="bg-background px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 relative isolate overflow-hidden">
            <div className="max-w-7xl gap-8 border-primary/10 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:p-10 xl:p-12 relative mx-auto grid items-center rounded-[32px] border">
                <PropertyImages />

                <div className="min-w-0">
                    <WelcomeRibbon />

                    <h2 className="mt-4 font-serif font-bold tracking-tight text-heading sm:text-[42px] lg:text-[46px] xl:text-[50px] text-[34px] leading-[1.05] italic">
                        Experience
                        <span className="block">{APP_CONFIG.APPNAME}</span>
                    </h2>

                    <p className="mt-5 text-text sm:text-[15px] text-[14px] leading-[1.8]">
                        {APP_CONFIG.APPNAME} offers comfort, quality, and thoughtful design in a convenient location. With a variety of floorplan options, our community is designed
                        to fit your lifestyle with practical home features and welcoming surroundings.
                    </p>

                    <p className="mt-4 text-text sm:text-[15px] text-[14px] leading-[1.8]">
                        Enjoy smoke-free living, high-speed internet, recycling, and the everyday conveniences you need — all close to shopping, schools, transit, and local
                        destinations.
                    </p>

                    <div className="mt-6 gap-x-5 gap-y-3 sm:grid-cols-2 grid grid-cols-1">
                        {features.map((feature) => (
                            <div key={feature} className="gap-2.5 flex items-start">
                                <CheckCircle2 size={19} strokeWidth={1.9} className="mt-0.5 fill-secondary text-background shrink-0" />

                                <span className="font-medium leading-relaxed text-text text-[13px]">{feature}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-7 gap-3 flex flex-wrap items-center">
                        <Link href={APP_CONFIG.HOME_URL} className={primaryButton}>
                            <House size={17} />
                            Back to Home
                        </Link>

                        <Link href={`${APP_CONFIG.ORIGIN}${APP_CONFIG.AMENITIES_URL}`} className={outlineButton}>
                            <LayoutGrid size={17} />
                            View Amenities
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

function PropertyStatistics() {
    return (
        <section className="bg-background/50 px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 relative isolate overflow-hidden">
            <div className="max-w-7xl bg-white border-primary/10 shadow-lg px-5 py-9 sm:px-8 sm:py-10 lg:px-12 lg:py-12 relative isolate mx-auto overflow-hidden rounded-[35px]">
                <BotanicalLeaf className="left-1 top-1 w-20 sm:w-28 lg:w-36 absolute -z-10 -rotate-6" />

                <BotanicalLeaf golden className="right-1 top-1 w-20 sm:w-28 lg:w-36 absolute -z-10 -scale-x-100" />

                <SectionTitle title={`${APP_CONFIG.APPNAME} at a Glance`} description="A well-connected community offering comfort, convenience, and everyday value." />

                <div className="gap-4 lg:grid-cols-4 lg:gap-5 grid grid-cols-2 items-stretch">
                    {statistics.map(({ icon: Icon, value, label }) => (
                        <article
                            key={label}
                            className="group border-primary/5 bg-background px-3 py-6 shadow-sm hover:-translate-y-1 hover:shadow-md sm:min-h-[165px] lg:min-h-[180px] relative flex min-h-[145px] flex-col items-center justify-center rounded-[22px] border text-center transition-all duration-300">
                            <Icon size={34} strokeWidth={1.5} className="mb-3 text-primary transition-transform duration-300 group-hover:scale-110" />

                            <strong className="font-serif font-bold leading-tight text-heading sm:text-[32px] text-[27px]">{value}</strong>

                            <span className="mt-1 font-medium text-text sm:text-[14px] text-[12px]">{label}</span>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function NeighborhoodImage() {
    return (
        <div className="p-3 sm:p-5 relative isolate">
            <div aria-hidden="true" className="left-0 top-0 h-36 w-36 bg-primary sm:h-44 sm:w-44 lg:h-52 lg:w-52 absolute -z-10 rounded-full" />

            <div aria-hidden="true" className="bottom-0 left-0 h-32 w-32 bg-secondary sm:h-40 sm:w-40 lg:h-48 lg:w-48 absolute -z-10 rounded-full" />

            <div className="group border-background shadow-sm sm:h-[350px] sm:rounded-[45px] lg:h-[380px] relative h-[280px] overflow-hidden rounded-[35px] border-[4px]">
                <img
                    src={`${imagePath}/Home1.webp`}
                    alt={`${APP_CONFIG.APPNAME} landscaped surroundings`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
            </div>
        </div>
    );
}

function NeighborhoodSection() {
    return (
        <section className="bg-background px-4 pb-14 pt-4 sm:px-6 lg:px-8 lg:pb-20 relative isolate overflow-hidden">
            <div className="max-w-7xl gap-7 lg:grid-cols-2 lg:gap-14 relative mx-auto grid items-center">
                <NeighborhoodImage />

                <div>
                    <span className="font-bold text-secondary text-[12px] tracking-[0.13em] uppercase">The Neighborhood</span>

                    <h2 className="mt-2 font-serif font-bold leading-tight tracking-tight text-heading sm:text-[42px] lg:text-[46px] text-[34px] italic">
                        Life in the Neighborhood
                    </h2>

                    <DiamondLine className="my-3 max-w-[450px]" />

                    <p className="max-w-xl text-text sm:text-[15px] text-[14px] leading-[1.8]">
                        {APP_CONFIG.APPNAME} helps you explore local communities, everyday conveniences, and opportunities to find a place to call home.
                    </p>

                    <div className="mt-8 grid grid-cols-3 items-stretch">
                        {neighborhood.map(({ icon: Icon, title, subtitle }, index) => (
                            <div key={title} className={`px-2 py-1 sm:px-5 flex flex-col items-center text-center ${index !== 0 ? "border-primary/20 border-l" : ""} `}>
                                <span className="h-14 w-14 bg-secondary/90 text-primary sm:h-16 sm:w-16 grid place-items-center rounded-full">
                                    <Icon size={28} strokeWidth={1.6} className="text-white" />
                                </span>

                                <strong className="mt-3 font-semibold leading-tight text-heading sm:text-[14px] text-[12px]">{title}</strong>

                                <span className="mt-1 leading-tight text-text sm:text-[13px] text-[11px]">{subtitle}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function LifestyleCorner({ golden = false }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 260 120" preserveAspectRatio="none" className="bottom-0 right-0 h-28 w-44 lg:w-52 pointer-events-none absolute -z-10">
            <path
                className={golden ? "fill-secondary/80" : "fill-secondary/80"}
                d="
                    M0 120
                    C85 108 118 75 179 56
                    C219 44 245 17 260 0
                    V120Z
                "
            />

            <path
                className={golden ? "fill-secondary" : "fill-secondary"}
                d="
                    M70 120
                    C120 95 160 99 205 69
                    C230 52 248 40 260 26
                    V120Z
                "
            />

            <path
                className="stroke-background/80"
                fill="none"
                strokeWidth="2"
                d="
                    M0 120
                    C85 108 118 75 179 56
                    C219 44 245 17 260 0
                "
            />
        </svg>
    );
}

function LifestyleCard({ item }) {
    const Icon = item.icon;
    const golden = item.color === "accent";

    return (
        <article className="group min-w-0 border-primary/10 bg-white p-2.5 shadow-sm hover:-translate-y-1 hover:shadow-lg relative isolate flex flex-col overflow-hidden rounded-[26px] border transition-all duration-300">
            <LifestyleCorner golden={golden} />

            <div className="sm:h-[230px] lg:h-[215px] xl:h-[250px] relative h-[210px] overflow-hidden rounded-[19px]">
                <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="px-4 pb-7 pt-5 sm:px-5 relative flex flex-1 flex-col">
                <span className="-top-7 left-3 border-background bg-primary text-background shadow-sm group-hover:-translate-y-1 absolute grid h-[58px] w-[58px] place-items-center rounded-full border-[4px] transition-transform duration-300">
                    <Icon size={26} strokeWidth={1.5} />
                </span>

                <h3 className="ml-14 font-serif font-bold text-heading xl:text-[25px] min-h-[52px] text-[23px] leading-[1.1]">{item.title}</h3>

                <p className="mt-4 text-text sm:text-[14px] relative text-[13px] leading-[1.75]">{item.description}</p>
            </div>
        </article>
    );
}

function LifestyleSection() {
    return (
        <section className="bg-background/50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
            <div className="max-w-7xl relative mx-auto">
                <SectionTitle title={`Life at ${APP_CONFIG.APPNAME}`} description="Comfortable living, a connected location, and easy access to local destinations." italic />

                <div className="gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 grid grid-cols-1 items-stretch">
                    {lifestyles.map((item) => (
                        <LifestyleCard key={item.title} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function CallToAction() {
    return (
        <section className="bg-background px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 relative isolate overflow-hidden">
            <div className="max-w-7xl border-primary/10 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12 lg:py-14 relative isolate mx-auto overflow-hidden rounded-[32px] border text-center">
                <BotanicalLeaf className="bottom-0 left-0 w-20 sm:w-32 lg:w-48 absolute -z-10" />

                <BotanicalLeaf golden className="bottom-0 right-0 w-20 sm:w-32 lg:w-48 absolute -z-10 -scale-x-100" />

                <span className="gap-2 border-primary/15 bg-secondary/15 px-4 py-2 font-semibold text-primary inline-flex items-center rounded-full border text-[11px] tracking-[0.12em] uppercase">
                    <House size={15} />
                    Your Next Chapter
                </span>

                <h2 className="mt-5 max-w-3xl font-serif font-bold leading-tight tracking-tight text-heading sm:text-[42px] lg:text-[48px] mx-auto text-[34px] italic">
                    Ready to Experience {APP_CONFIG.APPNAME}?
                </h2>

                <DiamondLine className="my-4 mx-auto max-w-[340px]" />

                <p className="max-w-2xl text-text sm:text-[15px] mx-auto text-[14px] leading-[1.8]">
                    Discover a comfortable apartment community with practical features, everyday convenience, and a welcoming location. Connect with our leasing team and find your
                    next home.
                </p>

                <div className="mt-7 gap-3 flex flex-wrap items-center justify-center">
                    <Link href={`${APP_CONFIG.ORIGIN}${APP_CONFIG.CONTACT_URL}`} className={primaryButton}>
                        <CalendarDays size={18} />
                        Schedule a Tour
                    </Link>

                    <Link href={`${APP_CONFIG.ORIGIN}${APP_CONFIG.CONTACT_URL}`} className={outlineButton}>
                        <Mail size={18} />
                        Contact Us
                        <ArrowRight size={15} />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default function Body() {
    return (
        <div className="bg-white font-sans text-text relative isolate overflow-hidden">
            <SEO
                title={`About ${APP_CONFIG.APPNAME}`}
                path="/about"
                description={`Discover ${APP_CONFIG.APPNAME}. Explore comfortable apartment homes, practical amenities, and convenient locations.`}
            />

            <PropertyIntroduction />

            <PropertyStatistics />

            <NeighborhoodSection />

            <LifestyleSection />

            <CallToAction />
        </div>
    );
}
