import { siteConfig } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { products } from "@/lib/data/products";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.legalName,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    foundingDate: siteConfig.foundingDate,
    slogan: siteConfig.tagline.replace(/\.$/, ""),
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: "NG",
      postalCode: siteConfig.address.postalCode,
      streetAddress: siteConfig.address.street,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: [
      { "@type": "Country", name: "Nigeria" },
      { "@type": "Country", name: "Ghana" },
      { "@type": "Country", name: "Kenya" },
      { "@type": "Country", name: "South Africa" },
      { "@type": "Continent", name: "Africa" },
      { "@type": "Place", name: "Lagos, Nigeria" },
    ],
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      "@id": `${siteConfig.url}/services#${service.title}`,
      name: service.title,
      description: service.description,
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: { "@id": `${siteConfig.url}/#organization` },
        areaServed: { "@type": "Country", name: "Nigeria" },
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: { "@type": "ContactPoint", telephone: siteConfig.phone },
          serviceUrl: `${siteConfig.url}/services`,
        },
      },
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software Development Services",
      itemListElement: services.map((service, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
        },
        position: index + 1,
      })),
    },
    knowsAbout: [
      "SaaS development",
      "Fintech development",
      "Web application development",
      "Mobile application development",
      "UI/UX Design",
      "API integration",
      "Cloud and DevOps",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      contactType: "customer service",
      availableLanguage: ["English"],
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.x,
      siteConfig.social.instagram,
      siteConfig.social.facebook,
    ].filter((url) => url !== "#"),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en-NG",
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "SoftwareApplication"],
    "@id": `${siteConfig.url}/#professional-service`,
    name: siteConfig.legalName,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    description: siteConfig.description,
    foundingDate: siteConfig.foundingDate,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      addressCountry: "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    priceRange: "$$",
    openingHours: "Mo-Fr 09:00-18:00",
    areaServed: { "@type": "Country", name: "Nigeria" },
    parentOrganization: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function serviceListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ItemList", "Service"],
    name: "Software Development Services in Nigeria",
    description:
      "Professional software development, fintech and SaaS services by VethanCon Technologies.",
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteConfig.url}/services`,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: { "@id": `${siteConfig.url}/#organization` },
        areaServed: { "@type": "Country", name: "Nigeria" },
      },
    })),
  };
}

export function productListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Products by VethanCon Technologies",
    description:
      "SaaS platforms, fintech applications and digital products built by VethanCon Technologies.",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: product.url ?? `${siteConfig.url}/products`,
      image: product.logo ? `${siteConfig.url}${product.logo}` : undefined,
    })),
  };
}

export function homePageSchema() {
  return [organizationSchema(), websiteSchema(), serviceListSchema()];
}

export function aboutPageSchema() {
  return [
    organizationSchema(),
    professionalServiceSchema(),
    websiteSchema(),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ];
}

export function productsPageSchema() {
  return [
    organizationSchema(),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
    ]),
    productListSchema(),
  ];
}

export function servicesPageSchema() {
  return [
    organizationSchema(),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]),
    serviceListSchema(),
  ];
}

export function contactPageSchema() {
  return [
    organizationSchema(),
    professionalServiceSchema(),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ];
}