import { CalendarDays } from "lucide-react";
import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="Schedule a Tour Today"
            subtitle="Contact Us"
            description={`Connect with our leasing team to learn more about available apartment homes, schedule a personal tour, and discover life at ${APP_CONFIG.APPNAME}.`}
            image="Home3.webp"
            alt={`Contact ${APP_CONFIG.APPNAME}`}
            icon={CalendarDays}
            height="h-[50vh] min-h-[500px]"
        />
    );
}
