const ORIGIN = window.location.origin;

const APP_CONFIG = {
    ORIGIN,
    HOME_URL: `${ORIGIN}/`,
    LOGO: `${ORIGIN}/logo.png`,
    DARKLOGO: `${ORIGIN}/darklogo.png`,

    // App / Property
    APPNAME: "Triumph Residential",
    MANAGED_BY: "Triumph Residential Services",

    // Contact
    PHONE: "(213) 252-4444",
    PHONE_RAW: "(213) 252-4444", // for tel: links
    EMAIL: "info@triumphresidential.com",

    // Location
    ADDRESS: "631 S Olive St Suite 600,",
    ADDRESS_LINE2: " Los Angeles, CA 90014",
    NEIGHBORHOOD: "South Bay, Hawthorne",

    // Office Hours
    HOURS: {
        WEEKDAYS: "9:00 AM – 5:00 PM",
        SATURDAY: "By Appointment Only",
        SUNDAY: "Closed",
    },
    HOURS_SHORT: "Contact Management for Hours",

    BEDROOMS: "1–2 Bedrooms",
    SCHOOL_DISTRICT: "Alhambra Unified School District",
    GALLERY_URL: "/gallery",
    AMENITIES_URL: "/amenities",
    CONTACT_URL: "/contact",
    PROPERTY: "/properties",
    PROPERTYOPERATION: "/property-operations",
    RegulatoryCompliance: "/regulatory-compliance",
    SEO: { SITE_NAME: "Triumph Residential", IMAGE: "/images/hero/Home1.webp" },

    // Interests for form dropdown
    INTERESTS: ["Scheduling a Tour", "Studio Availability", "1-Bedroom Availability", "2-Bedroom Availability", "Current Resident Support", "General Inquiry"],

    FACEBOOK: "https://www.facebook.com/excelresidential",
    INSTAGRAM: "https://www.instagram.com/excel_residential",
    TWITTER: "https://x.com/JoganiPinkal",
    LINKEDIN: "https://www.linkedin.com/company/excel-residential-services-inc",
    YOUTUBE: "https://www.youtube.com/@ExcelResidntial",
};

export default APP_CONFIG;
