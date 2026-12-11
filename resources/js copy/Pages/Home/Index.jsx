import { Head } from "@inertiajs/react";
import PublicLayout from "@/Layouts/PublicLayout";
import Hero from "@/Pages/Home/Hero";
import Body from "@/Pages/Home/Body";
export default function Home() {
    return (
        <PublicLayout>
            <Head title="Triumph Residential | Apartments in Monterey Hills, Los Angeles">
                <meta
                    head-key="description"
                    name="description"
                    content="Discover Triumph Residential, offering one and two bedroom apartment homes in Monterey Hills, Los Angeles. Explore amenities and schedule a tour."
                />
            </Head>
            <Hero />
            <Body />
        </PublicLayout>
    );
}
