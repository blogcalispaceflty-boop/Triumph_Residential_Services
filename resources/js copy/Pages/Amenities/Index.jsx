import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import Hero from '@/Pages/Amenities/Hero';
import Body from '@/Pages/Amenities/Body';

export default function Amenities() {
    return (
        <PublicLayout>
            <Head title="Amenities | Navkar Properties" />
            <Hero />
            <Body />
        </PublicLayout>
    );
}