import { Link } from "@inertiajs/react";

import {
    ArrowUpRight,
    MapPin,
} from "lucide-react";

import APP_CONFIG from "@/Pages/Config";

function DiamondLine({ className = "" }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 400 18"
            fill="none"
            stroke="currentColor"
            className={`
                pointer-events-none
                h-[18px] w-full
                text-secondary
                ${className}
            `}
        >
            <path
                d="M0 9H193M207 9H400"
                strokeWidth="1"
            />

            <path
                d="M200 2L207 9L200 16L193 9Z"
                strokeWidth="1.3"
            />
        </svg>
    );
}


function HeroBottomWave() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none
                absolute inset-x-0 bottom-[-1px]
                z-20 w-full
                h-[45px]
                sm:h-[60px]
                lg:h-[85px]
                xl:h-[100px]
            "
        >
            <svg
                viewBox="0 0 1440 120"
                preserveAspectRatio="none"
                className="block h-full w-full"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Primary Wave */}

                <path
                    d="
                        M0 0
                        C90 70 180 79 320 73
                        C470 66 570 54 720 70
                        L720 120
                        L0 120Z
                    "
                    fill="currentColor"
                    className="text-primary"
                />

                {/* Secondary Wave */}

                <path
                    d="
                        M720 83
                        C890 76 1020 72 1140 47
                        C1250 24 1340 -2 1440 18
                        L1440 120
                        L720 120Z
                    "
                    fill="currentColor"
                    className="text-secondary"
                />

                {/* Accent Decorative Line */}

                <path
                    d="
                        M0 93
                        C120 52 220 55 360 68
                        C520 82 670 59 820 72
                        C980 85 1100 45 1220 29
                        C1310 17 1380 12 1440 34
                    "
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-accent"
                />

                {/* Background Wave */}

                <path
                    d="
                        M0 108
                        C100 56 220 63 360 76
                        C520 91 650 66 810 80
                        C960 94 1080 61 1190 51
                        C1300 40 1380 47 1440 76
                        L1440 120
                        L0 120Z
                    "
                    fill="currentColor"
                    className="text-background"
                />
            </svg>
        </div>
    );
}


function HeroButton({
    button,
    variant = "primary",
}) {
    if (button?.show === false || !button?.label || !button?.href) {
        return null;
    }

    const ButtonIcon = button.icon;

    const baseClass = `
        group inline-flex
        min-h-[44px] min-w-0
        items-center justify-center
        gap-1.5 sm:gap-2
        rounded-xl border
        px-2 sm:px-3 py-3
        text-[11px] sm:text-[12px]
        font-semibold
        transition-all duration-300
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-primary
        active:scale-[0.98]
    `;

    const variantClass =
        variant === "primary"
            ? `
                border-primary
                bg-primary
                text-background
                hover:border-secondary
                hover:bg-secondary
            `
            : `
                border-accent
                bg-accent
                text-heading
                hover:border-primary
                hover:bg-primary
                hover:text-background
            `;

    const external = /^(https?:\/\/|mailto:|tel:|#|\/\/)/i.test(button.href);
    const ButtonLink = external ? "a" : Link;

    return (
        <ButtonLink
            href={button.href}
            className={`${baseClass} ${variantClass}`}
        >
            {ButtonIcon && (
                <ButtonIcon
                    size={16}
                    strokeWidth={1.7}
                    className="shrink-0"
                />
            )}

            {button.label}

            {variant === "primary" && (
                <ArrowUpRight
                    size={15}
                    className="
                        hidden shrink-0 sm:block
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                    "
                />
            )}
        </ButtonLink>
    );
}

function SquareBlurCard({
    title,
    subtitle,
    description,
    icon: Icon,
    primaryButton,
    secondaryButton,
}) {
    const SubtitleIcon = Icon || MapPin;

    const hasPrimaryButton =
        primaryButton?.show !== false && primaryButton?.label && primaryButton?.href;

    const hasSecondaryButton =
        secondaryButton?.show !== false && secondaryButton?.label && secondaryButton?.href;

    return (
        <div
            className="
                relative isolate z-10
                w-full max-w-[490px]
                overflow-hidden
                rounded-2xl
                border border-white/70
                bg-background/80
                p-[15px]
                shadow-xl
                backdrop-blur-[1px]
                sm:p-[20px]
                lg:max-w-[500px]
                xl:max-w-[540px]
            "
        >
            {/* Left Accent Border */}

            <span
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute inset-y-0 left-0
                    w-[3px]
                    bg-secondary
                "
            />

            {/* Animated Content */}

            <div
                className="
                    relative
                    motion-safe:animate-[pageHeroContentIn_0.6s_ease-out_both]
                "
            >

                {subtitle && (
                    <div
                        className="
                            inline-flex w-fit
                            items-center gap-2
                            border border-primary/15
                            bg-primary/10
                            px-3 py-1.5
                            text-[11px]
                            font-semibold uppercase
                            tracking-[0.10em]
                            text-primary
                        "
                    >
                        <SubtitleIcon
                            size={14}
                            strokeWidth={1.8}
                            className="shrink-0"
                        />

                        {subtitle}
                    </div>
                )}


                <h1
                    className={`
                        ${subtitle ? "mt-4" : ""}
                        font-serif
                        text-[clamp(28px,4vw,52px)]
                        font-medium
                        leading-[1.08]
                        tracking-[-0.035em]
                        text-heading
                    `}
                >
                    {title}
                </h1>


                <DiamondLine
                    className="
                        mt-3
                        max-w-[200px]
                    "
                />


                {description && (
                    <p
                        className="
                            mt-3
                            max-w-[440px]
                            text-[13px]
                            leading-[1.8]
                            text-text
                            sm:text-[14px]
                            lg:text-[15px]
                        "
                    >
                        {description}
                    </p>
                )}

                {(hasPrimaryButton ||
                    hasSecondaryButton) && (
                    <div
                        className={`
                            mt-5 grid
                            items-center gap-2

                            ${
                                hasPrimaryButton &&
                                hasSecondaryButton
                                    ? "grid-cols-1 sm:grid-cols-2"
                                    : "grid-cols-1 max-w-[240px]"
                            }
                        `}
                    >
                        <HeroButton
                            button={primaryButton}
                            variant="primary"
                        />

                        <HeroButton
                            button={secondaryButton}
                            variant="secondary"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}


export default function PageHero({
    title,
    subtitle,
    description,
    image = "Home0.webp",
    alt,
    icon: Icon,

    height = `
        min-h-[380px]
        sm:min-h-[420px]
        lg:min-h-[450px]
        xl:min-h-[500px]
    `,

    primaryButton,
    secondaryButton,

    imagePosition = "50% 50%",
}) {
    const origin = (APP_CONFIG.ORIGIN || "").replace(/\/+$/, "");

    const imageSrc =
        /^(https?:\/\/|\/|data:|blob:)/i.test(image)
            ? image
            : `${origin}/images/hero/${image}`;

    return (
        <section
            className={`
                relative isolate
                w-full overflow-hidden
                bg-background
                ${height}
            `}
        >

            <div
                className="
                    pointer-events-none
                    absolute inset-0
                    -z-20
                    overflow-hidden
                "
            >
                <img
                    src={imageSrc}
                    alt={alt || title}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    style={{
                        objectPosition: imagePosition,
                    }}
                    className="
                        absolute inset-0
                        h-full w-full
                        object-cover
                    "
                />
            </div>

            <div
                className={`
                    relative mx-auto
                    flex w-full
                    flex-col
                    items-start
                    justify-end

                    px-[10px]
                    pt-[70px]
                    pb-[55px]

                    sm:px-[15px]
                    sm:pt-[80px]
                    sm:pb-[75px]

                    lg:px-[20px]
                    lg:pt-[90px]
                    lg:pb-[100px]

                    xl:pb-[115px]

                    ${height}
                `}
            >
                {/* Left Content Blur Card */}

                <SquareBlurCard
                    title={title}
                    subtitle={subtitle}
                    description={description}
                    icon={Icon}
                    primaryButton={primaryButton}
                    secondaryButton={secondaryButton}
                />
            </div>

            <HeroBottomWave />

            <style>{`
                @keyframes pageHeroContentIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </section>
    );
}