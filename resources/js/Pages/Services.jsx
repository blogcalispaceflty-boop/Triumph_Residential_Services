import PublicLayout from "@/Layouts/PublicLayout";
import APP_CONFIG from "@/Pages/Config";
import {
    Wrench,
    Phone,
    Mail,
    Globe,
    FileText,
    UserCog,
    ArrowUpRight,
    Info,
    LayoutGrid,
} from "lucide-react";

const PHONE_HREF = `tel:${(APP_CONFIG.PHONE_RAW || APP_CONFIG.PHONE || "").replace(/[^\d+]/g, "")}`;

const services = [
    {
        id: 1,
        title: "Work Order",
        subtitle: "Submit your maintenance requests effortlessly.",
        icon: Wrench,
        image_status: false,
        notes: [
            "If you don't receive work order confirmation within 24 hours (working days only), please contact us.",
            "If work isn't completed within 5 days, please reach out using the contact information below.",
        ],
        contacts: [
            {
                icon: Phone,
                value: "213-797-0311",
                link: "tel:2137970311",
            },
            {
                icon: Mail,
                value: "workorder@triumphresidential.com",
                link: "mailto:workorder@triumphresidential.com",
            },
        ],
        buttonText: "Go to Work Order",
        buttonLink: "https://workorder.triumphresidential.com/maintenance-request/select-type",
    },
    {
        id: 2,
        title: "Rent Cafe",
        subtitle: "Pay your rent securely online anytime.",
        image: "https://cdngeneral.rentcafe.com/content/images/LogoRentCafeBlack.png",
        image_status: true,
        increse_LogoHight: true,
        imageAlt: "Rent Cafe Logo",
        notes: ["Charges may apply through RentCafe depending on the type of payment."],
        contacts: [
            {
                icon: Phone,
                value: "213-358-2997",
                link: "tel:2133582997",
            },
            {
                icon: Mail,
                value: "rentcafe@triumphresidential.com",
                link: "mailto:rentcafe@triumphresidential.com",
            },
        ],
        buttonText: "Go to Rent Cafe",
        buttonLink: "https://www.rentcafe.com/residentservices/apartmentsforrent/userlogin.aspx",
    },
    {
        id: 3,
        title: "Parking",
        subtitle: "Manage your residential parking account online.",
        image: "/images/parking-portal-logo.png",
        image_status: true,
        increse_LogoHight: true,
        imageAlt: "Parking Portal Logo",
        notes: ["Manage your parking insurance and vehicle registration documents."],
        contacts: [
            {
                icon: Phone,
                value: "213-797-0311",
                link: "tel:2137970311",
            },
        ],
        buttonText: "Go to Parking",
        buttonLink: "https://parking.triumphresidential.com/login",
    },
    {
        id: 4,
        title: "Rental Application Form",
        subtitle: "Apply online for your rental application quickly and easily.",
        icon: FileText,
        image_status: false,
        notes: ["Complete and submit your rental application online. Need assistance? Reach out to our leasing team below."],
        contacts: [
            ...(APP_CONFIG.PHONE
                ? [
                      {
                          icon: Phone,
                          value: APP_CONFIG.PHONE,
                          link: PHONE_HREF,
                      },
                  ]
                : []),
            ...(APP_CONFIG.EMAIL
                ? [
                      {
                          icon: Mail,
                          value: APP_CONFIG.EMAIL,
                          link: `mailto:${APP_CONFIG.EMAIL}`,
                      },
                  ]
                : []),
        ],
        buttonText: "Apply Now",
        buttonLink: "https://ersila.com/rental-application",
        accentButton: true,
    },
    {
        id: 5,
        title: "Annual Recertification",
        subtitle: "Complete your annual recertification through Triumph Residential.",
        icon: Globe,
        image_status: false,
        notes: ["Prepare and submit your income, household, and required document updates for your annual review online."],
        contacts: [
            ...(APP_CONFIG.PHONE
                ? [
                      {
                          icon: Phone,
                          value: APP_CONFIG.PHONE,
                          link: PHONE_HREF,
                      },
                  ]
                : []),
        ],
        buttonText: "Go to Annual Recertification",
        buttonLink: "https://ap.triumphresidential.com/",
    },
    {
        id: 6,
        title: "Resident Info Update",
        subtitle: "Update your resident profile and contact information securely online.",
        icon: UserCog,
        image_status: false,
        notes: ["Keep your household contact details, phone number, and email preferences accurate and up to date."],
        contacts: [
            ...(APP_CONFIG.EMAIL
                ? [
                      {
                          icon: Mail,
                          value: APP_CONFIG.EMAIL,
                          link: `mailto:${APP_CONFIG.EMAIL}`,
                      },
                  ]
                : []),
        ],
        buttonText: "Update Info",
        buttonLink: "https://resident.ersila.com/resident-signup",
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

function SectionHeading() {
    return (
        <div className="mb-8 sm:mb-10 lg:mb-12 relative text-center">
            <div className="mb-4 gap-2 border-primary/15 bg-white px-4 py-1.5 mx-auto inline-flex items-center rounded-full border shadow-sm">
                <LayoutGrid size={14} strokeWidth={1.8} className="text-secondary" />
                <span className="font-bold text-primary text-[10.5px] sm:text-[11px] tracking-[0.18em] uppercase">Resident Services Portal</span>
            </div>

            <h1 className="font-serif font-bold tracking-tight text-heading text-[28px] sm:text-[40px] lg:text-[46px] leading-[1.12]">
                TRIUMPH <span className="text-secondary">RESIDENTIAL</span> SERVICES
            </h1>

            <DiamondLine className="mt-3.5 mx-auto max-w-[320px]" />

            <p className="mt-3 max-w-xl leading-relaxed text-text text-[13.5px] sm:text-[15px] mx-auto">
                Select a service below to access resident portals, submit applications, or update your information.
            </p>
        </div>
    );
}

function ServiceLogo({ service }) {
    const Icon = service.icon || Globe;

    if (service.image_status) {
        return (
            <div className="flex h-[64px] sm:h-[70px] w-[175px] items-center justify-center overflow-hidden rounded-2xl border border-primary/15 bg-background/60 px-3.5 py-2.5">
                <img
                    src={service.image}
                    alt={service.imageAlt}
                    className={`h-full object-contain transition-transform duration-300 group-hover:scale-105 ${service.increse_LogoHight ? "w-full" : "w-[82px]"}`}
                />
            </div>
        );
    }

    return (
        <div
            className={`grid size-[60px] sm:size-[64px] shrink-0 place-items-center rounded-2xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105 ${
                service.accentButton ? "bg-secondary" : "bg-primary"
            }`}>
            <Icon size={28} strokeWidth={1.7} />
        </div>
    );
}

function ServiceNote({ note }) {
    return (
        <div className="flex items-start gap-2.5 rounded-xl border border-primary/10 border-l-[3px] border-l-secondary bg-background/70 px-3 py-2.5">
            <Info size={15} strokeWidth={1.8} className="mt-0.5 shrink-0 text-secondary" />
            <p className="text-[12px] sm:text-[12.5px] leading-[1.6] text-text">{note}</p>
        </div>
    );
}

function ContactItem({ contact }) {
    const Icon = contact.icon || Info;

    return (
        <a
            href={contact.link}
            className="group/contact flex min-w-0 items-center gap-2.5 rounded-xl border border-primary/10 bg-white px-3 py-2 transition-colors duration-200 hover:border-secondary/40 hover:bg-background/70">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/[0.08] text-secondary transition-colors group-hover/contact:bg-secondary group-hover/contact:text-white">
                <Icon size={15} strokeWidth={1.8} />
            </span>
            <span className="min-w-0 text-[12px] font-medium leading-snug text-heading break-all transition-colors group-hover/contact:text-secondary">
                {contact.value}
            </span>
        </a>
    );
}

function ServiceButton({ service }) {
    return (
        <a
            href={service.buttonLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`group/btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-center text-[11.5px] sm:text-[12px] font-bold tracking-[0.06em] text-white uppercase shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] ${
                service.accentButton
                    ? "bg-secondary hover:bg-accent focus-visible:outline-secondary"
                    : "bg-primary hover:bg-secondary focus-visible:outline-primary"
            }`}>
            <span>{service.buttonText}</span>
            <ArrowUpRight size={16} strokeWidth={2} className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </a>
    );
}

function ServiceCard({ service, index }) {
    return (
        <article className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border-[1.5px] border-primary/20 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl sm:p-6">
            <span aria-hidden="true" className={`inset-x-0 top-0 absolute h-[4px] ${service.accentButton ? "bg-secondary" : "bg-primary"}`} />

            <div className="flex items-start justify-between gap-3 pt-1">
                <ServiceLogo service={service} />

                <span
                    aria-hidden="true"
                    className="inline-flex h-8 min-w-[36px] items-center justify-center rounded-full bg-primary/[0.07] px-2.5 font-serif text-[12px] font-bold tracking-wider text-primary">
                    {String(index + 1).padStart(2, "0")}
                </span>
            </div>

            <div className="mt-4">
                <h2 className="font-serif text-[22px] sm:text-[25px] leading-[1.18] font-bold tracking-tight text-heading">{service.title}</h2>
                <p className="mt-1.5 text-[13px] sm:text-[13.5px] leading-[1.6] text-text">{service.subtitle}</p>
                <DiamondLine className="my-3.5" />
            </div>

            {service.notes?.length > 0 && (
                <div className="space-y-2">
                    {service.notes.map((note, noteIndex) => (
                        <ServiceNote key={noteIndex} note={note} />
                    ))}
                </div>
            )}

            {service.contacts?.length > 0 && (
                <div className="mt-3 space-y-2">
                    {service.contacts.map((contact, contactIndex) => (
                        <ContactItem key={contactIndex} contact={contact} />
                    ))}
                </div>
            )}

            <div className="mt-auto pt-5">
                <ServiceButton service={service} />
            </div>
        </article>
    );
}

export default function Services() {
    return (
        <PublicLayout>
            <div className="bg-background font-sans text-text px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16 relative isolate flex flex-col overflow-hidden">
                <div className="max-w-7xl relative mx-auto flex w-full flex-1 flex-col">
                    <SectionHeading />

                    <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
                        {services.map((service, index) => (
                            <ServiceCard key={service.id} service={service} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
