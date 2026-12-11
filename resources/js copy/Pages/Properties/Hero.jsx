import { Building2 } from "lucide-react";
import PageHero from "@/Components/PageHero";

export default function Hero({ property }) {
    return (
        <PageHero
            title={property?.name || "Find Your Next Place to Call Home"}
            subtitle={property ? "Property Details" : "Our Properties"}
            description={property
                ? `Explore the property information, amenities and leasing details${property.neighborhood ? ` in ${property.neighborhood}` : ""}.`
                : "Discover Triumph Residential's apartment communities and explore available homes, amenities and leasing information."}
            image="Home2.webp"
            alt={property ? `${property.name} property details banner` : "Triumph Residential communities"}
            icon={Building2}
            height="h-[50vh] min-h-[360px] sm:min-h-[500px]"
        />
    );
}
