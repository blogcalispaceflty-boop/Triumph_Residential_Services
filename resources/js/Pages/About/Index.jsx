import PublicLayout from '@/Layouts/PublicLayout';
import Hero from '@/Pages/About/Hero';
import Body from '@/Pages/About/Body';

export default function About() {
    return (
        <PublicLayout>
            <Hero />
            <Body />
        </PublicLayout>
    );
}
