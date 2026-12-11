import { Head } from "@inertiajs/react";
import PageHero from "@/Components/PageHero";
import { Mail as HeroPrimaryIcon, ArrowDown as HeroSecondaryIcon } from "lucide-react";
import { Building2, Briefcase, CalendarDays, ChartNoAxesCombined, CreditCard, FileText, House, Scale, Search, ShieldCheck, UsersRound, Wallet } from "lucide-react";
import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";

const HERO = {
    title: "Tenant Screening Services",
    subtitle: "Screening Services",
    description:
        "Ensure the right fit for your rental property with our comprehensive tenant screening process. Find reliable tenants who will treat your property with care and meet their rental obligations.",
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

const cards = [
    {
        title: "Tenant Screening: Ensuring the Right Fit for Your Rental Property",
        description:
            "Tenant screening is a necessary step in condominiums to ensure that landlords find reliable tenants who will treat their property with care and meet their rental obligations. At Triumph Residentials, we take this system seriously to ensure peace of mind for both asset owners and tenants.",
        badge: "Screening Services",
        number: "01",
        features: [
            [ShieldCheck, "Reliable Tenants", "Assess prospective renters"],
            [House, "Property Care", "Encourage responsible occupancy"],
            [FileText, "Rental Obligations", "Consider lease responsibilities"],
            [UsersRound, "Peace of Mind", "Support owners and tenants"],
        ],
        icon: ShieldCheck,
        image: serviceImage("T Tenant Screening.webp"),
        imageAlt: "Tenant Screening: Ensuring the Right Fit for Your Rental Property",
    },
    {
        title: "What is Tenant Screening?",
        description:
            "Tenant screening is a thorough evaluation process that allows property owners and managers to assess the capabilities of tenants prior to leasing a property. This method generally involves gathering important statistics, including condominium history, credit score evaluation, employment popularity, and criminal background checks. The purpose is to ensure that each tenant is financially successful and responsible, minimizing capacity risks such as missed payments, property damage or legal issues.",
        badge: "Screening Services",
        number: "02",
        features: [
            [FileText, "Rental History", "Review prior tenancy"],
            [CreditCard, "Credit Evaluation", "Assess financial records"],
            [Briefcase, "Employment Status", "Review employment information"],
            [ShieldCheck, "Background Review", "Consider relevant records"],
        ],
        icon: FileText,
    },
    {
        title: "Rental Application Review",
        description:
            "Each tenant begins development by submitting a detailed apartment tool that includes non-public listings, condominium listings, employment details and references. We thoroughly evaluate each software to assess the tenant's background and use of the apartment. This helps us determine their suitability and reliability as ability hirers and ensure a smooth way of living for each event.",
        badge: "Screening Services",
        number: "02",
        features: [
            [FileText, "Application Details", "Review submitted information"],
            [House, "Rental Background", "Consider prior residences"],
            [Briefcase, "Employment Details", "Review work information"],
            [UsersRound, "References", "Assess applicant references"],
        ],
        icon: FileText,
        image: serviceImage("Rental Application Review.webp"),
        imageAlt: "Rental Application Review",
    },
    {
        title: "Credit Check",
        description:
            "Each tenant begins by submitting a detailed apartment tool that includes personal records, records of previous apartments, employment information and references. We carefully review each application to assess the tenant's history and use of the apartment. This allows us to ensure they are suitable for the property, financially responsible and have an effective tenancy record. A thorough overview allows us to make informed decisions for both the tenant and the property owner.",
        badge: "Screening Services",
        number: "03",
        features: [
            [FileText, "Personal Records", "Review application information"],
            [Briefcase, "Employment Information", "Review work details"],
            // [CreditCard, "Financial Responsibility", "Assess payment reliability"],
            // [House, "Rental Records", "Consider previous tenancies"],
        ],
        icon: FileText,
        image: serviceImage("T Credit Check.webp"),
        imageAlt: "Credit Check",
    },
    {
        title: "Income Verification",
        description:
            "Verifying that tenants have solid profits is essential. We usually require candidates to earn at least three months' rent. This ensures that they are able to pay the rent without any problems while masking their housing costs. By setting this favorite, we reduce the likelihood of financial stress and promote more reliable living for every tenant and property owner.",
        badge: "Screening Services",
        number: "04",
        features: [
            [Wallet, "Income Review", "Assess earnings"],
            [ChartNoAxesCombined, "Financial Stability", "Review capacity to pay"],
            [ShieldCheck, "Risk Reduction", "Consider payment reliability"],
            [CalendarDays, "Rent Affordability", "Consider ongoing rental costs"],
        ],
        icon: Wallet,
        image: serviceImage("T Income Verification.webp"),
        imageAlt: "Income Verification",
    },
    {
        title: "Background Check",
        description:
            "A thorough background check makes it easy to pick out any criminal records or crime issues that could pose a danger to the property or various tenants. Our goal is to ensure the protection and well-being of everyone on the network. While we strive for fairness in our screening process, we prioritize developing a safe environment for all tenants. By assessing the dangers of abilities, we help to maintain a safe and harmonious living.",
        badge: "Screening Services",
        number: "05",
        features: [
            [Search, "Record Review", "Consider relevant background records"],
            [ShieldCheck, "Safety Considerations", "Assess potential risks"],
            [UsersRound, "Community Wellbeing", "Consider resident safety"],
            [Scale, "Fair Screening", "Support consistent evaluation"],
        ],
        icon: Search,
        image: serviceImage("T Background Check.webp"),
        imageAlt: "Background Check",
    },
    {
        title: "Rental History Verification",
        description:
            "Contacting previous landlords is an essential part of the tenant screening process. We test whether the tenant has paid the rent on time, maintained the property and complied with the terms of the lease. A solid rental history indicates that the tenant is reliable and responsible. This makes it possible to ensure a smoother apartment to use and reduces potential risks for the owners of things.",
        badge: "Screening Services",
        number: "06",
        features: [
            [UsersRound, "Landlord References", "Contact previous landlords"],
            [CalendarDays, "Payment History", "Review rent timeliness"],
            [House, "Property Care", "Consider prior upkeep"],
            [FileText, "Lease Compliance", "Review previous obligations"],
        ],
        icon: UsersRound,
        image: serviceImage("T Rental History Verification.webp"),
        imageAlt: "Rental History Verification",
    },
    {
        title: "Employment Verification",
        description:
            "Stable employment is a key consideration when screening tenants. We verify the stability of the tenant's activity and income by contacting his company. This ensures that they have a reliable source of earnings and can meet the economic requirements of the lease. Confirming their employment status helps reduce the chance of missed rent payments and contributes to a smoother apartment experience for each tenant and landlord.",
        badge: "Screening Services",
        number: "07",
        features: [
            [Briefcase, "Employment Status", "Confirm work information"],
            [UsersRound, "Employer Contact", "Verify employment details"],
            [Wallet, "Income Reliability", "Review earnings source"],
            [CalendarDays, "Rental Payments", "Consider ongoing affordability"],
        ],
        icon: Briefcase,
        image: serviceImage("T Employment Verification.webp"),
        imageAlt: "Employment Verification",
    },
    {
        title: "Why is Tenant Screening Important?",
        description:
            "Tenant screening is essential for every landlord and tenant. For asset owners, it reduces the threat of late invoices, property damage and evictions. Ensures they have responsible tenants. This way allows tenants to create a safer, more harmonious living environment because every body inside the network has been carefully screened. This screening promotes peace of mind for all concerned parties.",
        badge: "Screening Services",
        number: "09",
        features: [
            [CalendarDays, "Payment Reliability", "Reduce missed payment risks"],
            [House, "Property Care", "Consider damage risks"],
            [UsersRound, "Community Living", "Support harmonious surroundings"],
            [ShieldCheck, "Peace of Mind", "Support informed decisions"],
        ],
        icon: CalendarDays,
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
            <Head title="Tenant Screening" />
            <PageHero {...HERO} />
            <div id="service-content" className="scroll-mt-28" />
            <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
                <div className="max-w-7xl space-y-6 lg:space-y-8 mx-auto">
                    <SectionTitle eyebrow="Screening Services" title="Tenant Screening Services" />
                    <ServiceCard item={cards[0]} />
                    <ServiceCard item={cards[1]} />
                    <div className="pt-6">
                        <SectionTitle eyebrow="Screening Services" title="Key Steps in the Tenant Screening Process" />
                    </div>
                    <ServiceCard item={cards[2]} reverse />
                    <ServiceCard item={cards[3]} />
                    <ServiceCard item={cards[4]} reverse />
                    <ServiceCard item={cards[5]} />
                    <ServiceCard item={cards[6]} reverse />
                    <ServiceCard item={cards[7]} />
                    <ServiceCard item={cards[8]} />
                </div>
            </section>
        </PublicLayout>
    );
}
