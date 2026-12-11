import { Sparkles } from "lucide-react";
import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="Amenities"
            subtitle="Comfort & Everyday Convenience"
            description={`Explore practical apartment features, community amenities, and inviting spaces designed for comfortable everyday living across ${APP_CONFIG.APPNAME} communities.`}
            image="Home1.webp"
            alt={`${APP_CONFIG.APPNAME} Amenities`}
            icon={Sparkles}
            height="h-[50vh] min-h-[500px]"
        />
    );
}
