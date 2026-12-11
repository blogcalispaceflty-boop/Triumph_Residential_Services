import { ShieldCheck, House, Mail } from "lucide-react";

import PageHero from "@/Components/PageHero";
import APP_CONFIG from "@/Pages/Config";

export default function Hero() {
    return (
        <PageHero
            title="Regulatory Compliance"
            subtitle="Affordable Housing Programs"
            description={`Explore comprehensive regulatory compliance and affordable housing management services at ${APP_CONFIG.APPNAME}, including Low Income Housing Tax Credit, Housing Choice Voucher Program Section 8, and Home Funds.`}

            image="Home2.webp"
            alt={`${APP_CONFIG.APPNAME} Regulatory Compliance`}
            icon={ShieldCheck}

            height="min-h-[380px] sm:min-h-[420px]"

            // primaryButton={{
            //     show: true,
            //     icon: House,
            //     label: "Home",
            //     href: APP_CONFIG.HOME_URL || "/",
            // }}

            // secondaryButton={{
            //     show: true,
            //     icon: Mail,
            //     label: "Contact Us",
            //     href: APP_CONFIG.CONTACT_URL || "/contact",
            // }}
        />
    );
}
