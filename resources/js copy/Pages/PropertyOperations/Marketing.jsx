import { Head } from "@inertiajs/react";
import PageHero from "@/Components/PageHero";
import { Mail as HeroPrimaryIcon, ArrowDown as HeroSecondaryIcon } from "lucide-react";

import {
    Megaphone,
    House,
    Building2,
    Search,
    KeyRound,
    Store,
    Target,
    Eye,
    Globe,
    ListChecks,
    Camera,
    Video,
    TrendingUp,
    UsersRound,
    ShieldCheck,
    MapPin,
    FileText,
    Monitor,
    Clock,
    LayoutGrid,
    ChartNoAxesCombined,
    MessageCircle,
} from "lucide-react";

import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";

const HERO = {
    title: "Marketing Intelligence",
    subtitle: "Real Estate Insights",
    description: "Discover property marketing platforms and strategies to maximize the visibility of your real estate listings.",
    image: "Home0.webp",
    icon: Building2,
    primaryButton: {
        show: true,
        icon: Building2,
        label: "Property Services",
        href: APP_CONFIG.PROPERTYOPERATION || "/property-operations",
    },
    secondaryButton: {
        show: true,
        icon: HeroSecondaryIcon,
        label: "Explore Details",
        href: "#service-content",
    },
};

const origin = (APP_CONFIG.ORIGIN || "").replace(/\/+$/, "");

const serviceImage = (name) => `${origin}/images/services/web/${name}`;

const introduction = {
    icon: Megaphone,
    title: "Marketing for Real Estate Properties",
    image: serviceImage("M Marketing for Real Estate Properties.webp"),
    imageAlt: "Real estate housing brokerage and property marketing",
    description:
        "In today’s aggressive real estate market, having a robust and well-rounded advertising technique is critical to fulfillment. Whether you are promoting, renting or managing homes, reaching the right target audience at the right time is essential. Effective advertising that isn’t the maximum adept will allow you to uncover your house’s top talents, but will additionally ensure that it makes the group proud. By utilizing many online systems, you can target customers or renters who are actively looking for homes or residences. Here is a breakdown of some of the most prominent advertising systems that can help maximize the visibility of your real estate listings.",
    features: [
        [Target, "Target Audience", "Reach relevant buyers and renters."],
        [Eye, "Property Visibility", "Showcase key property features."],
        [Globe, "Digital Marketing", "Advertise across online platforms."],
        [ListChecks, "Effective Listings", "Promote homes to active prospects."],
    ],
};
const platforms = [
    {
        number: "01",
        icon: House,
        title: "Zillow",
        image: serviceImage("M Zillow.webp"),
        imageAlt: "Zillow real estate marketing platform",
        description:
            "Zillow stands as one of the leading real estate platforms globally, drawing in hundreds of thousands of customers each month. It serves as a hub for buyers, sellers, and renters. When you list your property on Zillow, you can highlight your home or rental unit with stunning images, digital tours, and precise descriptions. Zillow also offers premium services to promote your listings, ensuring they gain higher visibility in search results. With its vast reach, the platform becomes a powerful tool for real estate advertising and marketing.",
        features: [
            [House, "Property Listings", "Connect with buyers and renters."],
            [Video, "Digital Tours", "Showcase homes with virtual tours."],
            // [TrendingUp, "Premium Promotion", "Improve listing visibility."],
            // [UsersRound, "Wide Reach", "Reach a broad property audience."],
        ],
    },
    {
        number: "02",
        icon: KeyRound,
        title: "AffordableHousing.com",
        image: serviceImage("M AffordableHousing.webp"),
        imageAlt: "AffordableHousing.com housing platform",
        description:
            "AffordableHousing.com specializes in affordable housing and connects property managers and landlords with tenants seeking low-income housing solutions. This platform is ideal for advertising and marketing properties that participate in government housing programs, including Section 8. It enables landlords to post detailed information about their properties while helping potential tenants find affordable housing options in their area.",
        features: [
            [House, "Affordable Housing", "Connect with low-income housing seekers."],
            [FileText, "Detailed Listings", "Share useful property information."],
            // [ShieldCheck, "Section 8 Housing", "Advertise participating properties."],
            // [MapPin, "Local Housing", "Help tenants find nearby options."],
        ],
    },
    {
        number: "03",
        icon: Search,
        title: "Craigslist",
        image: serviceImage("M Craigslist.webp"),
        imageAlt: "Craigslist property listing platform",
        description:
            "Craigslist continues to be a popular paid platform for real estate listings, especially rentals. Its simple interface lets users post listings directly in their local area, helping them attract nearby potential renters or customers. While Craigslist lacks the sophisticated tools of other systems, it remains highly effective for quickly reaching a nearby target audience.",
        features: [
            [MapPin, "Local Reach", "Connect with nearby prospects."],
            // [Monitor, "Simple Interface", "Post listings with ease."],
            // [House, "Rental Listings", "Advertise available rental homes."],
            [Clock, "Quick Exposure", "Reach local audiences quickly."],
        ],
    },
    {
        number: "04",
        icon: Building2,
        title: "Apartments.com",
        image: serviceImage("M Apartments.webp"),
        imageAlt: "Apartments.com rental marketing platform",
        description:
            "Focused exclusively on apartment residences, Apartments.com relies on helpful resources to assist renters in finding their next home. It delivers accurate listings with professional photos, floor plans, and community information, helping renters make informed decisions easily. Apartments.com gives landlords and property managers access to extensive advertising tools and marketing insights, along with detailed reports on overall listing performance.",
        features: [
            [Building2, "Apartment Listings", "Showcase apartment residences."],
            [LayoutGrid, "Floor Plans", "Share layouts and community details."],
            // [ChartNoAxesCombined, "Marketing Insights", "Review listing performance reports."],
            // [Camera, "Professional Photos", "Present homes with clear visuals."],
        ],
    },
    {
        number: "05",
        icon: Store,
        title: "Facebook Marketplace",
        image: serviceImage("M Facebook Marketplace.webp"),
        imageAlt: "Facebook Marketplace property advertising platform",
        description:
            "Facebook Marketplace is increasingly popular for real estate marketing due to its large user base and local focus. Landlords and sellers can list homes in specific geographic areas and directly message potential tenants or buyers. Additionally, users can boost listings and expand their reach through paid advertising and marketing on the platform.",
        features: [
            [UsersRound, "Large Audience", "Reach a broad user base."],
            [MessageCircle, "Direct Messaging", "Connect with renters and buyers."],
            // [TrendingUp, "Paid Promotion", "Expand reach through advertising."],
            // [MapPin, "Local Targeting", "List homes in specific areas."],
        ],
    },
];

function DiamondLine({ className = "" }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 500 18"
            fill="none"
            stroke="currentColor"
            preserveAspectRatio="none"
            className={`text-primary/60 pointer-events-none h-[18px] w-full ${className} `}>
            <path d="M0 9H243 M257 9H500" strokeWidth="1" />

            <path d="M250 2L257 9L250 16L243 9Z" strokeWidth="1.3" />
        </svg>
    );
}

function CardArtwork({ reverse = false }) {
    return (
        <>
            {/* Top Corner Blob */}

            <svg
                aria-hidden="true"
                viewBox="0 0 280 220"
                fill="none"
                className={`-top-10 sm:h-[220px] sm:w-[280px] pointer-events-none absolute -z-10 h-[180px] w-[230px] ${reverse ? "-left-10 -scale-x-100" : "-right-10"} `}>
                <path
                    className="fill-primary/5"
                    d="
                        M280 0H40
                        C62 70 145 40 142 100
                        C140 160 240 150 280 220Z
                    "
                />

                <path
                    className="fill-accent/20"
                    d="
                        M280 0H130
                        C130 55 205 60 205 120
                        C205 165 260 170 280 190Z
                    "
                />

                <path
                    className="stroke-primary/15"
                    strokeWidth="1.5"
                    d="
                        M90 0
                        C100 75 170 60 170 120
                        S245 170 280 205
                    "
                />
            </svg>

            {/* Bottom Corner Blob */}

            <svg
                aria-hidden="true"
                viewBox="0 0 280 120"
                preserveAspectRatio="none"
                fill="none"
                className={`bottom-0 sm:h-[110px] sm:w-[280px] pointer-events-none absolute -z-10 h-[90px] w-[230px] ${reverse ? "right-0 -scale-x-100" : "left-0"} `}>
                <path
                    className="fill-accent/20"
                    d="
                        M0 0
                        C50 35 80 28 115 65
                        S210 95 280 120H0Z
                    "
                />

                <path
                    className="fill-primary/5"
                    d="
                        M0 35
                        C60 75 120 60 165 95
                        S240 110 260 120H0Z
                    "
                />

                <path
                    className="stroke-secondary/25"
                    strokeWidth="1.5"
                    d="
                        M0 20
                        C60 50 95 42 145 80
                        S235 110 280 120
                    "
                />
            </svg>
        </>
    );
}

function SectionTitle({ eyebrow, title, description, main = false }) {
    const Heading = main ? "h1" : "h2";

    return (
        <div className="mb-9 lg:mb-12 relative text-center">
            {/* Eyebrow */}

            <div className="mb-4 gap-3 flex items-center justify-center">
                <span className="w-8 bg-secondary h-px" />

                <span className="font-bold text-primary text-[11px] tracking-[0.20em] uppercase">{eyebrow}</span>

                <span className="w-8 bg-secondary h-px" />
            </div>

            {/* Main Heading */}

            <div className="gap-5 flex items-center justify-center">
                <span className="w-16 bg-primary/30 sm:block lg:w-24 hidden h-px shrink-0" />

                <Heading className="font-serif font-bold tracking-tight text-heading sm:text-[44px] lg:text-[52px] text-[34px] leading-[1.15] italic">{title}</Heading>

                <span className="w-16 bg-primary/30 sm:block lg:w-24 hidden h-px shrink-0" />
            </div>

            <DiamondLine className="mt-3 mx-auto max-w-[400px]" />

            {description && <p className="mt-4 max-w-2xl text-text sm:text-[15px] mx-auto text-[14px] leading-[1.8]">{description}</p>}
        </div>
    );
}

function MarketingImage({ item, intro = false }) {
    return (
        <div className="group/image min-w-0 border-primary/50 bg-background p-2.5 sm:p-3 relative flex w-full flex-1 flex-col rounded-[27px] border">
            {/* Inner Image Container */}

            <div
                className={`border-primary/10 bg-white relative isolate flex-1 overflow-hidden rounded-[19px] border ${
                    intro ? "sm:min-h-[340px] lg:min-h-[430px] min-h-[260px]" : "sm:min-h-[280px] lg:min-h-[320px] min-h-[220px]"
                } `}>
                <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading={intro ? "eager" : "lazy"}
                    className="inset-0 absolute h-full w-full object-cover object-center transition-transform duration-700 group-hover/image:scale-[1.035]"
                />

                {/* Decorative Top Corner */}

                <svg aria-hidden="true" viewBox="0 0 140 140" fill="none" className="right-0 top-0 h-24 w-24 sm:h-28 sm:w-28 pointer-events-none absolute">
                    <path
                        className="fill-secondary"
                        d="
                            M140 0H45
                            C60 28 95 30 108 65
                            S127 110 140 140Z
                        "
                    />

                    <path
                        className="fill-primary"
                        d="
                            M140 0H70
                            C80 25 115 35 123 65
                            S132 100 140 110Z
                        "
                    />

                    <path
                        className="stroke-background/80"
                        strokeWidth="1.5"
                        d="
                            M60 0
                            C75 28 108 35 116 66
                            S132 115 140 125
                        "
                    />
                </svg>

                {/* Number Badge */}

                <div className="left-4 top-4 gap-2 border-background/70 bg-primary px-4 py-2 text-background shadow-sm absolute flex items-center rounded-full border">
                    {intro ? (
                        <>
                            <Megaphone size={15} strokeWidth={1.7} />

                            <span className="font-semibold text-[11px]">Property Marketing</span>
                        </>
                    ) : (
                        <>
                            <span className="font-bold text-[17px] leading-none">{item.number}</span>

                            <span className="h-4 bg-background/40 w-px" />

                            <span className="font-semibold tracking-wider text-[10px] uppercase">Platform</span>
                        </>
                    )}
                </div>

                {/* Bottom Image Corner */}

                <svg
                    aria-hidden="true"
                    viewBox="0 0 220 75"
                    preserveAspectRatio="none"
                    fill="none"
                    className="bottom-0 left-0 h-14 w-40 sm:h-[65px] sm:w-48 pointer-events-none absolute">
                    <path
                        className="fill-secondary"
                        d="
                            M0 0
                            C60 40 80 35 130 55
                            S185 70 220 75H0Z
                        "
                    />

                    <path
                        className="fill-primary"
                        d="
                            M0 20
                            C50 55 95 45 145 68
                            L190 75H0Z
                        "
                    />

                    <path
                        className="stroke-background/80"
                        strokeWidth="1.5"
                        d="
                            M0 10
                            C60 45 85 40 130 60
                            S185 72 220 75
                        "
                    />
                </svg>
            </div>
        </div>
    );
}
function FeatureCard({ feature }) {
    const [Icon, title, description] = feature;

    return (
        <div className="group/feature min-w-0 gap-3 border-primary/10 bg-background/70 p-3 hover:border-primary/30 hover:bg-background hover:shadow-sm relative isolate flex min-h-[90px] items-start overflow-hidden rounded-[15px] border transition-all duration-300">
            <svg aria-hidden="true" viewBox="0 0 100 80" fill="none" className="right-0 top-0 h-16 w-20 pointer-events-none absolute -z-10">
                <path className="fill-accent/25" d="M100 0H0C30 15 45 55 100 80Z" />
                <path className="fill-primary/5" d="M100 0H35C55 20 72 30 100 50Z" />
            </svg>
            <span className="size-10 rounded-xl bg-primary/10 text-primary group-hover/feature:bg-primary group-hover/feature:text-background grid shrink-0 place-items-center transition-colors duration-300">
                <Icon size={21} strokeWidth={1.7} />
            </span>
            <div className="min-w-0">
                <h4 className="font-bold leading-snug text-heading text-[13px]">{title}</h4>
                <p className="mt-1 leading-relaxed text-text text-[12px]">{description}</p>
            </div>
        </div>
    );
}

function MarketingCard({ item, reverse = false, intro = false }) {
    const Icon = item.icon;

    return (
        <article className="group border-primary/15 bg-white p-4 shadow-sm sm:p-5 lg:p-6 hover:shadow-lg relative isolate overflow-hidden rounded-[32px] border transition-shadow duration-300">
            <CardArtwork reverse={reverse} />

            <div className={`gap-6 lg:gap-9 xl:gap-11 relative grid grid-cols-1 items-stretch ${reverse ? "lg:grid-cols-[1.15fr_0.85fr]" : "lg:grid-cols-[0.85fr_1.15fr]"} `}>
                {/* Image Area */}

                <div className={`min-w-0 flex flex-col ${reverse ? "lg:order-2" : "lg:order-1"} `}>
                    <MarketingImage item={item} intro={intro} />
                </div>

                {/* Content Area */}

                <div className={`min-w-0 px-1 py-3 sm:px-3 sm:py-5 lg:px-2 lg:py-5 xl:px-4 relative flex flex-col justify-center ${reverse ? "lg:order-1" : "lg:order-2"} `}>
                    {/* Icon And Heading */}

                    <div className="gap-4 flex items-center">
                        {/* Icon With Decorative SVG */}

                        <div className="text-background sm:size-[68px] relative isolate grid size-[60px] shrink-0 place-items-center">
                            <svg aria-hidden="true" viewBox="0 0 80 80" fill="none" className="inset-0 pointer-events-none absolute -z-10 h-full w-full">
                                <rect x="0" y="0" width="80" height="80" rx="22" className="fill-secondary" />

                                <path
                                    className="fill-primary"
                                    d="
                                        M20 0H60
                                        Q80 0 80 20
                                        V42
                                        C65 50 64 73 42 76
                                        H20
                                        Q0 76 0 56
                                        V20
                                        Q0 0 20 0Z
                                    "
                                />

                                <path
                                    className="stroke-background/40"
                                    strokeWidth="1.2"
                                    d="
                                        M80 44
                                        C65 53 66 76 42 79
                                    "
                                />
                            </svg>

                            <Icon strokeWidth={1.6} className="sm:size-[34px] size-[30px] transition-transform duration-300 group-hover:scale-110" />
                        </div>

                        {/* Heading */}

                        <div className="min-w-0">
                            <span className="mb-1.5 font-bold text-primary/70 block text-[10px] tracking-[0.15em] uppercase">
                                {intro ? "Real Estate Insights" : "Marketing Platform"}
                            </span>

                            <h3 className="font-serif font-bold tracking-tight text-heading sm:text-[29px] xl:text-[34px] text-[25px] leading-[1.15] break-words">{item.title}</h3>
                        </div>
                    </div>

                    {/* Diamond Divider */}

                    <DiamondLine className="my-5" />

                    {/* Original Paragraph */}

                    <p className="text-text sm:text-[15px] sm:leading-[1.9] text-left text-[14px] leading-[1.9]">{item.description}</p>

                    {/* Related Feature Cards */}
                    <div className="mt-6 gap-3 sm:grid-cols-2 lg:mt-7 grid grid-cols-1">
                        {item.features.map((feature) => (
                            <FeatureCard key={feature[1]} feature={feature} />
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}

function MarketingIntroduction() {
    return (
        <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
            <div className="max-w-7xl relative mx-auto">
                <SectionTitle eyebrow="Real Estate Insights" title="Marketing Intelligence" main />

                <MarketingCard item={introduction} intro />
            </div>
        </section>
    );
}

function MarketingPlatforms() {
    return (
        <section id="marketing-platforms" className="scroll-mt-28 bg-background/50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
            <div className="max-w-7xl relative mx-auto">
                {/* Section Heading */}

                <SectionTitle eyebrow="Digital Property Marketing" title="Major Real Estate Marketing Platforms" />

                {/* Alternating Cards */}

                <div className="space-y-6 lg:space-y-8">
                    {platforms.map((item, index) => (
                        <MarketingCard key={item.number} item={item} reverse={index % 2 !== 0} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function Index() {
    return (
        <PublicLayout>
            <Head title="Property Marketing" />
            <PageHero {...HERO} />
            <div id="service-content" className="scroll-mt-28" />

            <div className="bg-white font-sans text-text relative isolate overflow-hidden">
                <MarketingIntroduction />

                <MarketingPlatforms />
            </div>
        </PublicLayout>
    );
}
