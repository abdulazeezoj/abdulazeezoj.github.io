import { faqs, services } from "~/lib/services";
import { site } from "~/lib/site";

/** Absolute URL with the trailing slash GitHub Pages redirects to, so canonical, sitemap and links agree. */
export const absoluteUrl = (path: string) =>
  path === "/" ? `${site.url}/` : `${site.url}${path.replace(/\/+$/, "")}/`;

export const personId = `${site.url}/#person`;
export const serviceId = `${site.url}/#service`;

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId,
  name: site.name,
  url: absoluteUrl("/"),
  jobTitle: site.jobTitle,
  description: site.description,
  email: site.email,
  image: `${site.url}/og.png`,
  address: {
    "@type": "PostalAddress",
    addressCountry: site.location.country,
  },
  sameAs: [site.github, site.linkedin, site.x],
  knowsAbout: [
    "Software engineering",
    "Product development",
    "Systems architecture",
    "Backend engineering",
    "Applied machine learning",
    "Cloud infrastructure",
    "Retrieval-augmented generation",
    "AI agents",
    "Large language models",
    "Computer vision",
    "Python",
    "FastAPI",
    "AWS",
    "Azure",
    "Google Cloud",
    "Terraform",
    "Multi-tenant access control",
  ],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: absoluteUrl("/"),
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": personId },
};

export const serviceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": serviceId,
  name: `${site.name} — Software and AI engineering`,
  url: absoluteUrl("/services"),
  description: site.description,
  founder: { "@id": personId },
  areaServed: "Worldwide",
  availableLanguage: "English",
  address: personLd.address,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software and AI engineering services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.description },
    })),
  },
};

export const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

type Options = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  jsonLd?: object[];
  image?: { path: string; alt: string };
};

/** Title, description, canonical, Open Graph, Twitter card and structured data for one page. */
export function seoMeta({ title, description, path, type = "website", jsonLd = [], image }: Options) {
  const url = absoluteUrl(path);
  const imageUrl = `${site.url}${image?.path ?? "/og.png"}`;
  const imageAlt = image?.alt ?? `${site.name}, ${site.jobTitle}`;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:site_name", content: site.name },
    { property: "og:type", content: type },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:creator", content: `@${site.handle}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: imageAlt },
    ...jsonLd.map((json) => ({ "script:ld+json": json })),
  ];
}
