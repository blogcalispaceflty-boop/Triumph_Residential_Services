import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import Hero from '@/Pages/Blogs/Hero';
import Body from '@/Pages/Blogs/Body';

export default function Blogs() {
    return (
        <PublicLayout>
            <Head title="Blogs | Navkar Properties" />
            <Hero />
            <Body />
        </PublicLayout>
    );
}