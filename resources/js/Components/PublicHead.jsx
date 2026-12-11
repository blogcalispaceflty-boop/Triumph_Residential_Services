import { Head, usePage } from "@inertiajs/react";

export default function PublicHead() {
    const { seo } = usePage().props;
    if (!seo) return null;

    return (
        <Head>
            <title>{seo.title}</title>
            <meta head-key="robots" name="robots" content={seo.robots} />
            <meta head-key="description" name="description" content={seo.description} />
            {seo.keywords && <meta head-key="keywords" name="keywords" content={seo.keywords} />}
            <link head-key="canonical" rel="canonical" href={seo.canonical} />
            <meta head-key="og:title" property="og:title" content={seo.title} />
            <meta head-key="og:description" property="og:description" content={seo.description} />
            <meta head-key="og:type" property="og:type" content={seo.type} />
            <meta head-key="og:url" property="og:url" content={seo.canonical} />
            <meta head-key="og:image" property="og:image" content={seo.image} />
            <meta head-key="og:site_name" property="og:site_name" content="Triumph Residential Services" />
            <meta head-key="twitter:card" name="twitter:card" content="summary_large_image" />
            <meta head-key="twitter:title" name="twitter:title" content={seo.title} />
            <meta head-key="twitter:description" name="twitter:description" content={seo.description} />
            <meta head-key="twitter:image" name="twitter:image" content={seo.image} />
        </Head>
    );
}
