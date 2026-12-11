import { Building2, House, Mail } from "lucide-react";

import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="Property Operations"
            subtitle="Professional Property Management"
            description={`Discover comprehensive property management solutions at ${APP_CONFIG.APPNAME}, including marketing, tenant screening, leasing, rent collection, emergency services, and maintenance.`}

            image="Home2.webp"
            alt={`${APP_CONFIG.APPNAME} Property Operations`}
            icon={Building2}

            height="min-h-[380px] sm:min-h-[420px]"

            primaryButton={{
                show: true,
                icon: House,
                label: "Home",
                href: APP_CONFIG.HOME_URL || "/",
            }}

            secondaryButton={{
                show: true,
                icon: Mail,
                label: "Contact Us",
                href: APP_CONFIG.CONTACT_URL || "/contact",
            }}
        />
    );
}
