import { Link } from "@inertiajs/react";
import {
    House,
    LayoutGrid,
    CheckCircle2,
    Building2,
    MapPin,
    ShieldCheck,
    Headphones,
    Users,
    ShoppingBag,
    Mail,
    ArrowRight,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";

import APP_CONFIG from "@/Pages/Config";

const imagePath = `/images/hero`;

const highlights = [
    "Affordable apartments across Los Angeles",
    "Resident-first property management",
    "Online rent payments & work order portal",
    "24/7 emergency maintenance support",
    "LIHTC, Section 8 & HOME compliance",
    "Clean, welcoming residential neighborhoods",
];

const statistics = [
    {
        icon: MapPin,
        value: "Los Angeles",
        label: "Serving Local Communities",
    },
    {
        icon: Building2,
        value: "Affordable",
        label: "Quality Apartment Homes",
    },
    {
        icon: Headphones,
        value: "24/7",
        label: "Emergency Resident Support",
    },
    {
        icon: ShieldCheck,
        value: "Compliant",
        label: "LIHTC, Section 8 & HOME",
    },
];

const neighborhoodPillars = [
    {
        icon: Users,
        title: "Resident-First",
        subtitle: "Responsive Care",
    },
    {
        icon: ShoppingBag,
        title: "Connected",
        subtitle: "Transit & Essentials",
    },
    {
        icon: Sparkles,
        title: "Welcoming",
        subtitle: "Thriving Communities",
    },
];

const communityCommitments = [
    {
        icon: House,
        title: "Affordable Apartment Living",
        description:
            "Thoughtfully maintained apartment homes across Los Angeles designed to deliver comfort, reliability, and long-term value for individuals and families.",
        image: `${imagePath}/properties/Gateway City Lights.webp`,
    },
    {
        icon: LayoutGrid,
        title: "Simplified Resident Experience",
        description:
            "From online RentCafe payments and work orders to parking, rental applications, and annual recertification, we make everyday resident tasks effortless.",
        image: `/images/services/Web/R Online Payment Systems.webp`,
    },
    {
        icon: Users,
        title: "Stronger Neighborhoods",
        description:
            "We invest in proactive maintenance, transparent communication, and regulatory compliance to foster safe, proud, and welcoming communities.",
        image: `${imagePath}/properties/GRANDVIEW CITY LIGHTS.webp`,
    },
];

const primaryButton = `
    inline-flex min-h-[44px]
    items-center justify-center
    gap-2 rounded-full
    border border-primary
    bg-primary px-6 py-2.5
    text-[12.5px] font-semibold
    text-white shadow-sm
    transition-all duration-300
    hover:-translate-y-0.5
    hover:bg-heading hover:shadow-md
    active:scale-[0.98]
`;

const secondaryButton = `
    inline-flex min-h-[44px]
    items-center justify-center
    gap-2 rounded-full
    border border-secondary
    bg-secondary px-6 py-2.5
    text-[12.5px] font-semibold
    text-white shadow-sm
    transition-all duration-300
    hover:-translate-y-0.5
    hover:bg-accent hover:border-accent hover:shadow-md
    active:scale-[0.98]
`;

function DiamondLine({ className = "" }) {
    return (
        <div aria-hidden="true" className={`pointer-events-none flex w-full items-center ${className}`}>
            <span className="h-px flex-1 bg-secondary/60" />
            <span className="size-2 shrink-0 rotate-45 border-[1.5px] border-secondary bg-white" />
            <span className="h-px flex-1 bg-secondary/60" />
        </div>
    );
}

function SectionTitle({ title, description, italic = false }) {
    return (
        <div className="mb-8 lg:mb-10 relative text-center">
            <div className="gap-4 sm:gap-6 flex items-center justify-center">
                <span className="w-16 bg-primary/35 sm:block lg:w-28 hidden h-px" />
                <h2 className={`font-serif font-bold leading-tight tracking-tight text-heading sm:text-[38px] lg:text-[44px] text-[30px] ${italic ? "italic" : ""}`}>{title}</h2>
                <span className="w-16 bg-primary/35 sm:block lg:w-28 hidden h-px" />
            </div>

            <DiamondLine className="mt-2.5 mx-auto max-w-[300px]" />

            {description && <p className="mt-3 max-w-2xl leading-relaxed text-text mx-auto text-[14px] sm:text-[15px]">{description}</p>}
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

            <div className="group ml-3 mt-5 border-white shadow-md sm:ml-5 sm:h-[400px] sm:rounded-tl-[190px] lg:h-[450px] xl:h-[480px] relative h-[290px] overflow-hidden rounded-tl-[140px] rounded-tr-[90px] rounded-b-[30px] border-[4px]">
                <img
                    src={`${imagePath}/Home0.webp`}
                    alt="Triumph Residential Services apartment community exterior"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="group right-0 top-0 border-white bg-white shadow-xl sm:h-[185px] sm:rounded-[30px] lg:h-[205px] xl:h-[220px] absolute z-10 h-[140px] w-[51%] overflow-hidden rounded-[22px] border-[4px]">
                <img
                    src={`${imagePath}/Home2.webp`}
                    alt="Triumph Residential Services community courtyard"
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
            <div className="max-w-7xl gap-8 border-primary/15 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:p-10 xl:p-12 relative mx-auto grid items-center rounded-[28px] border">
                <PropertyImages />

                <div className="min-w-0">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/[0.08] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                        <House size={14} strokeWidth={1.8} className="text-secondary" />
                        Who We Are
                    </span>

                    <h2 className="mt-4 font-serif font-bold tracking-tight text-heading sm:text-[38px] lg:text-[42px] xl:text-[46px] text-[30px] leading-[1.08]">
                        Dedicated to Affordable Living
                        <span className="mt-1 block text-secondary italic">in Los Angeles</span>
                    </h2>

                    <DiamondLine className="mt-4 max-w-[260px]" />

                    <p className="mt-4 text-text sm:text-[15.5px] text-[14px] leading-[1.8]">
                        <strong className="font-semibold text-heading">Triumph Residential Services</strong> is a property management company dedicated to providing affordable
                        apartments for rent in Los Angeles. We prioritize the needs of our residents and neighborhoods, focusing on simplifying their lives and fostering welcoming
                        communities.
                    </p>

                    <p className="mt-3.5 text-text sm:text-[15px] text-[14px] leading-[1.8]">
                        Through attentive on-site operations, streamlined online resident services, and deep experience in affordable housing programs, we make everyday living
                        simpler, smoother, and more rewarding for every resident we serve.
                    </p>

                    <div className="mt-6 gap-x-5 gap-y-2.5 sm:grid-cols-2 grid grid-cols-1">
                        {highlights.map((feature) => (
                            <div key={feature} className="gap-2.5 flex items-start">
                                <CheckCircle2 size={18} strokeWidth={2} className="mt-0.5 text-secondary shrink-0" />
                                <span className="font-medium leading-snug text-heading/90 text-[13px]">{feature}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-7 gap-3 flex flex-wrap items-center">
                        <Link href={APP_CONFIG.PROPERTY} className={primaryButton}>
                            <Building2 size={16} />
                            Explore Properties
                            <ArrowUpRight size={15} />
                        </Link>

                        <Link href="/services" className={secondaryButton}>
                            <LayoutGrid size={16} />
                            Resident Services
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
            <div className="max-w-7xl bg-white border-primary/15 shadow-sm px-5 py-9 sm:px-8 sm:py-10 lg:px-12 lg:py-12 relative isolate mx-auto overflow-hidden rounded-[28px] border">
                <span aria-hidden="true" className="inset-x-0 top-0 absolute h-[4px] bg-primary" />

                <SectionTitle
                    title="Triumph Residential at a Glance"
                    description="Built around resident care, neighborhood pride, and dependable affordable housing management in Los Angeles."
                />

                <div className="gap-4 lg:grid-cols-4 lg:gap-5 grid grid-cols-2 items-stretch">
                    {statistics.map(({ icon: Icon, value, label }) => (
                        <article
                            key={label}
                            className="group border-primary/10 bg-background/70 px-3 py-6 shadow-sm hover:-translate-y-1 hover:border-primary/30 hover:shadow-md sm:min-h-[160px] lg:min-h-[175px] relative flex min-h-[140px] flex-col items-center justify-center rounded-[20px] border text-center transition-all duration-300">
                            <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-primary text-white shadow-sm transition-colors duration-300 group-hover:bg-secondary">
                                <Icon size={24} strokeWidth={1.6} />
                            </span>

                            <strong className="font-serif font-bold leading-tight text-heading sm:text-[26px] text-[22px]">{value}</strong>

                            <span className="mt-1 font-medium text-text sm:text-[13.5px] text-[12px]">{label}</span>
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
            <div aria-hidden="true" className="left-0 top-0 h-32 w-32 bg-primary sm:h-44 sm:w-44 lg:h-48 lg:w-48 absolute -z-10 rounded-full" />

            <div aria-hidden="true" className="bottom-0 left-0 h-28 w-28 bg-secondary sm:h-36 sm:w-36 lg:h-44 lg:w-44 absolute -z-10 rounded-full" />

            <div className="group border-white shadow-md sm:h-[350px] sm:rounded-[40px] lg:h-[380px] relative h-[270px] overflow-hidden rounded-[30px] border-[4px]">
                <img
                    src={`${imagePath}/Home1.webp`}
                    alt="Triumph Residential Services Los Angeles neighborhood"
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
                    <span className="font-bold text-secondary text-[11.5px] tracking-[0.15em] uppercase">Our Mission</span>

                    <h2 className="mt-2 font-serif font-bold leading-tight tracking-tight text-heading sm:text-[38px] lg:text-[44px] text-[30px] italic">
                        Putting Residents & Neighborhoods First
                    </h2>

                    <DiamondLine className="my-3.5 max-w-[360px]" />

                    <p className="max-w-xl text-text sm:text-[15px] text-[14px] leading-[1.8]">
                        We believe affordable housing should feel like home from day one. By listening closely to residents, maintaining clean and inviting properties, and
                        connecting communities with convenient neighborhood essentials, Triumph Residential Services helps simplify daily life across Los Angeles.
                    </p>

                    <div className="mt-7 grid grid-cols-3 items-stretch">
                        {neighborhoodPillars.map(({ icon: Icon, title, subtitle }, index) => (
                            <div key={title} className={`px-2 py-1 sm:px-4 flex flex-col items-center text-center ${index !== 0 ? "border-primary/15 border-l" : ""}`}>
                                <span className="h-13 w-13 sm:h-15 sm:w-15 bg-secondary text-white shadow-sm grid place-items-center rounded-full">
                                    <Icon size={24} strokeWidth={1.7} />
                                </span>

                                <strong className="mt-3 font-semibold leading-tight text-heading sm:text-[14px] text-[12px]">{title}</strong>

                                <span className="mt-1 leading-tight text-text sm:text-[12.5px] text-[11px]">{subtitle}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function CommitmentCard({ item }) {
    const Icon = item.icon;

    return (
        <article className="group min-w-0 border-primary/15 bg-white p-2.5 shadow-sm hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl relative isolate flex flex-col overflow-hidden rounded-[24px] border transition-all duration-300">
            <div className="sm:h-[225px] lg:h-[210px] xl:h-[240px] relative h-[200px] overflow-hidden rounded-[18px]">
                <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="px-4 pb-6 pt-5 sm:px-5 relative flex flex-1 flex-col">
                <span className="-top-7 left-4 border-white bg-primary text-white shadow-md group-hover:bg-secondary absolute grid h-[54px] w-[54px] place-items-center rounded-full border-[4px] transition-colors duration-300">
                    <Icon size={23} strokeWidth={1.7} />
                </span>

                <h3 className="mt-4 font-serif font-bold text-heading xl:text-[23px] text-[21px] leading-[1.18]">{item.title}</h3>

                <span aria-hidden="true" className="mt-2.5 h-[2px] w-12 rounded-full bg-secondary" />

                <p className="mt-3 text-text sm:text-[14px] relative text-[13px] leading-[1.7]">{item.description}</p>
            </div>
        </article>
    );
}

function CommitmentsSection() {
    return (
        <section className="bg-background/50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
            <div className="max-w-7xl relative mx-auto">
                <SectionTitle
                    title="How We Serve Our Communities"
                    description="Simplifying everyday resident life and fostering welcoming, well-managed neighborhoods across Los Angeles."
                    italic
                />

                <div className="gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 grid grid-cols-1 items-stretch">
                    {communityCommitments.map((item) => (
                        <CommitmentCard key={item.title} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function CallToAction() {
    return (
        <section className="bg-background px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 relative isolate overflow-hidden">
            <div className="max-w-7xl border-primary/15 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12 lg:py-14 relative isolate mx-auto overflow-hidden rounded-[28px] border text-center">
                <span aria-hidden="true" className="inset-x-0 top-0 absolute h-[4px] bg-secondary" />

                <span className="gap-2 border-primary/15 bg-primary/[0.06] px-4 py-1.5 font-semibold text-primary inline-flex items-center rounded-full border text-[11px] tracking-[0.14em] uppercase">
                    <House size={14} className="text-secondary" />
                    Your Next Home in Los Angeles
                </span>

                <h2 className="mt-4 max-w-3xl font-serif font-bold leading-tight tracking-tight text-heading sm:text-[38px] lg:text-[44px] mx-auto text-[30px] italic">
                    Ready to Join a Triumph Residential Community?
                </h2>

                <DiamondLine className="my-4 mx-auto max-w-[320px]" />

                <p className="max-w-2xl text-text sm:text-[15px] mx-auto text-[14px] leading-[1.8]">
                    Explore our affordable apartment communities in Los Angeles, submit your rental application online, or contact our team for personalized leasing assistance.
                </p>

                <div className="mt-7 gap-3 flex flex-wrap items-center justify-center">
                    <a
                        href="https://ersila.com/rental-application"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={secondaryButton}>
                        <span>Apply Now</span>
                        <ArrowUpRight size={16} />
                    </a>

                    <Link href={APP_CONFIG.CONTACT_URL} className={primaryButton}>
                        <Mail size={16} />
                        <span>Contact Us</span>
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
            <PropertyIntroduction />
            <PropertyStatistics />
            <NeighborhoodSection />
            <CommitmentsSection />
            <CallToAction />
        </div>
    );
}
