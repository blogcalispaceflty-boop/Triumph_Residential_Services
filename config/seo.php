<?php

$heroImages = json_decode(file_get_contents(resource_path('js/Components/hero-image-sources.json')), true, flags: JSON_THROW_ON_ERROR);

return [
    'home_hero' => $heroImages['images'][$heroImages['featured']],
    'origin' => 'https://triumphresidential.com',
    'name' => 'Triumph Residential Services',
    'legal_name' => 'Triumph Residential Services, Inc.',
    'image' => '/images/hero/Home1.webp',
    'default_keywords' => 'Triumph Residential Services, affordable apartments Los Angeles, Los Angeles property management, affordable housing California, LIHTC, Section 8, HOME funds, residential communities',

    'pages' => [
        'home' => [
            'Affordable Apartments in Los Angeles',
            'Explore affordable apartment communities, resident portals, and professional property management by Triumph Residential Services in Los Angeles, CA.',
            'affordable apartments Los Angeles, Triumph Residential Services, Los Angeles apartment communities, affordable housing LA, rental apartments Los Angeles',
        ],
        'about' => [
            'About Us | Los Angeles Affordable Housing & Property Management',
            'Learn about Triumph Residential Services, Inc. — providing comfortable 1-2 bedroom apartment homes, responsive management, and welcoming communities in Los Angeles.',
            'about Triumph Residential Services, Los Angeles apartment management, affordable housing operator California, residential property management LA',
        ],
        'amenities' => [
            'Apartment & Community Amenities',
            'Explore modern apartment and community amenities at Triumph Residential properties, including high-speed internet, smoke-free living, recycling, and nearby shopping.',
            'Los Angeles apartment amenities, smoke-free apartments LA, high-speed internet apartments, Triumph Residential amenities',
        ],
        'gallery' => [
            'Apartment & Community Photo Gallery',
            'Browse photos of Triumph Residential apartment interiors, kitchens, dining areas, outdoor spaces, and Los Angeles residential communities.',
            'Triumph Residential photo gallery, Los Angeles apartment photos, affordable apartment interiors LA',
        ],
        'contact' => [
            'Contact Us & Schedule a Tour',
            'Contact Triumph Residential Services in Los Angeles at (213) 252-4444 or 631 S Olive St Suite 600 for apartment availability, leasing support, or to schedule a tour.',
            'contact Triumph Residential Services, schedule apartment tour Los Angeles, leasing office Los Angeles CA 90014',
        ],
        'properties.index' => [
            'Affordable Apartment Communities in Los Angeles',
            'Browse Triumph Residential apartment communities in Los Angeles including Gateway City Lights, Garland City Lights, Grandview City Lights, Happy Valley, and Raintree.',
            'Los Angeles apartment communities, Gateway City Lights, Garland City Lights, Grandview City Lights, Happy Valley City Lights, Raintree apartments',
        ],
        'services' => [
            'Resident Services Portal — Work Orders, RentCafe, Parking & Applications',
            'Access Triumph Residential Services online portals for work orders, RentCafe payments, parking, rental applications, annual recertification, and resident info updates.',
            'Triumph Residential resident portal, work order maintenance request, RentCafe online rent payment, annual recertification, rental application Los Angeles, parking portal',
        ],
        'property-operations.index' => [
            'Property Operations & Residential Management',
            'Full-service residential property operations in Los Angeles covering apartment marketing, tenant screening, leasing, rent collection, maintenance, and 24/7 emergency services.',
            'property operations Los Angeles, multifamily property management, apartment leasing management, residential operations California',
        ],
        'property-operations.marketing' => [
            'Apartment Marketing & Vacancy Advertising',
            'Strategic apartment marketing and multi-platform vacancy advertising by Triumph Residential Services to connect Los Angeles communities with qualified residents.',
            'apartment marketing Los Angeles, multifamily vacancy advertising, rental listing management',
        ],
        'property-operations.tenant-screening' => [
            'Tenant Screening & Fair Housing Application Review',
            'Thorough, compliant tenant screening and rental application review processes designed to maintain safe, welcoming residential communities in Los Angeles.',
            'tenant screening Los Angeles, fair housing application review, residential leasing screening',
        ],
        'property-operations.leasing' => [
            'Apartment Leasing Services',
            'Streamlined residential leasing, move-in coordination, and lease administration for affordable apartment communities managed by Triumph Residential Services.',
            'apartment leasing Los Angeles, residential lease management, affordable housing leasing',
        ],
        'property-operations.rent-collection' => [
            'Rent Collection & Online Payment Management',
            'Reliable rent collection, online RentCafe payment options, and transparent resident billing managed by Triumph Residential Services.',
            'rent collection services, online rent payment Los Angeles, RentCafe property management',
        ],
        'property-operations.emergency-services' => [
            '24/7 Emergency Property Services & Resident Support',
            'Round-the-clock 24/7 emergency response line connecting Triumph Residential residents directly to professional support whenever urgent issues arise.',
            '24/7 apartment emergency services, emergency maintenance Los Angeles, resident emergency support',
        ],
        'property-operations.maintenance' => [
            'Property Maintenance & Work Order Services',
            'Proactive preventative maintenance, responsive work order fulfillment, and quality property upkeep across Triumph Residential communities.',
            'apartment maintenance Los Angeles, residential work orders, property upkeep services',
        ],
        'regulatory-compliance.index' => [
            'Affordable Housing Regulatory Compliance',
            'Expert affordable housing compliance management for LIHTC, Section 8 Housing Choice Vouchers, and HOME Investment Partnerships programs in California.',
            'affordable housing compliance California, LIHTC compliance management, Section 8 compliance, HOME funds administration',
        ],
        'regulatory-compliance.lihtc' => [
            'Low-Income Housing Tax Credit (LIHTC) Compliance',
            'Comprehensive Low-Income Housing Tax Credit (LIHTC) compliance, income certification, and annual recertification expertise from Triumph Residential Services.',
            'LIHTC Los Angeles, Low-Income Housing Tax Credit compliance, affordable housing tax credit management',
        ],
        'regulatory-compliance.section-8' => [
            'Section 8 Housing Choice Voucher Program',
            'Learn how Triumph Residential Services administers Section 8 Housing Choice Voucher properties and supports participating residents in Los Angeles.',
            'Section 8 apartments Los Angeles, Housing Choice Voucher program, Section 8 property management',
        ],
        'regulatory-compliance.home-funds' => [
            'HOME Investment Partnerships Program (HOME Funds)',
            'Discover how Triumph Residential Services manages HOME-funded affordable housing communities in compliance with HUD and local agency standards.',
            'HOME Investment Partnerships Program, HOME funds affordable housing, HUD HOME compliance Los Angeles',
        ],
        'blogs.index' => [
            'Residential News, Guides & Community Updates',
            'Read articles and updates from Triumph Residential Services on Los Angeles apartments, affordable housing programs, leasing tips, and resident resources.',
            'Triumph Residential blog, Los Angeles apartment tips, affordable housing news, resident guides',
        ],
        'candidate.screening.guide' => [
            'Candidate & Resident Screening Guide',
            'Review the rental application and resident screening criteria used by Triumph Residential Services for Los Angeles apartment communities.',
            'rental screening criteria Los Angeles, apartment application requirements, Triumph Residential screening guide',
        ],
        'privacy.policy' => [
            'Privacy Policy',
            'Read how Triumph Residential Services, Inc. collects, uses, and protects your personal information.',
            'Triumph Residential privacy policy',
        ],
        'ccpa.compliance' => [
            'California Privacy Rights (CCPA)',
            'Learn about your California Consumer Privacy Act (CCPA) rights and how to submit privacy requests to Triumph Residential Services, Inc.',
            'CCPA compliance, California privacy rights, Triumph Residential Services',
        ],
        'terms' => [
            'Website Terms and Conditions',
            'Review the terms and conditions governing the use of the Triumph Residential Services, Inc. website and online resident portals.',
            'Triumph Residential terms and conditions',
        ],
    ],
];
