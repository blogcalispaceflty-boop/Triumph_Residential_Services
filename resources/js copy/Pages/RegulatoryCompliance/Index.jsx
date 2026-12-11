import { Head, Link } from "@inertiajs/react";
import { HandCoins, BadgeDollarSign, House, ArrowUpRight } from "lucide-react";

import PublicLayout from "@/Layouts/PublicLayout";
import Hero from "@/Pages/RegulatoryCompliance/Hero";

// ============================================
// REGULATORY COMPLIANCE DATA
// ============================================

const subPages = [
    {
        title: "Low Income Housing Tax Credit",
        icon: HandCoins,
        desc: "Tax incentive program for affordable housing investments",
        route: "regulatory-compliance.lihtc",
    },
    {
        title: "Housing Choice Voucher Program Section 8",
        icon: BadgeDollarSign,
        desc: "Program for assisting very low-income families, the elderly, and the disabled to afford decent, safe, and sanitary housing in the private market.",
        route: "regulatory-compliance.section-8",
    },
    {
        title: "Home Funds",
        icon: House,
        desc: "Grants to States to implement local housing strategies designed to increase homeownership and affordable housing opportunities for low and very low-income Americans.",
        route: "regulatory-compliance.home-funds",
    },
];

// ============================================
// DIAMOND DIVIDER
// ============================================

function DiamondLine({ className = "" }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 400 18"
            fill="none"
            stroke="currentColor"
            className={`text-primary/60 pointer-events-none h-[18px] w-full max-w-[400px] ${className} `}>
            <path d="M0 9H193 M207 9H400" strokeWidth="1" />

            <path d="M200 2L207 9L200 16L193 9Z" strokeWidth="1.3" />
        </svg>
    );
}

function CardIconArtwork({ icon: Icon }) {
    return (
        <div className="right-0 top-0 sm:h-[135px] sm:w-[125px] xl:h-[145px] xl:w-[135px] pointer-events-none absolute h-[125px] w-[115px]">
            <svg aria-hidden="true" viewBox="0 0 180 190" preserveAspectRatio="none" fill="none" className="inset-0 absolute h-full w-full">
                <g transform="translate(180 0) scale(-1 1)">
                    {/* Secondary Shape */}

                    <path
                        className="fill-secondary"
                        d="
                            M0 0H157
                            C151 34 119 47 108 75
                            C97 102 109 124 74 144
                            C46 159 20 155 0 172Z
                        "
                    />

                    {/* Primary Shape */}

                    <path
                        className="fill-primary"
                        d="
                            M0 0H137
                            C130 29 101 43 91 69
                            C80 95 94 115 59 132
                            C38 142 17 142 0 155Z
                        "
                    />

                    {/* Soft Highlight */}

                    <path
                        className="fill-background/10"
                        d="
                            M0 0H137
                            C100 16 51 12 0 48Z
                        "
                    />

                    {/* Decorative Line */}

                    <path
                        className="stroke-background/50"
                        strokeWidth="1.5"
                        d="
                            M147 0
                            C140 36 112 45 100 72
                            C88 99 102 121 66 140
                            C42 153 20 152 0 164
                        "
                    />
                </g>
            </svg>

            {/* Centered Service Icon */}

            <div className="size-12 text-background sm:size-14 absolute top-[35%] left-[71%] grid -translate-x-1/2 -translate-y-1/2 place-items-center">
                <Icon strokeWidth={1.5} className="sm:size-[35px] xl:size-[38px] size-[32px] transition-transform duration-300 group-hover:scale-110" />
            </div>
        </div>
    );
}

function CardBottomArtwork() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 300 110"
            preserveAspectRatio="none"
            fill="none"
            className="bottom-0 left-0 sm:h-[85px] pointer-events-none absolute -z-10 h-[76px] w-[72%] origin-bottom-left transition-transform duration-500 group-hover:scale-105">
            <g transform="translate(300 0) scale(-1 1)">
                {/* Secondary Wave */}

                <path
                    className="fill-secondary"
                    d="
                        M35 110
                        C92 95 127 82 172 76
                        C225 68 266 43 300 24
                        V110Z
                    "
                />

                {/* Primary Wave */}

                <path
                    className="fill-primary"
                    d="
                        M90 110
                        C137 95 173 100 215 80
                        C251 62 278 64 300 48
                        V110Z
                    "
                />

                {/* Decorative Curves */}

                <path
                    className="stroke-background/80"
                    strokeWidth="1.5"
                    d="
                        M35 110
                        C92 95 127 82 172 76
                        C225 68 266 43 300 24
                    "
                />

                <path
                    className="stroke-background/25"
                    strokeWidth="1"
                    d="
                        M124 110
                        C163 101 193 106 232 88
                        S280 77 300 65
                    "
                />
            </g>
        </svg>
    );
}

function SectionTitle() {
    return (
        <div className="mb-10 lg:mb-12 relative text-center">
            {/* Eyebrow */}

            <div className="mb-4 gap-3 flex items-center justify-center">
                <span className="w-8 bg-secondary h-px" />

                <span className="font-bold text-primary text-[11px] tracking-[0.22em] uppercase">Affordable Housing Programs</span>

                <span className="w-8 bg-secondary h-px" />
            </div>

            {/* Section Heading */}

            <div className="gap-5 flex items-center justify-center">
                <span className="w-16 bg-primary/25 sm:block lg:w-28 hidden h-px" />

                <h2 className="font-serif font-bold leading-tight tracking-tight text-heading sm:text-[44px] lg:text-[52px] text-[34px] italic">Regulatory Compliance</h2>

                <span className="w-16 bg-primary/25 sm:block lg:w-28 hidden h-px" />
            </div>

            <DiamondLine className="mt-2 mx-auto" />

            {/* Section Description */}

            <p className="mt-3 max-w-2xl text-text sm:text-[15px] mx-auto text-[14px] leading-[1.8]">
                We offer comprehensive management services for the following affordable housing programs:
            </p>
        </div>
    );
}

function ComplianceCard({ item }) {
    return (
        <article className="group border-primary/10 bg-white shadow-sm sm:min-h-[340px] xl:min-h-[350px] hover:-translate-y-1 hover:border-primary/25 hover:shadow-lg relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-[26px] border transition-all duration-300">
            {/* Top Right SVG With Centered Icon */}

            <CardIconArtwork icon={item.icon} />

            {/* Bottom Left SVG */}

            <CardBottomArtwork />

            {/* Card Content */}

            <div className="px-5 pt-8 sm:px-6 sm:pt-9 xl:px-7 xl:pt-10 relative z-10 flex flex-1 flex-col pb-[75px] text-left">
                {/* Left Side Heading */}

                <div className="sm:pr-[95px] xl:pr-[105px] flex min-h-[100px] flex-col items-start justify-start pr-[85px]">
                    <h3 className="font-serif font-bold tracking-tight text-heading sm:text-[25px] xl:text-[28px] text-left text-[24px] leading-[1.15]">{item.title}</h3>

                    {/* Diamond Underline */}

                    <div className="mt-3 gap-1.5 flex items-center">
                        <span className="bg-secondary size-[5px] shrink-0 rotate-45" />

                        <span className="w-12 bg-secondary group-hover:w-20 h-[2px] rounded-full transition-all duration-300" />
                    </div>
                </div>

                {/* Left Aligned Paragraph */}

                <p className="mt-3 text-text sm:text-[14px] flex-1 text-left text-[13px] leading-[1.75]">{item.desc}</p>
            </div>

            {/* Learn More Button - Always 15px From Bottom */}

            <div className="right-5 sm:right-6 xl:right-7 absolute bottom-[15px] z-20">
                <Link
                    href={route(item.route)}
                    aria-label={`Learn more about ${item.title}`}
                    className="gap-2 border-primary bg-primary px-4 py-2.5 font-semibold text-background hover:border-secondary hover:bg-secondary hover:shadow-md focus-visible:outline-primary inline-flex min-h-[40px] w-fit items-center justify-center rounded-full border text-[12px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.97]">
                    Learn More
                    <ArrowUpRight size={16} strokeWidth={1.8} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0 transition-transform duration-300" />
                </Link>
            </div>
        </article>
    );
}

// ============================================
// REGULATORY COMPLIANCE PAGE
// ============================================

export default function Index() {
    return (
        <PublicLayout>
            <Head title="Regulatory Compliance" />

            {/* Hero Section */}

            <Hero />

            {/* Regulatory Compliance Section */}

            <section className="bg-background/50 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
                <div className="max-w-7xl relative mx-auto">
                    {/* Section Heading */}

                    <SectionTitle />

                    {/* Compliance Cards Grid */}

                    <div className="gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-7 grid grid-cols-1 items-stretch">
                        {subPages.map((item) => (
                            <ComplianceCard key={item.route} item={item} />
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
