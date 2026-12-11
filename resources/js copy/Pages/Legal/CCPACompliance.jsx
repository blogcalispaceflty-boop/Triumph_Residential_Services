import { Head } from "@inertiajs/react";
import { Scale } from "lucide-react";
import LegalPage from "@/Pages/Legal/LegalPage";

const sections = [
    {
        id: "intro",
        title: "CALIFORNIA CONSUMER PRIVACY ACT",
        paragraphs: [
            "The CCPA regulations govern compliance with the California Consumer Privacy Act, 2018. CCPA provides a set of rules for consumers to have more control over their Personal Information. Per It gives citizens the right to know when and how their information is being collected and/or sold along with the ability to opt-out.",
            "Kindly read these provisions along with PRIVACY POLICY.",
        ],
        icon: "Info",
    },
    {
        id: "notice",
        title: "Notice of Personal Information that is collected",
        paragraphs: [
            "Triumph Residential Services does not collect any Personal Information if users simply browse or access the website. If consumers have any enquiry, they may fill out a form that contains Personal Information such as Name, Contact Details, Email address and a brief message about their enquiry.",
            "Further, after due scrutiny of enquiry or applications, consumers may be asked for the following categories of Personal Information:",
        ],
        icon: "Database",
    },
    {
        id: "categories",
        title: "Categories of Personal Information",
        paragraphs: [
            "Identity: Name, username, contact details, postal address, social security number, taxpayer identification number, bank account details, driver's license number, date of birth, picture, emergency contact details, households' information, any other relevant Personal Information as permitted by prevailing laws.",
            "Categories protected under Federal and State Laws: Age, Race, color, ancestry, national origin, citizenship, marital status, sex, veteran, and/or military status.",
            "Employment Details: Current employment and past employment history, job title, pay and income history.",
        ],
        icon: "Settings",
    },
    {
        id: "purpose",
        title: "Purpose of Collection of Personal Information",
        paragraphs: [
            "The aim of Triumph Residential Services for collecting Personal Information is customer engagements that goes beyond the transactions with prospective residents. This information may be used for further marketing communications and/or related correspondence in accordance with our Privacy Policy as well as any other purpose permitted by prevailing laws.",
        ],
        icon: "UsersRound",
    },
    {
        id: "rights",
        title: "Consumer's Rights Pertaining to their Personal Information",
        paragraphs: [
            "California Consumer Privacy Act of 2018 provides consumers more control over their Personal Information that is collected by businesses at any stage. It enhances privacy rights along with consumer protection. According to the provisions of this Act, ALL consumers have the right to request the use of their Personal Information that is being collected by businesses. After successful verification of such requests, Triumph Residential Services agrees to provide consumers the following information:",
            "The Categories of Personal Information that was collected.",
            "Any/or commercial or business purpose for which their Personal Information has been used in the last 6-12 months.",
            "In case the Personal Information is ever shared with third parties, vendors, any/or affiliates, subsidiaries, etc.",
            "If the Personal Information is sold or disclosed to any other party than Triumph Residential Services , categories and purpose of any such transactions.",
        ],
        icon: "ShieldCheck",
    },
    {
        id: "disclaimer",
        title: "Disclaimer about Sale of Personal Information",
        paragraphs: [
            "Triumph Residential Services does not sell consumer's Personal Information to anyone.",
            "ALL Consumers can direct their communications at [contact email] and may ask to remove or delete their available information and disconnect further correspondence as provided in California Consumer Privacy Act.",
        ],
        icon: "LockKeyhole",
    },
    {
        id: "miscellaneous",
        title: "Miscellaneous",
        paragraphs: [
            "Triumph Residential Services is not directed at children under the age of 16 years and does not collect any Personal Information for such enquiries.",
            "Any kind of discrimination against consumers is prohibited in the exercise of CCPA, including but not limited to quality of services, accessibility to any/or services provided by Triumph Residential Services , imposing of penalties, etc.",
            "Any unauthorized access, alterations, disclosures, or destruction of Personal Information including username, password, transaction information and data stored with Triumph Residential Services is prohibited.",
        ],
        icon: "FilePenLine",
    },
];

export default function CCPACompliance({ lastUpdated, contactEmail, companyAddress }) {
    return (
        <>
            <Head title="CCPA Compliance" />
            <LegalPage
                title="CCPA Compliance"
                subtitle="California Privacy Rights"
                description="Learn about our California consumer privacy disclosures and your personal information rights."
                icon={Scale}
                sections={sections}
                lastUpdated={lastUpdated}
                contactEmail={contactEmail}
                companyAddress={companyAddress}
            />
        </>
    );
}
