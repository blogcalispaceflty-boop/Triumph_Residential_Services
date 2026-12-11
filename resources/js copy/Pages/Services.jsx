import { Wrench, Phone, Mail, Bell, CalendarCheck, ArrowUpRight, Clock, Info, Copyright, LayoutGrid } from "lucide-react";

const services = [
    {
        id: 1,
        title: "Work Order",
        subtitle: "Submit your maintenance requests effortlessly",
        image: "https://img.icons8.com/fluency/96/clipboard-list.png",
        icon: "fas fa-tools",
        icon_status: true,
        image_status: false,
        imageAlt: "Work Order Icon",
        notes: [
            "If you don't receive work order confirmation within 24 hours (working days only), please contact us:",
            "If work isn't completed within 5 days, please reach out using the contact information above.",
        ],
        contacts: [
            {
                icon: "fas fa-phone-alt",
                value: "213-797-0311",
                isLink: false,
            },
            {
                icon: "fas fa-envelope",
                value: "workorder@triumphresidential.com",
                isLink: true,
                link: "mailto:workorder@triumphresidential.com",
            },
        ],
        buttonText: "GO TO WORK ORDER",
        buttonLink: "https://workorder.triumphresidential.com/maintenance-request/select-type",
        isDisabled: false,
        showBadge: false,
    },
    {
        id: 2,
        title: "Rent Cafe",
        subtitle: "Pay Your Rent Online",
        image: "https://cdngeneral.rentcafe.com/content/images/LogoRentCafeBlack.png",
        image_status: true,
        increse_LogoHight: true,
        imageAlt: "Rent Cafe Logo",
        notes: ["Charges may apply through RentCafe depending on the type of payment."],
        contacts: [
            {
                icon: "fas fa-phone-alt",
                value: "213-358-2997",
                isLink: false,
            },
            {
                icon: "fas fa-envelope",
                value: "rentcafe@triumphresidential.com",
                isLink: true,
                link: "mailto:rentcafe@triumphresidential.com",
            },
        ],
        buttonText: "GO TO RENT CAFE",
        buttonLink: "https://www.rentcafe.com/residentservices/apartmentsforrent/userlogin.aspx",
        isDisabled: false,
        showBadge: false,
    },
    {
        id: 3,
        title: "Parking",
        subtitle: "Excel Residential Parking",
        image: "https://parking.triumphresidential.com/Images/Logo2.svg",
        image_status: true,
        increse_LogoHight: false,
        imageAlt: "Parking Icon",
        notes: ["Manage your parking Insurance and registration Documents."],
        contacts: [
            {
                icon: "fas fa-phone-alt",
                value: "213-797-0311",
                isLink: false,
            },
        ],
        buttonText: "GO TO PARKING",
        buttonLink: "https://parking.triumphresidential.com/login",
        isDisabled: false,
        showBadge: false,
    },
    {
        id: 4,
        title: "Annual Recertification",
        subtitle: "Stay compliant with updated documents",
        image: "https://img.icons8.com/fluency/96/calendar-check.png",
        image_status: false,
        imageAlt: "Recertification Icon",
        notes: ["Prepare your income, household, and document updates for annual review."],
        contacts: [
            {
                icon: "fas fa-bell",
                value: "Get notified when portal launches",
                isLink: false,
            },
        ],
        buttonText: "COMING SOON",
        buttonLink: "#",
        isDisabled: true,
        showBadge: true,
        badgeText: "COMING SOON",
    },
];

const ICON_MAP = {
    "fas fa-tools": Wrench,
    "fas fa-phone-alt": Phone,
    "fas fa-envelope": Mail,
    "fas fa-bell": Bell,
};

function DiamondLine({ className = "" }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 400 18" fill="none" stroke="currentColor" className={`text-primary/50 pointer-events-none h-[18px] w-full ${className} `}>
            <path d="M0 9H193 M207 9H400" strokeWidth="1" />

            <path d="M200 2L207 9L200 16L193 9Z" strokeWidth="1.3" />
        </svg>
    );
}

function CardArtwork() {
    return (
        <>
            <svg
                aria-hidden="true"
                viewBox="0 0 220 160"
                fill="none"
                preserveAspectRatio="none"
                className="right-0 top-0 sm:h-[135px] sm:w-[190px] pointer-events-none absolute -z-10 h-[120px] w-[170px]">
                <path
                    className="fill-secondary"
                    d="
                        M220 0H0
                        C40 30 70 30 100 65
                        C130 95 180 95 220 160Z
                    "
                />

                <path
                    className="fill-primary"
                    d="
                        M220 0H35
                        C80 20 90 50 130 70
                        C170 90 195 90 220 125Z
                    "
                />

                <path
                    className="fill-background/10"
                    d="
                        M220 0H35
                        C85 15 145 5 220 45Z
                    "
                />

                <path
                    className="stroke-background/80"
                    strokeWidth="1.5"
                    d="
                        M18 0
                        C65 28 82 40 115 72
                        S190 110 220 145
                    "
                />
            </svg>

            <svg
                aria-hidden="true"
                viewBox="0 0 300 100"
                preserveAspectRatio="none"
                fill="none"
                className="bottom-0 left-0 pointer-events-none absolute -z-10 h-[68px] w-[75%] origin-bottom-left transition-transform duration-500 group-hover:scale-105">
                <path
                    className="fill-accent/25"
                    d="
                        M0 15
                        C65 60 100 50 160 75
                        S260 90 300 100H0Z
                    "
                />

                <path
                    className="fill-primary/5"
                    d="
                        M0 40
                        C55 72 100 65 155 90
                        L230 100H0Z
                    "
                />

                <path
                    className="stroke-secondary/25"
                    strokeWidth="1.5"
                    d="
                        M0 25
                        C65 65 100 55 160 80
                        S260 95 300 100
                    "
                />
            </svg>
        </>
    );
}

function SectionHeading() {
    return (
        <div className="mb-10 lg:mb-12 relative text-center">
            <div className="mb-5 gap-2 border-primary/15 bg-primary/5 px-4 py-2 mx-auto inline-flex items-center rounded-full border">
                <LayoutGrid size={15} strokeWidth={1.8} className="text-primary" />

                <span className="font-bold text-primary text-[11px] tracking-[0.18em] uppercase">Resident Services Portal</span>
            </div>

            <h1 className="font-serif font-bold tracking-tight text-heading sm:text-[42px] lg:text-[48px] text-[32px] leading-[1.15]">
                TRIUMPH <span className="text-secondary">RESIDENTIAL</span> SERVICES
            </h1>

            <DiamondLine className="mt-4 mx-auto max-w-[380px]" />

            <p className="mt-3 max-w-xl leading-relaxed text-text sm:text-[15px] mx-auto text-[14px]">Select a service below to get started</p>
        </div>
    );
}

function ServiceLogo({ service }) {
    const Icon = ICON_MAP[service.icon] || CalendarCheck;

    return (
        <div className="relative flex min-h-[95px] items-center justify-start">
            {service.image_status ? (
                <div className="border-primary/15 bg-white p-3 shadow-sm relative flex h-[78px] w-[145px] items-center justify-center overflow-hidden rounded-[17px] border">
                    <img
                        src={service.image}
                        alt={service.imageAlt}
                        className={`h-full object-contain transition-transform duration-300 group-hover:scale-105 ${service.increse_LogoHight ? "w-full" : "w-[85px]"} `}
                    />
                </div>
            ) : (
                <div className="text-background relative isolate grid size-[76px] shrink-0 place-items-center">
                    <svg aria-hidden="true" viewBox="0 0 80 80" fill="none" className="inset-0 pointer-events-none absolute -z-10 h-full w-full">
                        <rect width="80" height="80" rx="22" className="fill-secondary" />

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
                            className="stroke-background/60"
                            strokeWidth="1.3"
                            d="
                                M80 44
                                C65 53 66 76 42 79
                            "
                        />
                    </svg>

                    <Icon size={34} strokeWidth={1.6} className="transition-transform duration-300 group-hover:scale-110" />
                </div>
            )}
        </div>
    );
}

function ServiceNote({ note }) {
    return (
        <div className="gap-2.5 rounded-xl border-primary/10 border-l-secondary bg-background/80 px-3 py-3 relative isolate flex items-start overflow-hidden border border-l-[3px]">
            <Info size={17} strokeWidth={1.8} className="mt-0.5 text-secondary shrink-0" />

            <p className="text-text text-[12px] leading-[1.75]">{note}</p>
        </div>
    );
}

function ContactItem({ contact }) {
    const Icon = ICON_MAP[contact.icon] || Info;

    return (
        <div className="min-w-0 gap-3 rounded-xl border-primary/10 bg-white px-3 py-2.5 hover:border-primary/25 hover:bg-background flex items-center border transition-colors duration-300">
            <span className="size-9 bg-primary/10 text-primary grid shrink-0 place-items-center rounded-[10px]">
                <Icon size={17} strokeWidth={1.7} />
            </span>

            {contact.isLink ? (
                <a href={contact.link} className="min-w-0 font-medium leading-relaxed text-text hover:text-secondary text-[12px] break-all transition-colors duration-300">
                    {contact.value}
                </a>
            ) : (
                <span className="min-w-0 font-medium leading-relaxed text-text text-[12px] break-words">{contact.value}</span>
            )}
        </div>
    );
}

function ServiceButton({ service }) {
    const buttonClass = `
        inline-flex min-h-[46px]
        w-full items-center
        justify-center gap-2.5

        rounded-full border
        px-4 py-3

        text-center text-[12px]
        font-bold tracking-wide

        transition-all duration-300

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-primary
    `;

    if (service.isDisabled) {
        return (
            <button type="button" disabled className={` ${buttonClass} border-primary/10 bg-primary/10 text-primary/60 cursor-not-allowed`}>
                {service.buttonText}

                <Clock size={17} strokeWidth={1.7} className="shrink-0" />
            </button>
        );
    }

    return (
        <a
            href={service.buttonLink}
            target="_blank"
            rel="noopener noreferrer"
            className={` ${buttonClass} border-primary bg-primary text-background hover:-translate-y-0.5 hover:border-secondary hover:bg-secondary hover:shadow-md active:scale-[0.98]`}>
            {service.buttonText}

            <ArrowUpRight size={18} strokeWidth={1.8} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0 transition-transform duration-300" />
        </a>
    );
}

function ServiceCard({ service, index }) {
    return (
        <article
            className={`group min-w-0 border-primary/15 bg-white p-5 shadow-sm sm:p-6 relative isolate flex h-full flex-col overflow-hidden rounded-[28px] border transition-all duration-300 ${
                service.isDisabled ? "border-dashed" : `hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl`
            } `}>
            <CardArtwork />

            <span aria-hidden="true" className="right-5 top-4 font-bold tracking-widest text-background absolute text-[14px]">
                {String(index + 1).padStart(2, "0")}
            </span>

            <ServiceLogo service={service} />

            <div className="mt-4">
                <div className="gap-2 flex flex-wrap items-center">
                    <h2 className="font-serif font-bold tracking-tight text-heading sm:text-[30px] text-[27px] leading-[1.15]">{service.title}</h2>

                    {service.showBadge && (
                        <span className="gap-1.5 border-secondary/20 bg-accent/25 px-2.5 py-1 font-bold tracking-wide text-primary inline-flex items-center rounded-full border text-[9px]">
                            <Clock size={11} strokeWidth={1.8} />

                            {service.badgeText}
                        </span>
                    )}
                </div>

                <p className="mt-2 font-medium leading-relaxed text-text text-[13px]">{service.subtitle}</p>

                <DiamondLine className="my-4" />
            </div>

            <div className="space-y-2.5">
                {service.notes.map((note, index) => (
                    <ServiceNote key={index} note={note} />
                ))}
            </div>

            <div className="mt-4 space-y-2">
                {service.contacts.map((contact, index) => (
                    <ContactItem key={index} contact={contact} />
                ))}
            </div>

            <div className="pt-6 mt-auto">
                <ServiceButton service={service} />
            </div>
        </article>
    );
}

export default function Services() {
    return (
        <div className="bg-background font-sans text-text px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16 relative isolate flex min-h-screen flex-col overflow-hidden">
            <div className="max-w-7xl relative mx-auto flex w-full flex-1 flex-col">
                <SectionHeading />

                <div className="gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3 grid grid-cols-1 items-stretch">
                    {services.map((service, index) => (
                        <ServiceCard key={service.id} service={service} index={index} />
                    ))}
                </div>

                <footer className="pt-12 mt-auto">
                    <DiamondLine className="mx-auto max-w-[400px]" />

                    <div className="mt-4 gap-1.5 text-text/70 flex flex-wrap items-center justify-center text-center text-[12px]">
                        <Copyright size={13} strokeWidth={1.7} />

                        <span>2025 Triumph Residential. All rights reserved.</span>
                    </div>
                </footer>
            </div>
        </div>
    );
}
