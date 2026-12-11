import { Building2, Heart, LayoutGrid } from "lucide-react";
import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="About Triumph Residential Services"
            subtitle="Los Angeles Property Management"
            description="Triumph Residential Services is a property management company dedicated to providing affordable apartments for rent in Los Angeles. We prioritize the needs of our residents and neighborhoods, focusing on simplifying their lives and fostering welcoming communities."
            image="Home0.webp"
            alt={`About ${APP_CONFIG.MANAGED_BY || "Triumph Residential Services"}`}
            icon={Heart}
            height="min-h-[420px] sm:min-h-[460px] lg:min-h-[500px]"
            primaryButton={{
                label: "Explore Properties",
                href: APP_CONFIG.PROPERTY,
                icon: Building2,
            }}
            secondaryButton={{
                label: "Resident Services",
                href: "/services",
                icon: LayoutGrid,
            }}
        />
    );
}
