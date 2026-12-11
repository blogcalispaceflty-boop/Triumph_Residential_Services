import PageHero from "@/Components/PageHero";
import { Mail as HeroPrimaryIcon, ArrowDown as HeroSecondaryIcon } from "lucide-react";
import { Building2, ShieldCheck, FileText, ChartNoAxesCombined, House, UsersRound, Wallet, Briefcase, CalendarDays } from "lucide-react";
import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";
const HERO = {
    title: "Property Maintenance Services",
    subtitle: "Property Care",
    description:
        "Ensure optimal functionality and longevity of your property with our comprehensive maintenance solutions. From preventative care to emergency repairs, we've got you covered.",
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

const cards = [
    {
        title: "Maintenance Services: Ensuring Optimal Functionality and Longevity",
        description:
            "Maintenance is a critical factor in asset control, ensuring that facilities, centers and infrastructure continue to be safe, efficient and functional over the years. By prioritizing maintenance, companies and people can save you expensive maintenance, extend your property's lifestyle and maintain high protection and premium standards.",
        badge: "Property Care",
        icon: ShieldCheck,
        features: [
            [ShieldCheck, "Safe Facilities", "Keep infrastructure functional"],
            [FileText, "Asset Longevity", "Extend property lifespan"],
            [ChartNoAxesCombined, "Preventive Care", "Reduce costly repairs"],
            [House, "Quality Standards", "Maintain performance"],
        ],
    },
    {
        title: "What is Maintenance?",
        description:
            "Maintenance refers to a set of procedures aimed at maintaining the system, equipment and buildings in prime operating conditions. Whether through preventative moves, routine checks or immediate repairs, protection minimizes unexpected downtime, reduces recovery costs and increases equipment resilience.",
        badge: "Property Care",
        icon: FileText,
        features: [
            [FileText, "Routine Checks", "Review equipment condition"],
            [ChartNoAxesCombined, "Preventive Actions", "Address issues early"],
            [House, "Immediate Repairs", "Restore functionality"],
            [UsersRound, "Equipment Resilience", "Reduce downtime"],
        ],
    },
    {
        title: "Increased Efficiency Through Maintenance",
        description:
            "Regular maintenance is essential to keep facilities, equipment and structures operating at peak overall performance. By continuously servicing and analyzing assets, companies can ensure that their equipment is working properly, reduce energy consumption and minimize waste. When machines run smoothly without interruptions or breakdowns, productivity remains excessive, leading to better average performance.",
        badge: "Property Care",
        icon: ChartNoAxesCombined,
        features: [
            [ChartNoAxesCombined, "Peak Performance", "Maintain operating efficiency"],
            [House, "Energy Use", "Reduce consumption"],
            [UsersRound, "Waste Reduction", "Limit resource waste"],
            [Wallet, "Productivity", "Minimize interruptions"],
        ],
    },
    {
        title: "Cost Savings",
        description:
            "Investing in normal protection can result in huge fee savings both quickly and over the long term. By identifying and addressing potential problems early, renovations prevent small problems from escalating into major maintenance, reducing the likelihood of unexpected charges. Routine maintenance also minimizes downtime by effectively keeping the gadget jogging, allowing you to avoid luxury downtime.",
        badge: "Property Care",
        icon: House,
        features: [
            [House, "Early Detection", "Identify potential issues"],
            [UsersRound, "Repair Costs", "Avoid escalating problems"],
            [Wallet, "Reduced Downtime", "Keep equipment running"],
            [Briefcase, "Long-Term Savings", "Limit unexpected charges"],
        ],
    },
    {
        title: "Safety and Compliance",
        description:
            "Security and compliance are essential elements in any organization, ensuring that operations no longer meet prison requirements, but in addition sell a safe operating environment to employees and stakeholders. By following interconnected safety standards and regulations, organizations can mitigate risks, prevent injuries and create a way to protect lives.",
        badge: "Property Care",
        icon: UsersRound,
        features: [
            [UsersRound, "Safety Standards", "Follow relevant requirements"],
            [Wallet, "Risk Reduction", "Mitigate operational risks"],
            [Briefcase, "Injury Prevention", "Support safe environments"],
            [CalendarDays, "Compliance", "Meet applicable obligations"],
        ],
    },
    {
        title: "Our Maintenance Services",
        description:
            "Our dedicated team of professionals provides a complete line of protection offerings tailored to meet the specific needs of each consumer. From preventative and predictive offerings to emergency maintenance, we make sure your stuff is reliable and efficient. Contact us to analyze how our protection answers can help optimize your operations and protect your investments.",
        badge: "Property Care",
        icon: Wallet,
        features: [
            [Wallet, "Preventive Service", "Plan regular upkeep"],
            [Briefcase, "Predictive Care", "Anticipate maintenance needs"],
            [CalendarDays, "Emergency Repairs", "Respond to urgent issues"],
            [ShieldCheck, "Asset Protection", "Support reliable operations"],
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
            <section className="bg-background px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
                <div className="max-w-7xl space-y-6 lg:space-y-8 mx-auto">
                    <SectionTitle eyebrow={"Property Care"} title={"Maintenance"} />
                    <ServiceCard item={cards[0]} />
                    <ServiceCard item={cards[1]} />
                    <SectionTitle eyebrow={"Property Care"} title={"Why Maintenance Matters?"} />
                    <ServiceCard item={cards[2]} />
                    <ServiceCard item={cards[3]} />
                    <ServiceCard item={cards[4]} />
                    <ServiceCard item={cards[5]} />
                </div>
            </section>
        </PublicLayout>
    );
}
