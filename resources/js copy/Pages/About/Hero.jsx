import { Heart } from "lucide-react";
import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="About Us"
            subtitle={APP_CONFIG.APPNAME}
            description={`Discover comfortable apartment homes, welcoming residential communities, and thoughtfully maintained living spaces with ${APP_CONFIG.APPNAME}.`}
            image="Home0.webp"
            alt={`About ${APP_CONFIG.APPNAME}`}
            icon={Heart}
            height="h-[50vh] min-h-[500px]"
        />
    );
}
