import { Link, usePage } from "@inertiajs/react";
import {
    Info,
    Database,
    Settings,
    UsersRound,
    ShieldCheck,
    LockKeyhole,
    FilePenLine,
    House,
    Mail,
    MapPin,
    ChevronRight,
    ArrowDown,
    CalendarDays,
    FileText,
    Scale,
} from "lucide-react";
import PublicLayout from "@/Layouts/PublicLayout";
import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

const icons = { Info, Database, Settings, UsersRound, ShieldCheck, LockKeyhole, FilePenLine, FileText, Scale };
function DiamondLine() {
    return (
        <div aria-hidden="true" className="my-4 gap-2 text-secondary flex items-center">
            <span className="h-px flex-1 bg-current/40" />
            <span className="size-2 rotate-45 border border-current" />
            <span className="h-px flex-1 bg-current/40" />
        </div>
    );
}
function Artwork() {
    return (
        <svg aria-hidden="true" viewBox="0 0 220 150" className="right-0 top-0 h-28 w-40 pointer-events-none absolute -z-10">
            <path className="fill-primary/5" d="M0 0H220V150C155 125 180 65 90 45Z" />
            <path className="fill-accent/25" d="M100 0H220V95C165 75 170 30 100 0Z" />
            <path className="stroke-secondary/25" fill="none" d="M60 0C160 35 125 85 220 125" />
        </svg>
    );
}
export default function LegalPage({ title, subtitle, description, icon, sections, lastUpdated, contactEmail, companyAddress }) {
    const { props } = usePage();
    const company = APP_CONFIG.APPNAME || props.BRAND_WORD || "Triumph Residential Services";
    const contact = APP_CONFIG.CONTACT_URL || "/contact";
    const email = contactEmail || APP_CONFIG.EMAIL || props.Email;
    const address = companyAddress || [APP_CONFIG.ADDRESS || props.Address_1, APP_CONFIG.ADDRESS_LINE2 || props.Address_2].filter(Boolean).join(", ");
    const renderText = (text) => text.replaceAll("Triumph Residential Services", company).replaceAll("[contact email]", email || "our contact page");
    return (
        <PublicLayout>
            <PageHero
                title={title}
                subtitle={subtitle}
                description={description}
                image="Home2.webp"
                alt={`${company} ${title}`}
                icon={icon}
                height="min-h-[300px] sm:min-h-[340px]"
                primaryButton={{ show: true, icon: House, label: "Back to Home", href: APP_CONFIG.HOME_URL || "/" }}
                secondaryButton={{ show: true, icon: Mail, label: "Contact Us", href: contact }}
            />
            <section className="bg-background px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                <div className="max-w-7xl mx-auto">
                    {lastUpdated && (
                        <p className="mb-6 gap-2 text-sm text-text flex items-center">
                            <CalendarDays size={17} /> Last updated: {lastUpdated}
                        </p>
                    )}
                    <div className="gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8 grid items-start">
                        <aside className="lg:sticky lg:top-28">
                            <nav aria-label={`${title} sections`} className="border-primary/10 bg-white p-5 shadow-sm relative isolate overflow-hidden rounded-[24px] border">
                                <Artwork />
                                <h2 className="font-serif text-xl font-bold text-heading">Policy Sections</h2>
                                <DiamondLine />
                                <div className="space-y-1">
                                    {sections.map((s) => (
                                        <a
                                            key={s.id}
                                            href={`#${s.id}`}
                                            className="gap-2 rounded-xl px-3 py-2.5 font-medium text-text hover:bg-primary/5 hover:text-primary flex items-start text-[13px] transition-colors">
                                            <ChevronRight size={16} className="mt-0.5 text-secondary shrink-0" />
                                            {s.title}
                                        </a>
                                    ))}
                                    <a href="#contact" className="gap-2 rounded-xl px-3 py-2.5 text-sm text-primary hover:bg-primary/5 flex items-center">
                                        <Mail size={16} /> Contact Us
                                    </a>
                                </div>
                            </nav>
                        </aside>
                        <div className="min-w-0 space-y-5">
                            {sections.map((s) => {
                                const Icon = icons[s.icon] || Info;
                                return (
                                    <article
                                        key={s.id}
                                        id={s.id}
                                        className="scroll-mt-32 border-primary/10 bg-white p-5 shadow-sm sm:p-7 lg:p-8 relative isolate overflow-hidden rounded-[26px] border">
                                        <Artwork />
                                        <div className="gap-4 flex items-center">
                                            <span className="size-12 bg-primary text-background grid shrink-0 place-items-center rounded-[14px]">
                                                <Icon size={24} strokeWidth={1.6} />
                                            </span>
                                            <h2 className="min-w-0 font-serif text-xl font-bold leading-tight text-heading sm:text-2xl">{s.title}</h2>
                                        </div>
                                        <DiamondLine />
                                        <div className="space-y-4 text-text sm:text-[15px] text-[14px] leading-[1.9]">
                                            {s.paragraphs.map((text, i) => (
                                                <p key={i}>{renderText(text)}</p>
                                            ))}
                                        </div>
                                    </article>
                                );
                            })}
                            <article
                                id="contact"
                                className="scroll-mt-32 border-primary/10 bg-white p-5 shadow-sm sm:p-7 lg:p-8 relative isolate overflow-hidden rounded-[26px] border">
                                <Artwork />
                                <div className="gap-4 flex items-center">
                                    <span className="size-12 bg-primary text-background grid shrink-0 place-items-center rounded-[14px]">
                                        <Mail size={24} />
                                    </span>
                                    <h2 className="font-serif text-2xl font-bold text-heading">Contact Us</h2>
                                </div>
                                <DiamondLine />
                                <p className="text-sm leading-relaxed text-text">
                                    For questions or concerns about {title}, please contact {company} through our contact page or the details below.
                                </p>
                                <div className="mt-5 gap-3 sm:grid-cols-2 grid">
                                    {email && (
                                        <div className="min-w-0 rounded-xl border-primary/10 bg-background p-4 border">
                                            <Mail size={22} className="mb-2 text-primary" />
                                            <h3 className="font-semibold text-heading">Email Address</h3>
                                            <a href={`mailto:${email}`} className="mt-2 text-sm text-primary block break-all hover:underline">
                                                {email}
                                            </a>
                                        </div>
                                    )}
                                    {address && (
                                        <div className="rounded-xl border-primary/10 bg-background p-4 border">
                                            <MapPin size={22} className="mb-2 text-primary" />
                                            <h3 className="font-semibold text-heading">Postal Address</h3>
                                            <p className="mt-2 text-sm text-text">{address}</p>
                                        </div>
                                    )}
                                </div>
                                <Link
                                    href={contact}
                                    className="mt-5 gap-2 bg-primary px-5 py-3 text-sm font-semibold text-background hover:bg-heading inline-flex items-center rounded-full">
                                    <Mail size={17} /> Contact Us
                                </Link>
                            </article>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
