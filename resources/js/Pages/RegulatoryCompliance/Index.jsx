import { Link } from "@inertiajs/react";
import { HandCoins, BadgeDollarSign, House, ArrowUpRight } from "lucide-react";

import PublicLayout from "@/Layouts/PublicLayout";
import Hero from "@/Pages/RegulatoryCompliance/Hero";

const subPages = [
    {
        title: "Low Income Housing Tax Credit",
        icon: HandCoins,
        desc: "Tax incentive program for affordable housing investments.",
        href: "/regulatory-compliance/lihtc",
    },
    {
        title: "Housing Choice Voucher Program Section 8",
        icon: BadgeDollarSign,
        desc: "Program for assisting very low-income families, the elderly, and the disabled to afford decent, safe, and sanitary housing in the private market.",
        href: "/regulatory-compliance/section-8",
    },
    {
        title: "Home Funds",
        icon: House,
        desc: "Grants to States to implement local housing strategies designed to increase homeownership and affordable housing opportunities for low and very low-income Americans.",
        href: "/regulatory-compliance/home-funds",
    },
];

function DiamondLine({ className = "" }) {
    return (
        <div aria-hidden="true" className={`pointer-events-none flex w-full items-center ${className}`}>
            <span className="h-px flex-1 bg-secondary/60" />
            <span className="size-2 shrink-0 rotate-45 border-[1.5px] border-secondary bg-white" />
            <span className="h-px flex-1 bg-secondary/60" />
        </div>
    );
}

function SectionTitle() {
    return (
        <div className="mb-10 lg:mb-12 relative text-center">
            <div className="mb-4 gap-3 flex items-center justify-center">
                <span className="w-8 bg-secondary h-px" />
                <span className="font-bold text-primary text-[11px] tracking-[0.2em] uppercase">Affordable Housing Programs</span>
                <span className="w-8 bg-secondary h-px" />
            </div>

            <div className="gap-5 flex items-center justify-center">
                <span className="w-16 bg-primary/25 sm:block lg:w-28 hidden h-px" />
                <h2 className="font-serif font-bold leading-tight tracking-tight text-heading sm:text-[42px] lg:text-[48px] text-[32px] italic">Regulatory Compliance</h2>
                <span className="w-16 bg-primary/25 sm:block lg:w-28 hidden h-px" />
            </div>

            <DiamondLine className="mt-3 mx-auto max-w-[320px]" />

            <p className="mt-3 max-w-2xl text-text sm:text-[15px] mx-auto text-[14px] leading-[1.8]">
                We offer comprehensive management services for the following affordable housing programs:
            </p>
        </div>
    );
}

function ComplianceCard({ item, index }) {
    const Icon = item.icon;

    return (
        <article className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border-[1.5px] border-primary/15 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl sm:p-7">
            <span aria-hidden="true" className="inset-x-0 top-0 absolute h-[4px] bg-primary transition-colors duration-300 group-hover:bg-secondary" />

            <div className="flex items-start justify-between gap-3 pt-1">
                <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-primary text-white shadow-sm transition-colors duration-300 group-hover:bg-secondary">
                    <Icon size={24} strokeWidth={1.7} />
                </span>

                <span
                    aria-hidden="true"
                    className="inline-flex h-8 min-w-[36px] items-center justify-center rounded-full bg-primary/[0.07] px-2.5 font-serif text-[12px] font-bold tracking-wider text-primary">
                    {String(index + 1).padStart(2, "0")}
                </span>
            </div>

            <div className="mt-5 flex flex-1 flex-col">
                <h3 className="font-serif text-[23px] sm:text-[25px] leading-[1.18] font-bold tracking-tight text-heading">{item.title}</h3>

                <span aria-hidden="true" className="mt-2.5 h-[2px] w-10 rounded-full bg-secondary transition-all duration-300 group-hover:w-16" />

                <p className="mt-3.5 flex-1 text-[13.5px] sm:text-[14px] leading-[1.7] text-text">{item.desc}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-primary/10">
                <Link
                    href={item.href}
                    aria-label={`Learn more about ${item.title}`}
                    className="group/btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[12px] font-bold tracking-[0.05em] text-white uppercase shadow-sm transition-all duration-300 hover:bg-secondary hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]">
                    <span>Learn More</span>
                    <ArrowUpRight size={16} strokeWidth={2} className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
            </div>
        </article>
    );
}

export default function Index() {
    return (
        <PublicLayout>
            <Hero />

            <section className="bg-background/50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 relative isolate overflow-hidden">
                <div className="max-w-7xl relative mx-auto">
                    <SectionTitle />

                    <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {subPages.map((item, index) => (
                            <ComplianceCard key={item.href} item={item} index={index} />
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
