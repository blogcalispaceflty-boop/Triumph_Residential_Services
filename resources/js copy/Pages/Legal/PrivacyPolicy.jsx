import { Head } from "@inertiajs/react";
import { ShieldCheck } from "lucide-react";
import LegalPage from "@/Pages/Legal/LegalPage";

const sections = [
    {
        id: "intro",
        title: "Privacy Policy",
        icon: "Info",
        paragraphs: [
            "Triumph Residential Services believes in the Privacy of our users and consumers. It is also committed to its data protection and its data privacy.",
            "This Privacy Policy describes how Triumph Residential Services collects and uses the information of its users and/or consumers. The policy will be updated from time to time in accordance with the State and Federal Laws.",
            "Please read the Privacy Policy and CCPA together as it also applies to the Personal Information that is collected pursuant to CCPA.",
        ],
    },
    {
        id: "collection",
        title: "When is the Information Collected?",
        icon: "Database",
        paragraphs: [
            "Triumph Residential Services collects any/all information only when it is voluntarily submitted by its users in order to obtain certain information or details.",
            "By clicking on the ‘Send Message’ button provided on the website, users agree to have their information shared with us and allow us to contact them via Personal Information that is submitted to us.",
        ],
    },
    {
        id: "use",
        title: "Why and How the collected Information is used?",
        icon: "Settings",
        paragraphs: [
            "The information that is collected is used by Triumph Residential Services to provide the requested property information and services that are being offered, respond to customer service requests, respond to communications pertaining to marketing, improve Website and Marketing efforts, etc.",
            "This information may be disclosed when legally compelled to do so, and the law requires it for the protection of legal rights.",
        ],
    },
    {
        id: "minors",
        title: "What if you are a Minor?",
        icon: "UsersRound",
        paragraphs: [
            "Triumph Residential Services does not collect any information from minors under the age of 16 years or the equivalent age as specified by law.",
            "If anyone requires such website access under equal housing opportunity, it can only be in conjunction with permission and guidance from the parents or guardians.",
        ],
    },
    {
        id: "third-parties",
        title: "What is the provision for Third Parties accessing collected Information?",
        icon: "ShieldCheck",
        paragraphs: [
            "Personally Identifiable Information is never used for any kind of sale, trade, or otherwise transferred to third parties unless users are provided with advance notice.",
        ],
    },
    {
        id: "privacy",
        title: "Privacy under Privacy Policy",
        icon: "LockKeyhole",
        paragraphs: ["Triumph Residential Services safeguards the fundamental Right of Privacy of all of its users and will always take all reasonable efforts to protect it."],
    },
    {
        id: "amendments",
        title: "Amendments",
        icon: "FilePenLine",
        paragraphs: [
            "All rights are reserved with Triumph Residential Services, for the amendments to this Privacy Policy to cope up with the legal requirements, technological advancements and growing business operations.",
            "However, any changes and amendments in the future will not affect the information that is submitted to us in a manner detrimental or materially inconsistent with this Privacy Policy, without prior consent.",
            "ALL users are requested to read the policies carefully.",
        ],
    },
];

export default function PrivacyPolicy({ lastUpdated, contactEmail, companyAddress }) {
    return (
        <>
            <Head title="Privacy Policy" />
            <LegalPage
                title="Privacy Policy"
                subtitle="Your Privacy Matters"
                description="Learn how we collect, use and protect your personal information."
                icon={ShieldCheck}
                sections={sections}
                lastUpdated={lastUpdated}
                contactEmail={contactEmail}
                companyAddress={companyAddress}
            />
        </>
    );
}
