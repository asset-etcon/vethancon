export interface Product {
  slug: string; name: string; tagline: string; description: string; category: string;
  categoryDetail: string; features: string[]; status: "Product overview" | "Coming Soon"; logo?: string; url: string;
  sections: { title: string; text: string }[]; disclaimer: string; ctas: string[];
}
export const products: Product[] = [
  {
    "slug": "v1",
    "name": "V1 (V-on1) Business Suites",
    "tagline": "One Business. One Ecosystem. Infinite Possibilities.",
    "description": "A modular ecosystem of enterprise software applications designed to help organizations digitize, automate, monitor and optimize business operations.",
    "category": "Enterprise Technology",
    "categoryDetail": "Enterprise & Business Management Software",
    "features": [
      "centralized records",
      "accountability",
      "cloud collaboration",
      "workflow automation",
      "performance monitoring",
      "role-based approvals",
      "modular scalability",
      "reduced administration"
    ],
    "status": "Product overview",
    "url": "https://v-one1.vercel.app/",
    "sections": [
      {
        "title": "Benefits",
        "text": "centralized records, accountability, cloud collaboration, workflow automation, performance monitoring, role-based approvals, modular scalability, reduced administration."
      },
      {
        "title": "Audience",
        "text": "SMEs, enterprises, manufacturing, engineering, scientific organizations, professional services and institutions."
      },
      {
        "title": "Future roadmap only",
        "text": "V1-Finance, V1-Procure, V1-Inventory, V1-Projects, V1-Assets, V1-QHSE, V1-Facility, V1-Analytics, V1-HelpDesk, V1-Payroll."
      }
    ],
    "disclaimer": "",
    "ctas": [
      "Explore V1 Applications",
      "Request a Demo",
      "Contact Sales."
    ]
  },
  {
    "slug": "v-inveztor",
    "name": "V-Inveztor",
    "tagline": "Funding That Moves You Forward.",
    "description": "A dynamic multi-instrument financing marketplace designed to connect individuals, entrepreneurs, SMEs, supply-chain vendors and corporate organizations with financiers, lenders and investors.",
    "category": "Financial Technology",
    "categoryDetail": "Financial Technology & Alternative Financing",
    "features": [
      "competitive funding offers",
      "financier bidding",
      "digital applications",
      "borrower verification",
      "credit assessment",
      "payment integrations",
      "transaction monitoring",
      "repayment and settlement management",
      "dashboards",
      "investor matchmaking"
    ],
    "status": "Product overview",
    "url": "https://v-inveztor.com",
    "sections": [
      {
        "title": "Instruments",
        "text": "IDF — Invoice Discounting & Factoring; L/PO — Local Purchase Order & Purchase Order Financing; WC — Working Capital; RENT — Rent Financing; QUICKSAL — Salary Advance; SC — Supply Chain Financing; INVENTO — Inventory Financing; INSURE — Asset Insurance Financing; LOG — Logistics Financing; EQUIP — Equipment Financing; RENEWENERG — Renewable & Clean Energy Financing; IMP/EXP — Import & Export Financing; AGRO — Agricultural Financing; VFUNDS — Venture Funding & Equity Investment Matchmaking; CREDCHECK — Credit Assessment & Risk Intelligence (supporting service, not a financing instrument)."
      },
      {
        "title": "Audience",
        "text": "borrowers, vendors, principals, financiers, institutions, investors."
      }
    ],
    "disclaimer": "Financing and investment services are subject to eligibility, applicable regulations, risk assessments and participating provider terms. Funding and returns are not guaranteed.",
    "ctas": [
      "Access Funding",
      "Become a Financier",
      "Explore Investment Opportunities (enquiry only until launch)."
    ]
  },
  {
    "slug": "ochuko",
    "name": "OCHUKO",
    "tagline": "Scan. Verify. Trust.",
    "description": "A digital product authentication, anti-counterfeiting and supply-chain transparency platform designed to help consumers verify registered products through unique QR codes.",
    "category": "Digital Trust",
    "categoryDetail": "Digital Product Authentication, Traceability and Consumer Protection",
    "features": [
      "unique identifiers",
      "verification",
      "distributed authorized cloud infrastructure with centralized orchestration",
      "suspicious product reporting",
      "batch and expiry data",
      "brand analytics",
      "dashboards",
      "traceability and regulatory information sharing"
    ],
    "status": "Coming Soon",
    "url": "#",
    "sections": [
      {
        "title": "Proposed technology",
        "text": "V1 Unique Product Identification and Verification Technology (V1-UPIV). Target Nigeria, with future African expansion. Cover locally manufactured and imported goods across formal and traditional retail channels."
      },
      {
        "title": "Workflow",
        "text": "Register eligible products -> assign unique identifiers -> scan QR -> retrieve verification information and suspicious-code alerts. A QR match alone does not prove physical authenticity."
      },
      {
        "title": "Industries",
        "text": "food, beverages, pharmaceuticals, cosmetics, household goods, agriculture, electronics, FMCG."
      },
      {
        "title": "Stakeholders",
        "text": "manufacturers, importers, distributors, retailers, market associations, consumers, GS1 Nigeria and regulators (prospective stakeholders, not confirmed partners)."
      }
    ],
    "disclaimer": "",
    "ctas": [
      "Verify a Product (only when live)",
      "Register Your Brand",
      "Become a Partner."
    ]
  },
  {
    "slug": "anyworks365",
    "name": "Anyworks365",
    "tagline": "Any Work. Any Day. Anywhere.",
    "description": "An on-demand marketplace connecting households, businesses and organizations with artisans, technicians and independent professionals, creating income opportunities for skilled workers.",
    "category": "Digital Marketplaces",
    "categoryDetail": "On-Demand Services & Digital Marketplaces",
    "features": [
      "service requests",
      "professional profiles",
      "provider verification",
      "quotations",
      "scheduling",
      "payments",
      "ratings",
      "job tracking and dispute management"
    ],
    "status": "Product overview",
    "url": "https://anywork365.ng",
    "sections": [
      {
        "title": "Categories",
        "text": "electrical, plumbing, HVAC, carpentry, painting, cleaning, facility maintenance, automotive, IT support, equipment repair, moving/logistics, construction."
      }
    ],
    "disclaimer": "",
    "ctas": [
      "Find a Professional",
      "Become a Service Provider",
      "Register Your Business."
    ]
  },
  {
    "slug": "faaji247",
    "name": "Faaji247",
    "tagline": "Discover More. Experience More. Live More.",
    "description": "A lifestyle and social discovery platform designed to help users explore places, discover events, connect with friends and plan memorable experiences.",
    "category": "Lifestyle Technology",
    "categoryDetail": "Lifestyle, Entertainment & Social Technology",
    "features": [
      "location-based discovery",
      "maps",
      "recommendations",
      "listings",
      "ticketing",
      "group outings",
      "invitations",
      "venue promotion and ride-hailing partner integrations"
    ],
    "status": "Coming Soon",
    "url": "#",
    "sections": [
      {
        "title": "Categories",
        "text": "concerts, restaurants, nightlife, exhibitions, tourism, arts, sports, social hangouts, festivals and attractions."
      },
      {
        "title": "Audience",
        "text": "individuals, tourists, organizers, hospitality businesses, venues, restaurants and lifestyle brands."
      }
    ],
    "disclaimer": "",
    "ctas": [
      "Discover Experiences",
      "List Your Event",
      "Register Your Venue."
    ]
  },
  {
    "slug": "watchdog112",
    "name": "Watchdog112",
    "tagline": "Connected Communities. Safer Lives.",
    "description": "A location-enabled public safety platform designed to improve emergency communication and connect individuals with available emergency services and registered responders.",
    "category": "Public Safety Technology",
    "categoryDetail": "Public Safety & Emergency Response Technology",
    "features": [
      "SOS",
      "GPS location",
      "proposed 11-digit digital postal code integration (unconfirmed)",
      "emergency contacts",
      "responder alerts",
      "incident reporting",
      "community notifications",
      "agency integrations and coordination dashboards"
    ],
    "status": "Coming Soon",
    "url": "#",
    "sections": [
      {
        "title": "Categories",
        "text": "medical, fire, security, road, environmental and community safety incidents."
      }
    ],
    "disclaimer": "Intended to complement, not replace, official emergency services. Response availability depends on operational partnerships. This marketing site is not an emergency dispatch service.",
    "ctas": [
      "Join the Safety Network",
      "Become a Response Partner",
      "Register Your Organization."
    ]
  },
  {
    "slug": "a-matrix",
    "name": "a-matrix.ng",
    "tagline": "Connecting Industries. Delivering Solutions.",
    "description": "A proposed B2B industrial marketplace connecting buyers with manufacturers, distributors, equipment suppliers, engineering companies and technical service providers. Business model requires confirmation.",
    "category": "Industrial Technology",
    "categoryDetail": "Industrial Technology & Digital Commerce",
    "features": [
      "digital catalogues",
      "supplier directories",
      "RFQ management",
      "quotation comparison",
      "sourcing",
      "technical service requests",
      "supplier verification and procurement support"
    ],
    "status": "Product overview",
    "url": "https://a-matrix.ng",
    "sections": [
      {
        "title": "Categories",
        "text": "industrial engineering, instrumentation, automation, reliability and maintenance, scientific equipment, electrical and power, safety and environment, MRO, technical services and industrial training."
      }
    ],
    "disclaimer": "",
    "ctas": [
      "Explore Industrial Products",
      "Request a Quotation",
      "Become a Supplier."
    ]
  }
];
export const productFilters = ["All", ...new Set(products.map(p => p.category))];
export const v1Apps = [
  {
    "slug": "hr",
    "name": "V1-HR",
    "description": "human resources and people management."
  },
  {
    "slug": "crm",
    "name": "V1-CRM",
    "description": "customer relationship and sales management."
  },
  {
    "slug": "sales-bd",
    "name": "V1-Sales & BD Tracker",
    "description": "sales activities, OKRs, performance and business development."
  },
  {
    "slug": "elrms",
    "name": "V1-ELRMS",
    "description": "equipment lifecycle and records management."
  },
  {
    "slug": "estimate",
    "name": "V1-ESTIMATE",
    "description": "RFQ, tender costing and quotation management."
  },
  {
    "slug": "docstor",
    "name": "V1-DocStor",
    "description": "digital document storage and document control."
  },
  {
    "slug": "events",
    "name": "V1-Event Management",
    "description": "event planning and administration."
  }
];
