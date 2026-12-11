import { Images } from "lucide-react";
import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="Gallery"
            subtitle={`A Closer Look at ${APP_CONFIG.APPNAME}`}
            description={`Explore our apartment communities, inviting residences, beautiful surroundings, and spaces designed for comfortable everyday living at ${APP_CONFIG.APPNAME}.`}
            image="Home2.webp"
            alt={`${APP_CONFIG.APPNAME} Photo Gallery`}
            icon={Images}
            height="h-[50vh] min-h-[500px]"
        />
    );
}
