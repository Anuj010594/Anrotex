import { STARTING_PROJECTS } from "./starting-projects";

export const SITE_URL = "https://www.anrotex.com";
export const SITE_NAME = "Anrotex";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og.png`;

export type JsonLd = Record<string, unknown>;

export const SERVICE_COUNTRIES = [
  "United States", "Canada", "Australia", "Germany", "Poland",
  "United Kingdom", "Netherlands", "Singapore", "United Arab Emirates",
] as const;

export const guideReviewer = {
  "@type": "Person",
  "@id": `${SITE_URL}/about#anuj-dhadge`,
  name: "Anuj Dhadge",
  jobTitle: "Co-Founder · DevOps Engineer",
  url: `${SITE_URL}/about#anuj-dhadge`,
  sameAs: ["https://www.linkedin.com/in/anuj-dhadge-929963408/"],
};

export const organizationSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "Anrotex IT Systems LLP",
  description: "Cloud and DevOps engineering for small product teams and development agencies, delivered remotely from Pune, India.",
  url: SITE_URL,
  areaServed: SERVICE_COUNTRIES.map(name => ({ "@type": "Country", name })),
  hasOfferCatalog: { "@id": `${SITE_URL}/services#project-catalog` },
  sameAs: [
    "https://www.linkedin.com/company/anrotex-solutions/",
    "https://techbehemoths.com/company/anrotex-it-systems-llp",
    "https://www.goodfirms.co/company/anrotex-it-systems-llp",
  ],
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/Anrotex.png`,
    contentUrl: `${SITE_URL}/Anrotex.png`,
    width: 1254,
    height: 1254,
  },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "LLPIN",
    value: "ACY-8754",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "sales@anrotex.com",
    telephone: "+91-79727-02722",
  },
};

export const websiteSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
  inLanguage: "en",
};

export function projectOffer(project: (typeof STARTING_PROJECTS)[number]): JsonLd {
  return {
    "@type": "Offer",
    "@id": `${SITE_URL}/services#${project.focus}-offer`,
    name: project.name,
    price: project.price.replace("US$", "").replace(/,/g, ""),
    priceCurrency: "USD",
    url: `${SITE_URL}/services#${project.focus}`,
    description: `${project.scope} ${project.days} business days after agreed access and inputs. ${project.exclusions} Applicable taxes, cloud and CI usage, and third-party licenses are additional.`,
    seller: { "@id": `${SITE_URL}/#organization` },
    itemOffered: {
      "@type": "Service",
      "@id": `${SITE_URL}/services#${project.focus}-service`,
      name: project.name,
      description: project.scope,
      provider: { "@id": `${SITE_URL}/#organization` },
      termsOfService: `${SITE_URL}/services#pricing-terms`,
      areaServed: SERVICE_COUNTRIES.map(name => ({ "@type": "Country", name })),
    },
  };
}

export const projectCatalogSchema: JsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${SITE_URL}/services#project-catalog`,
  name: "Anrotex cloud engineering projects",
  url: `${SITE_URL}/services#starting-projects`,
  itemListElement: STARTING_PROJECTS.map(projectOffer),
};

export function breadcrumbSchema(items: Array<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    description,
    serviceType,
    url: `${SITE_URL}${path}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: SERVICE_COUNTRIES.map(name => ({ "@type": "Country", name })),
  };
}

export function articleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  image = DEFAULT_OG_IMAGE,
  reviewed = true,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  reviewed?: boolean;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}${path}#article`,
    headline,
    description,
    image,
    datePublished,
    dateModified,
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${path}#webpage`,
      ...(reviewed ? { reviewedBy: guideReviewer } : {}),
    },
    inLanguage: "en",
  };
}

export function caseStudyArticleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}${path}#case-study`,
    headline,
    description,
    image: DEFAULT_OG_IMAGE,
    datePublished,
    dateModified,
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    about: [
      "AWS cost optimization",
      "Kubernetes",
      "CI/CD automation",
      "FinTech infrastructure",
    ],
    mainEntityOfPage: {
      "@id": `${SITE_URL}${path}#webpage`,
    },
    inLanguage: "en",
  };
}
