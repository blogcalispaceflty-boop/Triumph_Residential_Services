import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import Hero from '@/Pages/Gallery/Hero';
import Body from '@/Pages/Gallery/Body';

export default function Gallery() {
    return (
        <PublicLayout>
            <Head title="Gallery | Navkar Properties" />
            <Hero />
            <Body />
        </PublicLayout>
    );
}