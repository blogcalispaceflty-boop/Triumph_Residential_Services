import { Head } from "@inertiajs/react";
import { FileText } from "lucide-react";
import LegalPage from "@/Pages/Legal/LegalPage";

const sections = [
    {
        id: "term-1",
        title: "1. Acceptance of Terms",
        paragraphs: ["By accessing and using this website, you accept and agree to be bound by these Terms & Conditions."],
        icon: "Info",
    },
    {
        id: "term-2",
        title: "2. Use of Services",
        paragraphs: [
            "You agree to use our services only for lawful purposes and in accordance with these terms. You may not use our services in any way that could damage, disable, or impair them.",
        ],
        icon: "Database",
    },
    {
        id: "term-3",
        title: "3. Intellectual Property",
        paragraphs: ["All content on this website, including text, graphics, logos, and images, is our property and protected by intellectual property laws."],
        icon: "Settings",
    },
    {
        id: "term-4",
        title: "4. User Responsibilities",
        paragraphs: ["You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account."],
        icon: "UsersRound",
    },
    {
        id: "term-5",
        title: "5. Limitation of Liability",
        paragraphs: ["We shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services."],
        icon: "ShieldCheck",
    },
    {
        id: "term-6",
        title: "6. Changes to Terms",
        paragraphs: ["We reserve the right to modify these terms at any time. Continued use of the website after changes constitutes acceptance of the new terms."],
        icon: "LockKeyhole",
    },
];

export default function Terms({ lastUpdated, contactEmail, companyAddress }) {
    return (
        <>
            <Head title="Terms & Conditions" />
            <LegalPage
                title="Terms & Conditions"
                subtitle="Website Terms"
                description="Review the terms governing your use of our website and services."
                icon={FileText}
                sections={sections}
                lastUpdated={lastUpdated}
                contactEmail={contactEmail}
                companyAddress={companyAddress}
            />
        </>
    );
}
