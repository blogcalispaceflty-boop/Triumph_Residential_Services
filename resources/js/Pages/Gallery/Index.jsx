import PublicLayout from '@/Layouts/PublicLayout';
import Hero from '@/Pages/Gallery/Hero';
import Body from '@/Pages/Gallery/Body';

export default function Gallery() {
    return (
        <PublicLayout>
            <Hero />
            <Body />
        </PublicLayout>
    );
}
