import { Link } from "@inertiajs/react";
import {
    WashingMachine,
    Wifi,
    Recycle,
    CigaretteOff,
    PawPrint,
    Headset,
    CookingPot,
    Heater,
    Utensils,
    PanelsTopLeft,
    Sun,
    MapPin,
    Mountain,
    Trees,
    ShoppingBag,
    GraduationCap,
    CarFront,
    House,
    ArrowRight,
    Leaf,
    Building2,
    Home,
    ArrowUpRight,
} from "lucide-react";

import APP_CONFIG from "@/Pages/Config";
import { SEO } from "@/Components/PropertyUI";

const origin = APP_CONFIG.ORIGIN || "";
const imagePath = `${origin}/images/hero`;

const community = [
    {
        icon: Recycle,
        title: "Recycling",
        description: "Eco-friendly recycling options to keep our community clean.",
        highlight: "Responsible Living",
    },
    {
        icon: CigaretteOff,
        title: "Smoke Free",
        description: "A cleaner, healthier living environment for residents.",
        highlight: "Cleaner Living",
    },
    {
        icon: Wifi,
        title: "High-Speed Internet",
        description: "Stay connected for work, school, and entertainment.",
        highlight: "Stay Connected",
    },
    {
        icon: Wifi,
        title: "Wi-Fi",
        description: "Enjoy convenient wireless internet connectivity.",
        highlight: "Everyday Access",
    },
    // {
    //     icon: PawPrint,
    //     title: "Pet Information",
    //     description: "Contact our leasing team for details about pet policies.",
    //     highlight: "Ask Our Team",
    // },
    // {
    //     icon: Headset,
    //     title: "Resident Support",
    //     description: "Connect with our leasing team for assistance with your needs.",
    //     highlight: "Here to Help",
    // },
];

const apartment = [
    {
        icon: WashingMachine,
        title: "Washer/Dryer",
        description: "In-home laundry features for everyday convenience.",
        highlight: "Daily Convenience",
    },
    {
        icon: Heater,
        title: "Heating",
        description: "Stay comfortable on cooler days with reliable heating.",
        highlight: "Home Comfort",
    },
    {
        icon: Utensils,
        title: "Kitchen",
        description: "A functional kitchen with space for everyday cooking.",
        highlight: "Practical Spaces",
    },
    {
        icon: CookingPot,
        title: "Oven",
        description: "A convenient oven for preparing your favorite meals.",
        highlight: "Home Cooking",
    },
    {
        icon: PanelsTopLeft,
        title: "Spacious Layouts",
        description: "Practical floor plans designed for comfortable living.",
        highlight: "Room to Live",
    },
    {
        icon: Sun,
        title: "Natural Light",
        description: "Inviting apartment spaces for comfortable everyday living.",
        highlight: "Welcoming Spaces",
    },
];

const lifestyles = [
    {
        icon: MapPin,
        title: "Antelope Valley Lifestyle",
        description: "Experience the beauty of the Antelope Valley, with stunning mountain scenery, open spaces, and opportunities to enjoy outdoor living.",
        image: `${imagePath}/Home.webp`,
        points: [
            [Mountain, "Mountain Views"],
            [Trees, "Outdoor Recreation"],
        ],
    },
    {
        icon: ShoppingBag,
        title: "Everyday Convenience",
        description: "Enjoy nearby shopping, schools, healthcare, and transportation options, making daily life easy and connected.",
        image: `${imagePath}/Home1.webp`,
        points: [
            [GraduationCap, "Schools Nearby"],
            [CarFront, "Easy Transportation"],
        ],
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

function BotanicalLeaf({ className = "", golden = false }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 180 200" className={`pointer-events-none ${golden ? "text-accent/70" : "text-secondary/70"} ${className} `}>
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

function SectionArtwork({ className = "", topLeft = true, topRight = true, bottomLeft = true, bottomRight = true }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 1440 420" preserveAspectRatio="none" className={`inset-0 pointer-events-none absolute -z-10 h-full w-full ${className} `}>
            {topLeft && (
                <>
                    <path
                        className="fill-secondary/40"
                        d="
                            M0 0H440
                            C340 25 265 80 170 52
                            C90 28 55 95 0 115Z
                        "
                    />

                    <path
                        className="fill-accent/20"
                        d="
                            M0 0H310
                            C240 20 190 45 120 30
                            C65 20 25 55 0 70Z
                        "
                    />
                </>
            )}

            {topRight && (
                <>
                    <path
                        className="fill-secondary/45"
                        d="
                            M1440 0H1030
                            C1135 15 1180 95 1280 65
                            C1350 42 1410 80 1440 135Z
                        "
                    />

                    <path
                        className="fill-accent/15"
                        d="
                            M1440 0H1160
                            C1240 15 1280 50 1350 35
                            C1390 30 1420 60 1440 80Z
                        "
                    />
                </>
            )}

            {bottomLeft && (
                <>
                    <path
                        className="fill-secondary/35"
                        d="
                            M0 420V260
                            C70 255 115 335 200 320
                            C305 300 360 385 455 420Z
                        "
                    />

                    <path
                        className="fill-accent/20"
                        d="
                            M0 420V335
                            C90 310 155 385 230 365
                            C300 350 335 400 380 420Z
                        "
                    />
                </>
            )}

            {bottomRight && (
                <>
                    <path
                        className="fill-secondary/45"
                        d="
                            M1440 420H990
                            C1100 400 1160 300 1260 325
                            C1345 347 1400 270 1440 245Z
                        "
                    />

                    <path
                        className="fill-accent/20"
                        d="
                            M1440 420H1110
                            C1190 405 1230 355 1310 370
                            C1370 380 1410 330 1440 315Z
                        "
                    />
                </>
            )}
        </svg>
    );
}

function SectionBadge({ children }) {
    return (
        <div className="gap-2 bg-primary px-5 py-2 text-background shadow-sm inline-flex min-h-[32px] items-center justify-center rounded-full">
            <Leaf size={16} strokeWidth={1.5} />

            <span className="font-semibold sm:text-[11px] text-[10px] tracking-[0.16em] uppercase">{children}</span>
        </div>
    );
}

function SectionTitle({ title, description, leaf = false }) {
    return (
        <div className="mb-8 lg:mb-10 relative text-center">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="mb-2 h-3 w-3 mx-auto">
                <path className="fill-primary/70" d="M8 0L16 8L8 16L0 8Z" />
            </svg>

            <div className="gap-4 sm:gap-6 flex items-center justify-center">
                <span className="w-20 bg-primary/40 sm:block lg:w-28 hidden h-px" />

                <h2 className="font-serif font-bold leading-tight tracking-tight text-heading sm:text-[40px] lg:text-[46px] text-[32px] italic">{title}</h2>

                <span className="w-20 bg-primary/40 sm:block lg:w-28 hidden h-px" />
            </div>

            <p className="mt-3 max-w-2xl leading-relaxed text-text sm:text-[14px] mx-auto text-[13px]">{description}</p>
        </div>
    );
}

function CurveCardArtwork({ icon: Icon, topRight = true, bottomRight = true }) {
    return (
        <>
            {topRight && (
                <>
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 160 180"
                        preserveAspectRatio="none"
                        className="right-0 top-0 sm:h-[142px] sm:w-[120px] pointer-events-none absolute h-[126px] w-[106px]">
                        <path className="fill-secondary" d="M0 0H160V165C105 150 88 112 70 70C52 28 26 8 0 0Z" />

                        <path className="fill-primary" d="M22 0H160V165C115 155 93 123 79 77C64 33 46 9 22 0Z" />

                        <path className="stroke-background" fill="none" strokeWidth="4" d="M70 70C88 112 105 150 160 165" />
                    </svg>

                    {Icon && (
                        <div className="text-background sm:right-[15px] sm:top-[23px] sm:size-[52px] pointer-events-none absolute top-[19px] right-[12px] grid size-[45px] place-items-center">
                            <Icon aria-hidden="true" strokeWidth={1.65} className="sm:size-[34px] size-[29px] transition-transform duration-300 group-hover:scale-110" />
                        </div>
                    )}
                </>
            )}

            {bottomRight && (
                <svg aria-hidden="true" viewBox="0 0 320 80" preserveAspectRatio="none" className="bottom-0 right-0 pointer-events-none absolute h-[46px] w-[58%]">
                    <path className="fill-accent/20" d="M0 80C110 75 200 50 320 0V80Z" />

                    <path className="fill-secondary" d="M0 80C130 74 230 42 320 5V80Z" />

                    <path className="fill-primary" d="M90 80C195 72 265 44 320 30V80Z" />
                </svg>
            )}
        </>
    );
}

function FeatureCard({ item, compact = false, topRight = true, bottomRight = true }) {
    return (
        <article
            className={`group min-w-0 border-primary/10 bg-white shadow-sm hover:-translate-y-1 hover:border-primary/25 hover:shadow-md relative isolate flex h-full flex-col overflow-hidden rounded-[22px] border transition-all duration-300 ${compact ? "p-4 sm:p-5 min-h-[220px]" : "p-4 min-h-[210px]"}`}>
            <CurveCardArtwork icon={item.icon} topRight={topRight} bottomRight={bottomRight} />
            <div className="min-w-0 sm:pr-[98px] relative z-10 pr-[87px]">
                <div className="border-secondary pl-3 border-l-[3px]">
                    <h3 className="font-serif font-bold text-heading sm:text-[22px] text-[20px] leading-[1.15] break-words">{item.title}</h3>
                    <p className="mt-2 text-text sm:text-[13px] text-[12px] leading-[1.65]">{item.description}</p>
                </div>
            </div>
            <div className="pb-3 pt-5 relative z-10 mt-auto">
                <div className="gap-3 bg-secondary px-3.5 py-2 text-background group-hover:bg-primary inline-flex min-h-[34px] max-w-full items-center rounded-full transition-colors duration-300">
                    <span className="font-semibold leading-tight text-[11px]">{item.highlight}</span>
                    <ArrowRight aria-hidden="true" size={15} strokeWidth={1.8} className="group-hover:translate-x-0.5 shrink-0 transition-transform duration-300" />
                </div>
            </div>
        </article>
    );
}

function CommunityImage() {
    return (
        <div className="min-w-0 pb-4 pl-4 pt-5 sm:pl-6 sm:pt-6 lg:h-full relative isolate">
            <div aria-hidden="true" className="left-0 top-0 bg-secondary sm:rounded-t-[230px] absolute -z-10 h-[94%] w-[90%] rounded-t-[180px] rounded-b-[30px]" />

            <div className="group border-background bg-background shadow-md sm:h-[440px] sm:rounded-t-[210px] lg:h-full lg:min-h-[460px] relative h-[340px] overflow-hidden rounded-t-[160px] rounded-b-[28px] border-[4px]">
                <img
                    src={`${imagePath}/Home2.webp`}
                    alt="Parkglen Apartments community courtyard"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
            </div>
        </div>
    );
}

function CommunitySection() {
    return (
        <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
            <div className="max-w-7xl bg-white p-4 rounded-3xl gap-8 lg:grid-cols-2 lg:gap-10 relative mx-auto grid items-stretch">
                <CommunityImage />

                <div className="min-w-0">
                    <SectionBadge>Community</SectionBadge>

                    <h2 className="mt-3 font-serif font-bold leading-tight tracking-tight text-heading sm:text-[42px] lg:text-[46px] text-[34px] italic">Community Amenities</h2>

                    <p className="mt-3 max-w-3xl text-text sm:text-[15px] text-[14px] leading-[1.75]">
                        Enjoy a well-maintained community with convenient amenities designed to support a comfortable, connected, and welcoming lifestyle at Parkglen Apartments.
                    </p>

                    <DiamondLine className="my-4 max-w-[400px]" />

                    <div className="gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 xl:gap-4 grid grid-cols-1 items-stretch">
                        {community.map((item) => (
                            <FeatureCard key={item.title} item={item} topRight={true} bottomRight={false} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function ApartmentSection() {
    return (
        <section className="bg-background/50 px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 relative isolate overflow-hidden">
            <div className="max-w-7xl relative mx-auto">
                <SectionTitle title="Apartment Features" description="Thoughtful home features that bring comfort and convenience to your daily life." />

                <div className="gap-4 sm:grid-cols-2 lg:grid-cols-3 grid grid-cols-1 items-stretch">
                    {apartment.map((item) => (
                        <FeatureCard key={item.title} item={item} compact topRight={false} bottomRight={true} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function LifestylePoint({ item }) {
    const [Icon, label] = item;

    return (
        <div className="gap-3 border-accent/10 bg-secondary px-3 py-2 text-white hover:bg-secondary/20 flex min-h-[35px] items-center rounded-full border transition-colors duration-300">
            <Icon size={17} strokeWidth={1.6} className="shrink-0" />

            <span className="font-semibold leading-tight text-white text-[12px]">{label}</span>
        </div>
    );
}

function LifestyleImage({ image, title }) {
    return (
        <div className="min-w-0 border-primary/20 bg-accent/10 p-2 relative rounded-[25px] border">
            <div className="group sm:h-full sm:min-h-[280px] relative h-[250px] overflow-hidden rounded-[18px]">
                <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="inset-0 absolute h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
            </div>
        </div>
    );
}

function LifestyleCard({ item, index }) {
    const Icon = item.icon;

    return (
        <article className="min-w-0 gap-5 border-primary/10 bg-white p-4 shadow-sm hover:shadow-md sm:grid-cols-[1.1fr_1fr] xl:gap-5 relative isolate grid grid-cols-1 items-stretch overflow-hidden rounded-[28px] border transition-all duration-300">
            <LifestyleImage image={item.image} title={item.title} />

            <div className="min-w-0 py-2 flex flex-col">
                <div className="gap-3 flex items-start">
                    <Icon size={31} strokeWidth={1.5} className="text-primary shrink-0" />

                    <h3 className="font-serif font-bold text-heading xl:text-[26px] text-[24px] leading-[1.05]">{item.title}</h3>
                </div>

                <DiamondLine className="mb-3 mt-3" />

                <p className="text-text text-[13px] leading-[1.75]">{item.description}</p>

                <div className="space-y-2.5 pt-5 mt-auto">
                    {item.points.map((point) => (
                        <LifestylePoint key={point[1]} item={point} />
                    ))}
                </div>
            </div>
        </article>
    );
}

function LifestyleSection() {
    return (
        <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
            <div className="max-w-7xl relative mx-auto">
                <SectionTitle title="Lifestyle & Highlights" description="Live close to what matters most in Palmdale and the Antelope Valley." leaf />

                <div className="gap-6 lg:grid-cols-2 grid grid-cols-1 items-stretch">
                    {lifestyles.map((item, index) => (
                        <LifestyleCard key={item.title} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function CallToAction() {
    return (
        <>
            {" "}
            <section className="bg-background/50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 relative isolate overflow-hidden">
                <div className="max-w-7xl border-primary/10 bg-white shadow-sm relative isolate mx-auto overflow-hidden rounded-[24px] border">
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
                                Ready to Experience Parkglen?
                            </h2>

                            <span aria-hidden="true" className="mt-4 w-16 bg-secondary block h-[2px] rounded-full" />
                        </div>

                        <div className="relative">
                            <p className="text-text sm:text-[15px] lg:text-[16px] max-w-[480px] text-[14px] leading-[1.85]">
                                Discover comfortable living, convenient amenities, and a welcoming community at Parkglen Apartments in Palmdale.
                            </p>

                            <div className="mt-6 gap-3 sm:flex sm:flex-wrap grid grid-cols-2">
                                <Link
                                    href="/"
                                    className="group gap-2 border-primary bg-primary px-3 py-3 font-semibold text-background shadow-sm sm:px-5 sm:text-[12px] hover:-translate-y-0.5 hover:bg-heading hover:shadow-md inline-flex min-h-[46px] items-center justify-center rounded-full border text-[11px] transition-all duration-300 active:scale-[0.98]">
                                    <Home size={16} strokeWidth={1.8} className="shrink-0" />
                                    Back to Home
                                    <ArrowUpRight size={15} className="sm:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5 hidden shrink-0 transition-transform" />
                                </Link>

                                <Link
                                    href="/about"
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
        </>
    );
}

export default function Body() {
    return (
        <div className="bg-white font-sans text-text relative isolate overflow-hidden">
            <SEO
                title="Amenities & Apartment Features | Parkglen Apartments"
                path="/amenities"
                description="Explore apartment features and community amenities at Parkglen Apartments in Palmdale, California, including high-speed internet, heating, washer and dryer features, recycling and smoke-free living."
            />

            <CommunitySection />

            <ApartmentSection />

            <LifestyleSection />

            <CallToAction />
        </div>
    );
}
