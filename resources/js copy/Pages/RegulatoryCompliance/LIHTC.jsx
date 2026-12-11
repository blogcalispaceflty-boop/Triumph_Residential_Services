import { Head } from "@inertiajs/react";
import PageHero from "@/Components/PageHero";
import { Mail as HeroPrimaryIcon, ArrowDown as HeroSecondaryIcon } from "lucide-react";
import { ShieldCheck, FileText, ChartNoAxesCombined, House, UsersRound, Wallet, Briefcase, CalendarDays } from "lucide-react";
import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";
const HERO = {
    title: "Low Income Housing Tax Credit",
    subtitle: "Affordable Housing",
    description: "Building affordable housing communities across America. Learn how LIHTC creates opportunities for low-income families and individuals.",
    image: "Home0.webp",
    icon: ShieldCheck,
    primaryButton: {
        show: true,
        icon: ShieldCheck,
        label: "Compliance Programs",
        href: APP_CONFIG.RegulatoryCompliance || "/regulatory-compliance",
    },
    secondaryButton: {
        show: true,
        icon: HeroSecondaryIcon,
        label: "Explore Details",
        href: "#service-content",
    },
};

const origin = APP_CONFIG.ORIGIN || "";
const cards = [
    {
        title: "Low Income Housing Tax Credit",
        description:
            "The Low Income Housing Tax Credit (LIHTC) application is an important tool to address the affordable housing crisis in the United States. Established under the Tax Reform Act of 1986, the LIHTC encourages non-public developers to invest in the construction and rehabilitation of affordable housing for low-income individuals and households. By providing a dollar-for-dollar reduction in federal tax liability, this system effectively encouraged the development of hundreds of low-cost housing units across the country. With A., making home ownership and stable living conditions more within reach for those who need it.",
        badge: "Affordable Housing",
        icon: ShieldCheck,
        features: [
            [ShieldCheck, "Affordable Housing", "Support lower-income households"],
            [FileText, "Tax Incentives", "Encourage developer investment"],
            [ChartNoAxesCombined, "Rehabilitation", "Improve rental housing"],
            [House, "Housing Stability", "Expand access to homes"],
        ],
    },
    {
        title: "How It Works?",
        description:
            "Under the LIHTC software, developers who create or rehabilitate rental housing that meets unique standards can receive a tax credit for 10 years. These credits are allocated to states, who then distribute them to developers through an aggressive software system. To qualify for the loan, projects must meet positive income and rent restrictions to ensure they remain affordable to low-income tenants.",
        badge: "Affordable Housing",
        icon: FileText,
        features: [
            [FileText, "Tax Credits", "Support qualifying development"],
            [ChartNoAxesCombined, "State Allocation", "Distribute credits to projects"],
            [House, "Income Restrictions", "Target eligible households"],
            [UsersRound, "Rent Restrictions", "Support affordability"],
        ],
    },
    {
        title: "How It Works?",
        description:
            "The LIHTC is designed to serve families with incomes typically below 60% of the Area Median Income (AMI). Developers may also choose to target lower-income families, offering greater affordability in high-need areas. Additionally, the program allows for mixed-income properties, promoting community integration and diversity.",
        badge: "Affordable Housing",
        icon: ChartNoAxesCombined,
        features: [
            [ChartNoAxesCombined, "Income Targeting", "Focus on eligible families"],
            [House, "Area Median Income", "Use local income benchmarks"],
            [UsersRound, "Mixed-Income Housing", "Encourage integration"],
            [Wallet, "Greater Affordability", "Reach high-need areas"],
        ],
    },
    {
        title: "Increased supply of affordable housing",
        description:
            "LIHTC plays an important role in expanding the supply of less expensive housing in both urban and rural areas, drastically reducing the shortage of safe and affordable housing units.",
        badge: "Affordable Housing",
        icon: House,
        features: [
            [House, "Urban Housing", "Expand affordable supply"],
            [UsersRound, "Rural Housing", "Support housing access"],
            [Wallet, "Safe Homes", "Increase suitable options"],
            [Briefcase, "Housing Shortage", "Address supply gaps"],
        ],
    },
    {
        title: "Economic Development",
        description:
            "The software stimulates neighborhood economies by creating jobs in construction, property management and conservation. In addition, it improves network infrastructure by attracting citizens and businesses to revitalized neighborhoods.",
        badge: "Affordable Housing",
        icon: UsersRound,
        features: [
            [UsersRound, "Construction Jobs", "Support local employment"],
            [Wallet, "Property Management", "Create work opportunities"],
            [Briefcase, "Infrastructure", "Improve neighborhood resources"],
            [CalendarDays, "Revitalization", "Encourage local investment"],
        ],
    },
    {
        title: "Stable Living Environments",
        description:
            "By delivering low-cost housing alternatives, LIHTC enables low-income households to have access to the safe, strong, and great living environments necessary for their normal well-being and fulfillment.",
        badge: "Affordable Housing",
        icon: Wallet,
        features: [
            [Wallet, "Affordable Options", "Support lower-income households"],
            [Briefcase, "Safe Housing", "Promote suitable homes"],
            [CalendarDays, "Stable Living", "Support household stability"],
            [ShieldCheck, "Wellbeing", "Improve living conditions"],
        ],
    },
    {
        title: "Leverage private investment",
        description:
            "The tax credit model encourages non-public investment in lower-cost housing and allows developers to finance projects that might otherwise be unfeasible. This collaboration between the private and non-private sectors will maximize resources and increase housing alternatives.",
        badge: "Affordable Housing",
        icon: Briefcase,
        features: [
            [Briefcase, "Private Investment", "Encourage project financing"],
            [CalendarDays, "Public Partnership", "Combine sector resources"],
            [ShieldCheck, "Project Feasibility", "Support viable development"],
            [FileText, "Housing Alternatives", "Expand available options"],
        ],
    },
    {
        title: "Conclusion",
        description:
            "The Low Income Housing Tax Credit application is the cornerstone of affordable housing policy in the United States. By incentivizing the development of apartment buildings for low-income households, LIHTC is now not the most effective, it allows the basic requirement of affordable housing to be met, but it additionally empowers groups and helps financial growth. As we move forward, it is vital to protect and improve this app to ensure it continues to serve the many wishes of our groups and provide sustainable housing solutions for those who need it most.",
        badge: "Affordable Housing",
        icon: CalendarDays,
        features: [
            [CalendarDays, "Housing Policy", "Support affordability goals"],
            [ShieldCheck, "Rental Development", "Encourage apartment construction"],
            [FileText, "Community Growth", "Support economic development"],
            [ChartNoAxesCombined, "Sustainable Solutions", "Promote long-term access"],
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

function ServiceImage({ item, intro = false }) {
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
                            <item.icon size={15} strokeWidth={1.7} />

                            <span className="font-semibold text-[11px]">{item.badge}</span>
                        </>
                    ) : (
                        <>
                            <span className="font-bold text-[17px] leading-none">{item.number}</span>

                            <span className="h-4 bg-background/40 w-px" />

                            <span className="font-semibold tracking-wider text-[10px] uppercase">Service</span>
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

function ServiceCard({ item, reverse = false, intro = false }) {
    const Icon = item.icon;

    return (
        <article className="group border-primary/15 bg-white p-4 shadow-sm sm:p-5 lg:p-6 hover:shadow-lg relative isolate overflow-hidden rounded-[32px] border transition-shadow duration-300">
            <CardArtwork reverse={reverse} />

            <div
                className={`gap-6 lg:gap-9 xl:gap-11 relative grid grid-cols-1 items-stretch ${!item.image ? "lg:grid-cols-1" : reverse ? "lg:grid-cols-[1.15fr_0.85fr]" : "lg:grid-cols-[0.85fr_1.15fr]"} `}>
                {/* Image Area */}

                {item.image && (
                    <div className={`min-w-0 flex flex-col ${reverse ? "lg:order-2" : "lg:order-1"} `}>
                        <ServiceImage item={item} intro={intro} />
                    </div>
                )}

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
                            <span className="mb-1.5 font-bold text-primary/70 block text-[10px] tracking-[0.15em] uppercase">{item.badge}</span>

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

export default function Index() {
    return (
        <PublicLayout>
            <Head title="Low Income Housing Tax Credit" />
            <PageHero {...HERO} />
            <div id="service-content" className="scroll-mt-28" />
            <section className="bg-background px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
                <div className="max-w-7xl space-y-6 lg:space-y-8 mx-auto">
                    <ServiceCard item={cards[0]} />
                    <ServiceCard item={cards[1]} />
                    <ServiceCard item={cards[2]} />
                    <SectionTitle eyebrow={"Affordable Housing"} title={"Benefits of LIHTC"} />
                    <ServiceCard item={cards[3]} />
                    <ServiceCard item={cards[4]} />
                    <ServiceCard item={cards[5]} />
                    <ServiceCard item={cards[6]} />
                    <ServiceCard item={cards[7]} />
                </div>
            </section>
        </PublicLayout>
    );
}
