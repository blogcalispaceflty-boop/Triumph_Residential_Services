import PageHero from "@/Components/PageHero";
import { Mail as HeroPrimaryIcon, ArrowDown as HeroSecondaryIcon } from "lucide-react";
import { Building2, CalendarDays, ChartNoAxesCombined, ClipboardCheck, FileText, HandCoins, House, Landmark, Percent, ShieldCheck, UsersRound, Wallet, Wrench } from "lucide-react";
import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";

const HERO = {
    title: "Home Funds",
    subtitle: "Financial Freedom",
    description: "Your key to financial freedom. Whether you're a first-time home buyer or looking to renovate, we help you make informed decisions for your financial future.",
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

const serviceImage = (name) => `/images/services/Web/${name}`;

const cards = [
    {
        title: "Home Funds: Your Key to Financial Freedom",
        description:
            "Welcome to our comprehensive guide to the home price range! Whether you are a first-time home buyer, looking to renovate your existing property, or looking for ways to put money into real estate, understanding the home price range is critical to achieving your financial goals.",
        badge: "Financial Freedom",
        number: "01",
        features: [
            [House, "First Home", "Plan home ownership"],
            [Wrench, "Renovations", "Consider property upgrades"],
            [ChartNoAxesCombined, "Real Estate Investing", "Explore investment goals"],
            [Wallet, "Financial Planning", "Understand available budgets"],
        ],
        icon: House,
    },
    {
        title: "What Are Home Funds?",
        description:
            "Home pricing involves careful planning and handling the many economic resources available to purchase or improve a home. These resources can be concrete things, non-public financial savings, loans, offers or financial assistance from the authorities. By using these budgets effectively and strategically, you can make well-informed decisions that will undoubtedly affect your financial future. This established approach is no longer the most adept and allows you to ensure that you fulfill your home ownership desires, but it additionally maximizes the long-term benefits of your financing.",
        badge: "Financial Freedom",
        number: "01",
        features: [
            [Wallet, "Personal Savings", "Use available savings"],
            [Landmark, "Loan Options", "Consider financing resources"],
            // [HandCoins, "Financial Assistance", "Explore assistance options"],
            // [ClipboardCheck, "Financial Planning", "Plan home expenses"],
        ],
        icon: Wallet,
        image: serviceImage("H What Are Home Funds.webp"),
        imageAlt: "What Are Home Funds?",
    },
    {
        title: "Personal Savings",
        description:
            "The most honest and practical way to finance the purchase or maintenance of a household is through private financial savings. Spreading your finances over the years allows you to build the assets you had to take a giant step closer to home ownership or property improvements. By building a huge down payment, you can reduce the total amount of mortgage you need, which in turn reduces the financial burden of monthly mortgage payments. This is now not the easiest will make the house cheaper in the final, but it will also improve your economic flexibility.",
        badge: "Financial Freedom",
        number: "02",
        features: [
            // [Wallet, "Savings Plan", "Build funds over time"],
            // [HandCoins, "Down Payment", "Prepare upfront funds"],
            [Landmark, "Mortgage Balance", "Reduce borrowing needs"],
            [ChartNoAxesCombined, "Financial Flexibility", "Manage future costs"],
        ],
        icon: Wallet,
        image: serviceImage("H Personal Savings.webp"),
        imageAlt: "Personal Savings",
    },
    {
        title: "Mortgage Loans",
        description:
            "Most home buyers will need to rely on a mortgage to settle the price range needed to purchase a home. A loan is a type of loan primarily intended to finance housing and usually involves borrowing a significant amount of money to be repaid over a set period of time. There are several mortgage alternatives to fit exceptional financial wants and options, together with constant rate mortgages, adjustable rate mortgages (ARMs) and loans sponsored through authority packages. Fixed rate mortgages offer consistent monthly bills throughout the life of the loan and offer a balance.",
        badge: "Financial Freedom",
        number: "03",
        features: [
            [Landmark, "Home Financing", "Borrow for home purchases"],
            [CalendarDays, "Repayment Terms", "Review loan duration"],
            [ShieldCheck, "Fixed Rates", "Consistent monthly payments"],
            [ChartNoAxesCombined, "Adjustable Rates", "Consider variable options"],
        ],
        icon: Landmark,
        image: serviceImage("H Mortgage Loans.webp"),
        imageAlt: "Mortgage Loans",
    },
    {
        title: "Home Equity Loans and Lines of Credit (HELOC)",
        description:
            "If you own a home, you have a valuable financial resource – home equity – at your disposal. This equity, which represents the difference between the market cost of your home and the high-quality balance of your mortgage, can be a powerful tool for investing substantial prices. One way to access this fairness is through a Home Fair Loan which allows you to borrow a fixed lump sum, often at a competitive interest rate.",
        badge: "Financial Freedom",
        number: "04",
        features: [
            [House, "Home Equity", "Consider available property equity"],
            [Wallet, "Mortgage Balance", "Review outstanding debt"],
            [HandCoins, "Lump Sum Loans", "Access fixed loan amounts"],
            [Percent, "Interest Rates", "Consider borrowing costs"],
        ],
        icon: House,
        image: serviceImage("H Home Equity Loans and Lines of Credit (HELOC).webp"),
        imageAlt: "Home Equity Loans and Lines of Credit (HELOC)",
    },
    {
        title: "Government Programs",
        description:
            "Many federal and state packages are designed to help homebuyers achieve their dreams of proud home ownership. These programs provide valuable financial assistance to those who may also want a little extra help to get started. One important service is down payment assistance, which helps ease the burden of upfront costs and makes home ownership more affordable. In addition, gifts are often available that provide certified customers with non-refundable funds to acquire or renovate a property.",
        badge: "Financial Freedom",
        number: "05",
        features: [
            // [Landmark, "Public Programs", "Federal and state assistance"],
            // [HandCoins, "Down Payment Help", "Support upfront costs"],
            // [FileText, "Grant Options", "Explore eligible grants"],
            // [House, "Home Improvements", "Consider renovation assistance"],
        ],
        icon: Landmark,
        image: serviceImage("H Government Programs.webp"),
        imageAlt: "Government Programs",
    },
    {
        title: "Real Estate Investment Trusts (REITs)",
        description:
            "For those who want to spend money on real estate without having to buy or deal with real estate right away, Real Estate Investment Trusts offer an exceptional opportunity. REITs allow individuals to put money into professionally managed real estate portfolios that could include residential, commercial or industrial buildings. This investment alternative is particularly appealing to people who need to enjoy the benefits of real estate, along with steady returns and capacity booms, without the hassle of property maintenance or tenant management.",
        badge: "Financial Freedom",
        number: "06",
        features: [
            // [Building2, "Property Portfolios", "Invest in managed real estate"],
            // [UsersRound, "Professional Management", "Avoid direct tenant management"],
            // [ChartNoAxesCombined, "Potential Growth", "Consider investment opportunities"],
            // [Wallet, "Potential Returns", "Explore income potential"],
        ],
        icon: Building2,
        image: serviceImage("H Real Estate Investment Trusts (REITs).webp"),
        imageAlt: "Real Estate Investment Trusts (REITs)",
    },
    {
        title: "Conclusion",
        description:
            "Home equity plays a key role in achieving home ownership and improving property value. With know-how, the multitude of available forms of finance and how to effectively manage them, you can make informed choices that lead to economic stability and success. Whether you're buying your first home, renovating your high-end home, or investing in real estate, the right home finance can pave the way to a wealthy destiny.",
        badge: "Financial Freedom",
        number: "08",
        features: [
            [House, "Home Ownership", "Plan home purchases"],
            [Wrench, "Renovations", "Consider property improvements"],
            [Wallet, "Financial Management", "Manage financing resources"],
            [ChartNoAxesCombined, "Financial Goals", "Support informed decisions"],
        ],
        icon: House,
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

function CardArtwork() {
    return <span aria-hidden="true" className="inset-x-0 top-0 pointer-events-none absolute h-[4px] bg-primary transition-colors duration-300 group-hover:bg-secondary" />;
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
            </div>
        </div>
    );
}
function FeatureCard({ feature }) {
    const [Icon, title, description] = feature;

    return (
        <div className="group/feature min-w-0 gap-3 border-primary/10 bg-background/70 p-3 hover:border-primary/30 hover:bg-background hover:shadow-sm relative isolate flex min-h-[90px] items-start overflow-hidden rounded-[15px] border transition-all duration-300">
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

                        <div className="grid size-[56px] sm:size-[62px] shrink-0 place-items-center rounded-2xl bg-primary text-white shadow-sm transition-colors duration-300 group-hover:bg-secondary">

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
            <PageHero {...HERO} />
            <div id="service-content" className="scroll-mt-28" />
            <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
                <div className="max-w-7xl space-y-6 lg:space-y-8 mx-auto">
                    <SectionTitle eyebrow="Financial Freedom" title="Home Funds" />
                    <ServiceCard item={cards[0]} />
                    <ServiceCard item={cards[1]} />
                    <div className="pt-6">
                        <SectionTitle eyebrow="Financial Freedom" title="Types of Home Funds" />
                    </div>
                    <ServiceCard item={cards[2]} reverse />
                    <ServiceCard item={cards[3]} />
                    <ServiceCard item={cards[4]} reverse />
                    <ServiceCard item={cards[5]} />
                    <ServiceCard item={cards[6]} reverse />
                    <ServiceCard item={cards[7]} />
                </div>
            </section>
        </PublicLayout>
    );
}
