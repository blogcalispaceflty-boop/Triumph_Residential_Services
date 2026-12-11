import ResponsiveHeroImage from "@/Components/ResponsiveHeroImage";
import { Link } from "@inertiajs/react";

import {
    ArrowUpRight,
    MapPin,
} from "lucide-react";


function DiamondLine({ className = "" }) {
    return (
        <div aria-hidden="true" className={`pointer-events-none flex w-full items-center ${className}`}>
            <span className="h-px flex-1 bg-secondary/75" />
            <span className="size-2 shrink-0 rotate-45 border-[1.5px] border-secondary bg-white" />
            <span className="h-px flex-1 bg-secondary/75" />
        </div>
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
        min-h-[38px] sm:min-h-[42px] min-w-0
        items-center justify-center
        gap-1.5 sm:gap-2
        rounded-full
        px-3 sm:px-5 py-2
        text-[11.5px] sm:text-[13px]
        font-semibold whitespace-nowrap
        shadow-sm
        transition-all duration-300
        focus-visible:outline-2
        focus-visible:outline-offset-2
        active:scale-[0.98]
    `;

    const variantClass =
        variant === "primary"
            ? `
                bg-primary
                text-white
                hover:bg-heading
                focus-visible:outline-primary
            `
            : `
                bg-secondary
                text-white
                hover:bg-accent
                focus-visible:outline-secondary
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
                    size={15}
                    strokeWidth={1.7}
                    className="shrink-0"
                />
            )}

            <span>{button.label}</span>

            {variant === "primary" && (
                <ArrowUpRight
                    size={14}
                    strokeWidth={2}
                    className="
                        shrink-0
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
                w-full max-w-none
                overflow-hidden
                rounded-[18px] sm:rounded-[20px]
                border-[1.5px] border-primary
                bg-white
                py-3.5 pr-4 pl-5
                shadow-[0_14px_35px_-10px_rgba(19,35,48,0.26)]
                sm:py-5 sm:pr-6 sm:pl-7
                lg:max-w-[465px]
                xl:max-w-[490px]
            "
        >
            {/* Left Accent Border */}

            <span
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute inset-y-0 left-0
                    w-[5px]
                    bg-secondary
                "
            />

            {/* Animated Content */}

            <div
                className="
                    relative
                "
            >

                {subtitle && (
                    <div
                        className="
                            inline-flex w-fit
                            items-center gap-1.5
                            rounded-md
                            bg-primary/[0.08]
                            px-2.5 py-1
                            text-[10px] sm:text-[10.5px]
                            font-medium uppercase
                            tracking-[0.12em]
                            text-heading
                        "
                    >
                        <SubtitleIcon
                            size={12}
                            strokeWidth={1.7}
                            className="shrink-0 text-heading"
                        />

                        {subtitle}
                    </div>
                )}


                <h1
                    className={`
                        ${subtitle ? "mt-2 sm:mt-2.5" : ""}
                        text-balance font-serif
                        text-[22px] sm:text-[28px] lg:text-[clamp(26px,3vw,36px)]
                        font-bold
                        leading-[1.12]
                        tracking-[-0.02em]
                        text-heading
                    `}
                >
                    {title}
                </h1>


                <DiamondLine className="mt-2.5 sm:mt-3" />


                {description && (
                    <p
                        className="
                            mt-2 sm:mt-2.5
                            text-[12px] sm:text-[13.5px]
                            leading-[1.55]
                            text-text
                        "
                    >
                        {description}
                    </p>
                )}

                {(hasPrimaryButton ||
                    hasSecondaryButton) && (
                    <div
                        className={`
                            mt-3.5 sm:mt-4 grid
                            items-center gap-2 sm:gap-3

                            ${
                                hasPrimaryButton &&
                                hasSecondaryButton
                                    ? "grid-cols-2"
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

    const imageSrc =
        /^(https?:\/\/|\/|data:|blob:)/i.test(image)
            ? image
            : `/images/hero/${image}`;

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
                <ResponsiveHeroImage
                    src={imageSrc}
                    alt={alt || title}
                    priority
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
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/55 via-heading/15 to-transparent lg:from-heading/30 lg:via-transparent"
                />
            </div>

            <div
                className={`
                    relative mx-auto
                    flex w-full
                    flex-col
                    items-stretch
                    justify-end

                    px-3
                    pt-32
                    pb-[52px]

                    sm:px-5
                    sm:pt-36
                    sm:pb-[75px]

                    lg:items-start
                    lg:px-6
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

        </section>
    );
}
