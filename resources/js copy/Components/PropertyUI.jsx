import { Head, Link } from "@inertiajs/react";
import { ArrowRight, CalendarDays } from "lucide-react";
import APP_CONFIG from "@/Pages/Config";

export function SEO({
    title,
    description,
    path,
    image = APP_CONFIG.SEO.IMAGE,
}) {
    const fullTitle = `${title} | ${APP_CONFIG.APPNAME}`;
    const url = `${APP_CONFIG.ORIGIN}${path}`;
    return (
        <Head title={fullTitle}>
            <meta
                head-key="description"
                name="description"
                content={description}
            />
            <link head-key="canonical" rel="canonical" href={url} />
            <meta head-key="og:title" property="og:title" content={fullTitle} />
            <meta
                head-key="og:description"
                property="og:description"
                content={description}
            />
            <meta head-key="og:url" property="og:url" content={url} />
            <meta head-key="og:type" property="og:type" content="website" />
            <meta
                head-key="og:image"
                property="og:image"
                content={`${APP_CONFIG.ORIGIN}${image}`}
            />
            <meta
                head-key="twitter:card"
                name="twitter:card"
                content="summary_large_image"
            />
        </Head>
    );
}
export const wrap = "relative mx-auto w-full px-5 sm:px-8 lg:w-[70vw] lg:px-0";
export const button =
    "inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-primary bg-gradient-to-r from-black/20 to-black/20 px-6 py-3 text-sm font-semibold text-white transition hover:from-black/30 hover:to-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
export const outline =
    "inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-primary/60 px-6 py-3 text-sm font-semibold text-heading transition hover:bg-primary/10";
export function Heading({ label, title, children }) {
    return (
        <div className="mb-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-heading">
                {label}
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-heading md:text-4xl">
                {title}
            </h2>
            <div className="my-4 h-[3px] w-20 bg-accent" />
            {children && (
                <p className="leading-relaxed text-text">{children}</p>
            )}
        </div>
    );
}
export function Art() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            <svg
                viewBox="0 0 180 120"
                className="absolute right-0 top-0 w-28 text-secondary/15 md:w-44"
                fill="currentColor"
            >
                <path d="M180 0H0Q70 25 115 75T180 120Z" />
                <path
                    d="M160 10Q70 50 95 110"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                />
            </svg>
            <svg
                viewBox="0 0 180 240"
                className="absolute bottom-0 left-0 w-24 text-secondary/15 md:w-40"
                fill="currentColor"
            >
                <path d="M0 0Q60 40 65 120T180 240H0Z" />
            </svg>
        </div>
    );
}
export function ArchImage({ src, alt }) {
    return (
        <div className="relative isolate pl-5 pt-5">
            <div
                aria-hidden="true"
                className="absolute left-0 top-0 -z-10 h-[88%] w-[84%] rounded-t-[50%] bg-accent"
            />
            <img
                src={src}
                alt={alt}
                loading="lazy"
                className="aspect-[5/4] w-full rounded-t-[50%] rounded-b-xl border-2 border-background object-cover"
            />
        </div>
    );
}
export function Cards({ items, columns = "sm:grid-cols-2 lg:grid-cols-3" }) {
    return (
        <div className={`grid grid-cols-1 gap-3 ${columns}`}>
            {items.map(([Icon, title, desc]) => (
                <article
                    key={title}
                    className="group rounded-2xl border border-secondary/20 bg-white/80 p-5 text-center transition hover:-translate-y-1 hover:border-primary/60 hover:bg-primary/10"
                >
                    <Icon
                        size={32}
                        strokeWidth={1.5}
                        className="mx-auto mb-3 text-heading"
                    />
                    <h3 className="font-semibold text-heading">{title}</h3>
                    {desc && (
                        <p className="mt-2 text-sm leading-relaxed text-text">
                            {desc}
                        </p>
                    )}
                </article>
            ))}
        </div>
    );
}
export function CTA({
    title = "Ready to Make Triumph Residential Your Home?",
    description = "Schedule a tour and discover comfortable living in Monterey Hills.",
    href = "/contact",
}) {
    return (
        <section className={`${wrap} pb-8`}>
            <div className="relative isolate overflow-hidden rounded-3xl bg-primary bg-gradient-to-r from-black/20 to-black/20 px-6 py-9 text-center text-background md:py-12">
                <Art />
                <div className="relative">
                    <h2 className="font-serif text-2xl font-semibold md:text-4xl">
                        {title}
                    </h2>
                    <p className="mt-3">{description}</p>
                    <Link
                        href={href}
                        className="mt-5 inline-flex items-center gap-3 rounded-full bg-background px-6 py-3 font-semibold text-heading hover:bg-white"
                    >
                        <CalendarDays size={18} />
                        Schedule a Tour
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
export function DistanceList({ title, rows }) {
    return (
        <section className="overflow-hidden rounded-2xl border border-secondary/20 bg-white/80">
            <h3 className="bg-secondary px-5 py-3 font-semibold text-background">
                {title}
            </h3>
            <div className="divide-y divide-secondary/20">
                {rows.map(([name, time, distance]) => (
                    <div
                        key={name}
                        className="flex flex-wrap items-center justify-between gap-2 px-5 py-4"
                    >
                        <span className="font-medium text-heading">{name}</span>
                        <span className="text-sm text-text">
                            {time} · {distance}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
