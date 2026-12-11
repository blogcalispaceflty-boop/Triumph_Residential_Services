import sources from "./hero-image-sources.json";

const mobileMedia = "(max-width: 639px)";

export default function ResponsiveHeroImage({ src, priority = false, loading = "eager", sizes = "100vw", ...props }) {
    const image = sources.images[src];

    return (
        <picture>
            {image?.mobileAvifSrcSet && <source type="image/avif" media={mobileMedia} srcSet={image.mobileAvifSrcSet} sizes="100vw" />}
            {image?.mobileSrcSet && <source media={mobileMedia} srcSet={image.mobileSrcSet} sizes="100vw" />}
            <img
                {...props}
                src={image?.src || src}
                srcSet={image?.srcSet}
                sizes={image ? sizes : undefined}
                width={image?.width}
                height={image?.height}
                fetchpriority={priority ? "high" : undefined}
                loading={loading}
                decoding={priority ? "auto" : "async"}
            />
        </picture>
    );
}



