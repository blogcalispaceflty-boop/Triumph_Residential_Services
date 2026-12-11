import { Head } from "@inertiajs/react";
import PageHero from "@/Components/PageHero";
import { Mail as HeroPrimaryIcon, ArrowDown as HeroSecondaryIcon } from "lucide-react";
import {
    Building2,
    Bell,
    CalendarDays,
    ChartNoAxesCombined,
    ClipboardCheck,
    Clock,
    CreditCard,
    FileText,
    Landmark,
    RefreshCw,
    Smartphone,
    UsersRound,
    Wallet,
    Wrench,
} from "lucide-react";
import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";

const HERO = {
    title: "Rent Collection Services",
    subtitle: "Property Management",
    description: "Streamline your rental income with our efficient rent collection solutions. Ensure steady cash flow and maintain positive landlord-tenant relationships.",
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
        title: "Rent Collection",
        description:
            "Rent collection is a vital property control issue and serves as a primary source of income for landlords and actual property buyers. Effective series of leases, which are not the easiest, ensure steady cash flow, but also promote high-quality relationships between landlords and tenants. In this guide, we can discover the importance of effective lease enforcement, different methods, pleasant procedures and equipment that can simplify the way for both parties.",
        badge: "Property Management",
        number: "01",
        features: [
            [Wallet, "Rental Income", "Support property income"],
            [ChartNoAxesCombined, "Cash Flow", "Maintain regular collections"],
            [UsersRound, "Tenant Relations", "Support positive communication"],
            [ClipboardCheck, "Collection Methods", "Consider payment procedures"],
        ],
        icon: Wallet,
    },
    {
        title: "The Importance of Timely Rent Collection",
        description:
            "Timely collection of rent is essential for maintaining the financial viability of apartment buildings. Consistent cash flow allows landlords to cover mortgage payments, property renovations and other expenses while ensuring their investment pays off. Late payments can cause financial pressure and may require landlords to do so, including evictions, which can be expensive and time-consuming.",
        badge: "Property Management",
        number: "01",
        features: [
            // [CalendarDays, "Timely Payments", "Maintain regular collections"],
            // [Wrench, "Property Upkeep", "Fund maintenance needs"],
            // [ChartNoAxesCombined, "Financial Viability", "Support investment performance"],
            // [Wallet, "Cash Flow", "Support ongoing expenses"],
        ],
        icon: CalendarDays,
        image: serviceImage("R The Importance of Timely Rent Collection.webp"),
        imageAlt: "The Importance of Timely Rent Collection",
    },
    {
        title: "Manual Collection",
        description:
            "Manual lease collection is a conventional method where landlords personally collect rent from tenants, both in cash and by check. This system generally involves fitting tenants in male or female designs or mailing them to a chosen address. While it allows a non-public connection between landlords and tenants, manual rent collection can be time-consuming and can result in delays if tenants go overpayments or assessments go astray. Additionally, this approach can make record keeping difficult because it lacks the automatic monitoring and reminders provided by digital charge structures.",
        badge: "Property Management",
        number: "02",
        features: [
            [Wallet, "Cash Payments", "Traditional payment method"],
            [FileText, "Check Payments", "Collect or receive checks"],
            [UsersRound, "Personal Contact", "Direct landlord communication"],
            [ClipboardCheck, "Record Keeping", "Track payments manually"],
        ],
        icon: Wallet,
        image: serviceImage("R Manual Collection.webp"),
        imageAlt: "Manual Collection",
    },
    {
        title: "Online Payment Systems",
        description:
            "Online rental fee systems have changed the way landlords and tenants deal with monthly bills, providing a stable, efficient and practical answer for each party. These structures allow tenants to pay rent electronically through a variety of methods such as bank transfers, credit score/debit cards or mobile wallets, often with computer account alternatives to reduce the risk of late fees. For landlords, online payment structures simplify tracking, automate reminders and simplify accounting, helping to control the various effects of payments.",
        badge: "Property Management",
        number: "03",
        features: [
            [CreditCard, "Card Payments", "Electronic payment options"],
            [Wallet, "Mobile Wallets", "Digital rent payments"],
            [CalendarDays, "Payment Reminders", "Support timely payments"],
            [ChartNoAxesCombined, "Payment Tracking", "Simplify accounting"],
        ],
        icon: CreditCard,
        image: serviceImage("R Online Payment Systems.webp"),
        imageAlt: "Online Payment Systems",
    },
    {
        title: "Automated Bank Transfers",
        description:
            "Automated financial institution transfers for leasing series provide tenants with a convenient, green and secure approach to paying rent directly from their financial institution debt to the landlord's account. This process is usually setup as a regular transfer, ensuring that rental payments are made on time without manual reminders or intervention. With automatic transfers, landlords can avoid the hassle of collecting physical payments, and tenants enjoy an easy set-it-and-leave-it system that allows them to stay on track with their bills.",
        badge: "Property Management",
        number: "04",
        features: [
            // [Landmark, "Direct Transfers", "Bank to bank payments"],
            // [Wallet, "Payment Convenience", "Avoid physical collections"],
            // [RefreshCw, "Recurring Payments", "Schedule regular transfers"],
            // [CalendarDays, "Timely Rent", "Reduce manual reminders"],
        ],
        icon: Landmark,
        image: serviceImage("R Automated Bank Transfers.webp"),
        imageAlt: "Automated Bank Transfers",
    },
    {
        title: "Mobile Apps",
        description:
            "A number of mobile rental apps offer a handy and efficient solution for both landlords and tenants to make and track rent from smartphones or tablets. These apps simplify the fee system by allowing tenants to make one-time or recurring payments, view fee history, and set reminders for due dates. They offer landlords tools to automate payment tracking, sending alerts and checking financial information, often reducing late bills and increasing tenant pride.",
        badge: "Property Management",
        number: "05",
        features: [
            [Smartphone, "Mobile Access", "Pay using mobile devices"],
            [RefreshCw, "Recurring Payments", "Schedule repeat payments"],
            [Clock, "Payment History", "Review previous transactions"],
            [Bell, "Due Date Alerts", "Set payment reminders"],
        ],
        icon: Smartphone,
        image: serviceImage("R Mobile Apps.webp"),
        imageAlt: "Mobile Apps",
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
            <Head title="Rent Collection" />
            <PageHero {...HERO} />
            <div id="service-content" className="scroll-mt-28" />
            <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
                <div className="max-w-7xl space-y-6 lg:space-y-8 mx-auto">
                    <SectionTitle eyebrow="Property Management" title="Rent Collection Services" />
                    <ServiceCard item={cards[0]} />
                    <ServiceCard item={cards[1]} />
                    <div className="pt-6">
                        <SectionTitle eyebrow="Property Management" title="Methods of Rent Collection" />
                    </div>
                    <ServiceCard item={cards[2]} reverse />
                    <ServiceCard item={cards[3]} />
                    <ServiceCard item={cards[4]} reverse />
                    <ServiceCard item={cards[5]} />
                </div>
            </section>
        </PublicLayout>
    );
}
