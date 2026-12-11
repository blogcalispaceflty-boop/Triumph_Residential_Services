import PublicLayout from "@/Layouts/PublicLayout";
import Hero from "@/Pages/Home/Hero";
import Body from "@/Pages/Home/Body";
export default function Home() {
    return (
        <PublicLayout>
            <Hero />
            <Body />
        </PublicLayout>
    );
}


