import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import Hero from '@/Pages/About/Hero';
import Body from '@/Pages/About/Body';

export default function About() {
    return (
        <PublicLayout>
            <Head title="About Us | Navkar Properties" />
            <Hero />
            <Body />
        </PublicLayout>
    );
}