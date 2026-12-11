import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import Hero from '@/Pages/Contact/Hero';
import Body from '@/Pages/Contact/Body';
import APP_CONFIG from '@/Pages/Config';

export default function ContactPage() {
    return (
        <PublicLayout>
            <Head title={`Contact | ${APP_CONFIG.APPNAME}`} />
            <Hero />
            <Body />
        </PublicLayout>
    );
}