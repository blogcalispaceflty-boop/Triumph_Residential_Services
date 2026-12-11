import { Link } from "@inertiajs/react";
import {
    Gem,
    Mail,
    LayoutGrid,
    CalendarDays,
    CigaretteOff,
    Wifi,
    WashingMachine,
    MapPin,
    ShoppingBag,
    TrainFront,
    Building2,
    ClipboardCheck,
    ShieldCheck,
    FileCheck2,
    Wrench,
    ChartNoAxesCombined,
    ArrowUpRight,
    Leaf,
    Sparkles,
    Laptop,
    CookingPot,
    House,
    UsersRound,
    Recycle,
    Flame,
    Navigation,
    School,
    Megaphone,
    SearchCheck,
    Handshake,
    DollarSign,
    PhoneCall,
    HandCoins,
    BadgeDollarSign,
} from "lucide-react";

import APP_CONFIG from "@/Pages/Config";

const origin = APP_CONFIG.ORIGIN || "";

const reasons = [
    {
        icon: CigaretteOff,
        title: "Smoke-Free",
        subtitle: "Comfort",
        description: "A cleaner, healthier living environment designed for your comfort.",
        points: [
            [Leaf, "Smoke Free"],
            [Sparkles, "Cleaner Living"],
        ],
    },
    {
        icon: Wifi,
        title: "Everyday",
        subtitle: "Connectivity",
        description: "Stay connected for work, school, and entertainment with reliable high-speed access.",
        points: [
            [Wifi, "Wi-Fi"],
            [Laptop, "High-Speed Internet"],
        ],
    },
    {
        icon: WashingMachine,
        title: "Practical",
        subtitle: "Home Features",
        description: "Core features that make daily living easy, efficient, and convenient.",
        points: [
            [WashingMachine, "Washer/Dryer"],
            [CookingPot, "Oven & Kitchen"],
        ],
    },
    {
        icon: MapPin,
        title: "Prime",
        subtitle: "Local Access",
        description: "A convenient location close to shopping, transit, schools, and everyday essentials.",
        points: [
            [TrainFront, "Transit Access"],
            [ShoppingBag, "Nearby Shopping"],
        ],
    },
];

const distances = [
    [House, "4,500+", "RESIDENCES"],
    [Building2, "2175+", "PROPERTIES"],
    [LayoutGrid, "40+", "BUILDINGS"],
    [UsersRound, "10,000+", "HAPPY TENANTS"],
];

const amenities = [
    {
        icon: House,
        title: "Apartment Features",
        description: "Comfortable, functional spaces with the essentials you need for modern, everyday living.",
        image: `${origin}/images/hero/Home1.webp`,
        points: [
            [Wifi, "High-Speed Internet", "Fast everyday online access"],
            [Wifi, "Wi-Fi", "Stay connected at home"],
            [WashingMachine, "Washer/Dryer", "Convenient everyday laundry"],
            [Flame, "Heating", "Comfort on cooler days"],
            [CookingPot, "Kitchen", "Space for daily meals"],
            [CookingPot, "Oven", "Easy home meal preparation"],
        ],
    },
    {
        icon: UsersRound,
        title: "Community Highlights",
        description: "Convenient community amenities and a location that keeps you close to what matters most.",
        image: `${origin}/images/hero/Home0.webp`,
        points: [
            [Recycle, "Recycling", "Support responsible daily living"],
            [CigaretteOff, "Smoke Free Options", "Enjoy smoke free spaces"],
            [ShoppingBag, "Nearby Shopping", "Everyday essentials close by"],
            [School, "Schools", "Nearby educational opportunities"],
            [TrainFront, "Transit Convenience", "Easy access to transit"],
        ],
    },
];

const ctaValues = [
    [House, "Comfort", "Thoughtful living spaces"],
    [MapPin, "Convenience", "Close to shopping, transit, and schools"],
    [Gem, "Value", "Quality amenities at a great location"],
];

const primaryButton = `
    inline-flex min-h-[46px]
    items-center justify-center
    gap-2.5 rounded-full
    border border-primary
    bg-primary px-6 py-3
    text-[13px] font-semibold
    text-background
    transition-all duration-300
    hover:-translate-y-0.5
    hover:bg-heading
    active:scale-[0.98]
`;

const outlineButton = `
    inline-flex min-h-[46px]
    items-center justify-center
    gap-2.5 rounded-full
    border border-primary/70
    bg-background/50 px-6 py-3
    text-[13px] font-semibold
    text-primary
    transition-all duration-300
    hover:-translate-y-0.5
    hover:bg-primary/10
    active:scale-[0.98]
`;

function DiamondLine({ className = "" }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 400 18"
            fill="none"
            stroke="currentColor"
            className={`text-primary/70 pointer-events-none h-[18px] w-full max-w-[400px] ${className} `}>
            <path d="M0 9H193 M207 9H400" strokeWidth="1" />

            <path d="M200 2L207 9L200 16L193 9Z" strokeWidth="1.3" />
        </svg>
    );
}

function SectionTitle({ title, description }) {
    return (
        <div className="mb-8 lg:mb-10 relative text-center">
            <div className="gap-4 sm:gap-7 flex items-center justify-center">
                <span className="w-20 bg-primary/40 sm:block lg:w-32 hidden h-px" />

                <h2 className="font-serif font-bold leading-tight tracking-tight text-heading sm:text-[44px] lg:text-[52px] text-[36px] italic">{title}</h2>

                <span className="w-20 bg-primary/40 sm:block lg:w-32 hidden h-px" />
            </div>

            <DiamondLine className="mt-1 mx-auto" />

            <p className="mt-3 max-w-2xl leading-relaxed text-text lg:text-[15px] mx-auto text-[14px]">{description}</p>
        </div>
    );
}

function CardRibbon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 300 70"
            preserveAspectRatio="none"
            className="inset-y-1 left-6 pointer-events-none absolute -z-10 h-[calc(100%_-_8px)] w-[calc(100%_-_24px)]">
            <path className="fill-primary" d="M0 0H300L280 35L300 70H0Z" />

            <path className="fill-secondary/20" d="M0 0H300L292 15H0Z" />

            <path className="fill-heading/20" d="M0 55H292L300 70H0Z" />
        </svg>
    );
}

function ReasonCard({ item, index }) {
    const Icon = item.icon;
    const golden = index === 1 || index === 2;

    return (
        <article className="border-primary/10 bg-white p-5 shadow-sm hover:-translate-y-1 hover:shadow-md lg:min-h-[320px] lg:p-5 xl:p-6 relative isolate flex min-h-[290px] flex-col overflow-hidden rounded-[24px] border transition-all duration-300">
            <div className="gap-3 relative isolate flex min-h-[68px] items-center">
                <CardRibbon />

                <span
                    className={`border-background text-background shadow-sm relative z-10 grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border-[3px] ${golden ? "bg-secondary" : "bg-primary"} `}>
                    <Icon size={27} strokeWidth={1.6} />
                </span>

                <h3 className="pr-5 font-serif font-bold leading-tight text-background xl:text-[19px] relative z-10 text-[17px]">
                    <span className="block">{item.title}</span>

                    <span className="block">{item.subtitle}</span>
                </h3>
            </div>

            <p className="mt-5 text-text flex-1 text-[14px] leading-[1.7]">{item.description}</p>

            <div className="mt-5 space-y-2.5">
                {item.points.map(([PointIcon, label]) => (
                    <div key={label} className="gap-3 border-accent/20 bg-background px-3.5 py-2 flex min-h-[39px] items-center rounded-full border">
                        <PointIcon size={20} strokeWidth={1.8} className="text-primary shrink-0" />

                        <span className="font-semibold leading-tight text-text text-[12px]">{label}</span>
                    </div>
                ))}
            </div>
        </article>
    );
}

function DistanceRibbon() {
    return (
        <div className="mt-10 px-6 py-6 text-background sm:px-10 lg:mt-12 lg:py-5 relative isolate">
            <svg aria-hidden="true" viewBox="0 0 1280 110" preserveAspectRatio="none" className="inset-0 drop-shadow-sm pointer-events-none absolute -z-10 h-full w-full">
                <path
                    className="fill-primary"
                    d="
                        M0 12H1280
                        L1258 55
                        L1280 98H0
                        L22 55Z
                    "
                />

                <rect x="32" y="0" width="1216" height="110" rx="4" className="fill-primary" />

                <path className="fill-secondary/15" d="M32 0H1248V10H32Z" />

                <path className="fill-heading/40" d="M32 100H1248V110H32Z" />

                <path className="fill-heading/80" d="M0 12L32 0V12Z" />

                <path className="fill-heading/80" d="M1248 0L1280 12H1248Z" />
            </svg>

            <div className="gap-y-6 lg:grid-cols-4 lg:gap-y-0 grid grid-cols-2">
                {distances.map(([Icon, value, label], index) => (
                    <div
                        key={label}
                        className={`gap-2.5 px-2 sm:gap-4 sm:px-4 flex items-center justify-center ${index % 2 === 1 ? "border-background/50 border-l" : ""} ${
                            index === 2 ? "lg:border-l lg:border-background/50" : ""
                        } `}>
                        <Icon size={32} strokeWidth={1.4} className="shrink-0" />

                        <div>
                            <strong className="font-bold leading-tight lg:text-[23px] block text-[19px]">{value}</strong>

                            <span className="mt-1 leading-tight text-background/90 lg:text-[12px] block text-[11px]">{label}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function AmenityPoint({ item }) {
    const [Icon, label, description] = item;

    return (
        <div className="group gap-2 rounded-xl border-accent/20 bg-white px-2.5 py-3 hover:border-primary/30 hover:bg-background hover:shadow-sm relative isolate flex min-h-[82px] items-start overflow-hidden border transition-all duration-300">
            <Icon size={23} strokeWidth={1.7} className="mt-0.5 text-primary shrink-0 transition-transform duration-300 group-hover:scale-110" />

            <div className="min-w-0">
                <span className="font-bold leading-snug text-heading block text-[12px]">{label}</span>

                <p className="mt-1 text-text/90 text-[11px] leading-[1.5]">{description}</p>
            </div>
        </div>
    );
}

function AmenityImage({ image, title }) {
    return (
        <div className="min-w-0 border-heading bg-background p-2.5 sm:p-3 relative rounded-[30px] border-2">
            <div className="group sm:h-full sm:min-h-[360px] relative isolate h-[280px] overflow-hidden rounded-[20px]">
                <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="inset-0 absolute h-full w-full rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>
        </div>
    );
}

function AmenityCard({ item, reverse = false }) {
    const Icon = item.icon;

    return (
        <article
            className={`min-w-0 gap-5 border-primary/10 bg-white p-5 shadow-md sm:p-6 lg:gap-7 lg:p-7 relative isolate grid grid-cols-1 items-stretch overflow-hidden rounded-[30px] border ${
                reverse ? "sm:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] xl:grid-cols-2" : "sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] xl:grid-cols-2"
            } `}>
            <div className={`min-w-0 sm:flex sm:flex-col ${reverse ? "sm:order-2" : "sm:order-1"}`}>
                <div className="min-w-0 sm:flex-1 sm:grid">
                    <AmenityImage image={item.image} title={item.title} />
                </div>
            </div>

            <div className={`min-w-0 py-2 relative flex flex-col ${reverse ? "sm:order-1" : "sm:order-2"}`}>
                <div className="gap-3 flex items-center">
                    <span className="border-background bg-primary text-background shadow-sm grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full border-2">
                        <Icon size={25} strokeWidth={1.5} />
                    </span>
                    <h3 className="font-serif font-bold text-heading xl:text-[25px] text-[23px] leading-[1.05]">{item.title}</h3>
                </div>

                <DiamondLine className="mt-3 mb-2" />

                <p className="mt-1 text-text text-[13px] leading-[1.65]">{item.description}</p>

                <div className="mt-5 gap-3 grid grid-cols-2">
                    {item.points.map((point) => (
                        <AmenityPoint key={point[1]} item={point} />
                    ))}
                </div>

                <div className="gap-4 pt-6 sm:grid-cols-2 mt-auto grid grid-cols-1 items-center">
                    <LeafLabel icon={reverse ? ShoppingBag : Wifi} title={reverse ? "Nearby Shopping" : "High-Speed Internet"} golden={reverse} />

                    {reverse ? (
                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${APP_CONFIG.APPNAME}, ${APP_CONFIG.ADDRESS} ${APP_CONFIG.ADDRESS_LINE2}`)}`}
                            target="_blank"
                            rel="noreferrer"
                            className={`${outlineButton} w-full`}>
                            <Navigation size={19} />
                            Get Directions
                        </a>
                    ) : (
                        <Link href={APP_CONFIG.AMENITIES_URL} className={`${primaryButton} w-full`}>
                            <LayoutGrid size={19} />
                            Explore Amenities
                        </Link>
                    )}
                </div>
            </div>
        </article>
    );
}

function LeafLabel({ icon: Icon, title, golden = false }) {
    return (
        <div className={`min-w-0 gap-3 px-8 py-3 relative isolate flex min-h-[65px] items-center justify-center ${golden ? "text-heading" : "text-background"} `}>
            <svg aria-hidden="true" viewBox="0 0 260 90" preserveAspectRatio="none" className="inset-0 drop-shadow-sm pointer-events-none absolute -z-10 h-full w-full">
                <path
                    className={golden ? "fill-secondary" : "fill-primary"}
                    d="
                        M0 90
                        C15 65 22 30 55 12
                        C75 1 96 0 130 0
                        H260
                        C245 28 239 60 207 78
                        C180 90 158 90 130 90Z
                    "
                />

                <path
                    className="fill-background/15"
                    d="
                        M55 12
                        C75 1 96 0 130 0
                        H260L254 12Z
                    "
                />

                <path
                    className={golden ? "fill-heading/10" : "fill-heading/30"}
                    d="
                        M0 90
                        C12 78 35 80 90 80
                        H205
                        C180 90 158 90 130 90Z
                    "
                />
            </svg>

            <Icon size={28} strokeWidth={1.6} className="shrink-0" />

            <span className="font-semibold leading-tight max-w-[110px] text-[14px]">{title}</span>
        </div>
    );
}

function SmallRibbon({ title }) {
    return (
        <div className="px-4 py-1.5 relative isolate flex min-h-[30px] w-full max-w-[165px] items-center justify-center">
            <svg aria-hidden="true" viewBox="0 0 180 36" preserveAspectRatio="none" className="inset-0 absolute -z-10 h-full w-full">
                <path
                    className="fill-primary"
                    d="
                        M0 0H180
                        L167 18L180 36
                        H0L13 18Z
                    "
                />

                <path className="fill-secondary/25" d="M0 0H180L175 7H5Z" />
            </svg>

            <span className="font-semibold text-background sm:text-[13px] text-[12px]">{title}</span>
        </div>
    );
}

const services = [
    {
        category: "Property Operations",
        icon: Megaphone,
        title: "Marketing",
        description: "We advertise our vacancies across multiple online platforms and conduct email campaigns to reach interested organizations.",
        route: "property-operations.marketing",
    },
    {
        category: "Property Operations",
        icon: PhoneCall,
        title: "Emergency Services",
        description: "We provide an emergency service line which connects to a professional representative 24 hours and 7 days a week.",
        route: "property-operations.emergency-services",
    },
    {
        category: "Property Operations",
        icon: Wrench,
        title: "Maintenance",
        description: "We conduct inspections upon move-in and move-out and ensure all maintenance issues are addressed in a timely manner.",
        route: "property-operations.maintenance",
    },

    {
        category: "Regulatory Compliance",
        icon: HandCoins,
        title: "Low Income Housing Tax Credit",
        description: "Tax incentive program for affordable housing investments",
        route: "regulatory-compliance.lihtc",
    },
    {
        category: "Regulatory Compliance",
        icon: BadgeDollarSign,
        title: "Housing Choice Voucher Program Section 8",
        description: "Program for assisting very low-income families, the elderly, and the disabled to afford decent, safe, and sanitary housing in the private market.",
        route: "regulatory-compliance.section-8",
    },
    {
        category: "Regulatory Compliance",
        icon: House,
        title: "Home Funds",
        description:
            "Grants to States to implement local housing strategies designed to increase homeownership and affordable housing opportunities for low and very low-income Americans.",
        route: "regulatory-compliance.home-funds",
    },
];

function ServiceCardArtwork() {
    return (
        <>
            <svg aria-hidden="true" viewBox="0 0 150 100" className="right-0 top-0 h-24 w-36 pointer-events-none absolute" fill="none">
                <path className="fill-primary/20" d="M0 0H150V67C117 66 102 39 65 35C33 31 12 19 0 0Z" />
                <path className="fill-primary/20" d="M76 0H150V100C110 98 87 75 79 48C74 30 76 15 76 0Z" />
            </svg>

            <svg aria-hidden="true" viewBox="0 0 360 60" preserveAspectRatio="none" className="inset-x-0 bottom-0 pointer-events-none absolute h-[42px] w-full">
                <path className="fill-secondary" d="M0 28C70 -12 125 29 185 44S305 47 360 20V60H0Z" />
                <path className="fill-primary" d="M0 42C76 2 124 38 192 49S310 43 360 24V60H0Z" />
                <path className="fill-background/15" d="M190 49C260 55 319 39 360 24V60H190Z" />
            </svg>
        </>
    );
}

function ServiceCard({ item }) {
    const { category, icon: Icon, title, description } = item;

    return (
        <article className="group border-primary/5 bg-white p-6 pb-14 sm:p-7 sm:pb-14 hover:-translate-y-1 hover:shadow-lg relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-[26px] border shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] transition-all duration-300">
            <ServiceCardArtwork />

            <div className="relative z-10 flex flex-1 flex-col items-start">
                <span className="size-14 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background grid shrink-0 place-items-center rounded-[14px] transition-colors duration-300">
                    <Icon size={28} strokeWidth={1.6} />
                </span>

                <span className="mt-3 font-semibold tracking-wide text-primary/80 text-[11px] uppercase">{category}</span>
                <h3 className="mt-2 font-serif font-bold tracking-tight text-heading sm:text-[28px] max-w-[270px] text-[25px] leading-[1.08]">{title}</h3>

                <span aria-hidden="true" className="mt-3 w-16 bg-secondary h-[2px] rounded-full" />

                <p className="mt-4 text-text sm:text-[14px] max-w-[260px] flex-1 text-[13px] leading-[1.65]">{description}</p>

                <div className="mt-5 flex w-full justify-end">
                    <Link
                        href={route(item.route)}
                        aria-label={`Learn more about ${title}`}
                        className="min-h-10 gap-2 bg-primary px-5 py-2 font-semibold text-background hover:bg-heading focus-visible:outline-primary inline-flex w-fit items-center justify-center rounded-full text-[12px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]">
                        Learn More
                        <ArrowUpRight size={15} strokeWidth={1.8} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

function ServicesSection() {
    return (
        <section className="bg-background/50 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <SectionTitle title="Our Services" description="Professional property operations and regulatory compliance support for well-managed residential communities." />
                <div className="gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6 grid grid-cols-1 items-stretch">
                    {services.map((item) => (
                        <ServiceCard key={item.title} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function Body() {
    return (
        <div className="bg-white font-sans text-text relative isolate overflow-hidden">
            <section className="bg-background px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-16 relative isolate overflow-hidden">
                <div className="max-w-7xl relative mx-auto">
                    <SectionTitle title="Why Choose Us" description={`A comfortable, connected, and convenient place to call home with ${APP_CONFIG.APPNAME}.`} />

                    <div className="gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6 grid grid-cols-1 items-stretch">
                        {reasons.map((item, index) => (
                            <ReasonCard key={item.title} item={item} index={index} />
                        ))}
                    </div>

                    <DistanceRibbon />
                </div>
            </section>

            <ServicesSection />
            <section className="bg-background px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
                <div className="max-w-7xl relative mx-auto">
                    <SectionTitle title="Amenities" description="Thoughtful features inside your home and throughout the community." />

                    <div className="gap-5 lg:grid-cols-1 xl:gap-6 grid grid-cols-1 items-stretch">
                        {amenities.map((item, index) => (
                            <AmenityCard key={item.title} item={item} reverse={index % 2 === 1} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-background/50 px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14 relative isolate overflow-hidden">
                <div className="max-w-7xl gap-9 border-primary/10 bg-white px-6 py-9 shadow-sm sm:px-9 sm:py-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:px-12 lg:py-12 xl:px-14 relative isolate mx-auto grid grid-cols-1 items-center overflow-hidden rounded-[35px] border">
                    <div className="lg:border-r lg:border-primary/30 lg:pr-10 relative">
                        <h2 className="font-serif font-bold tracking-tight text-heading sm:text-[45px] lg:text-[49px] xl:text-[54px] text-[37px] leading-[1.02] italic">
                            Ready to Find
                            <span className="block"> Your Next Home?</span>
                        </h2>

                        <DiamondLine className="my-4" />

                        <p className="text-text max-w-[440px] text-[14px] leading-[1.8]">
                            Discover a comfortable, well-located apartment community with the features, convenience, and value you're looking for at {APP_CONFIG.APPNAME}.
                        </p>
                    </div>

                    <div>
                        <div className="gap-6 sm:grid-cols-3 sm:gap-4 grid grid-cols-1">
                            {ctaValues.map(([Icon, title, description]) => (
                                <div
                                    key={title}
                                    className="rounded-2xl border-primary/10 bg-white p-3 relative isolate flex flex-col items-center overflow-hidden border text-center">
                                    <Icon size={36} strokeWidth={1.5} className="mb-3 text-primary" />

                                    <SmallRibbon title={title} />

                                    <p className="mt-3 leading-relaxed text-text max-w-[165px] text-[12px]">{description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 gap-3 sm:flex-row sm:gap-4 flex flex-col justify-center">
                            <Link href={APP_CONFIG.CONTACT_URL} className={` ${primaryButton} sm:min-w-0`}>
                                <CalendarDays size={19} />
                                Schedule a Tour
                            </Link>

                            <Link href={APP_CONFIG.CONTACT_URL} className={` ${outlineButton} sm:min-w-[170px]`}>
                                <Mail size={19} />
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
