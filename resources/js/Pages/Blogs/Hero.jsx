import { Images } from "lucide-react";
import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="Our Blogs & Insights"
            subtitle="Stories & Neighborhood News"
            description={`Explore property insights, neighborhood stories, real estate trends, and lifestyle inspiration from ${APP_CONFIG.APPNAME}.`}
            image="Home.webp"
            alt={`${APP_CONFIG.APPNAME} Blog`}
            icon={Images}
            height="min-h-[380px] sm:min-h-[420px]"
        />
    );
}
