/**
 * SEO helpers for Hospelia — inspired by commingsoon-betterflow pattern
 * Centralized JSON-LD generators and metadata utilities.
 */

const BASE_URL = "https://hospelia.co";

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "Hospelia",
    url: BASE_URL,
    logo: `${BASE_URL}/img/logo-hospelia.webp`,
    sameAs: [
      "https://www.facebook.com/hospelia",
      "https://www.instagram.com/hospelia",
      "https://www.linkedin.com/company/hospelia",
      "https://x.com/hospelia",
      "https://www.youtube.com/@hospelia",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+57-301-754-6634",
        areaServed: "CO",
        availableLanguage: ["es"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cali",
      addressRegion: "Valle del Cauca",
      addressCountry: "CO",
    },
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Hospelia",
    url: BASE_URL,
    inLanguage: "es-CO",
    publisher: { "@id": `${BASE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${BASE_URL}/alojamientos?query={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function getBlogPostingJsonLd(props: {
  title: string;
  excerpt: string;
  cover?: string;
  date: string;
  slug: string;
  tags?: string[];
  category?: string;
}) {
  const { title, excerpt, cover, date, slug, tags, category } = props;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    image: cover ? [cover] : [],
    datePublished: date,
    dateModified: date,
    author: {
      "@type": "Organization",
      name: "Hospelia",
    },
    publisher: {
      "@type": "Organization",
      name: "Hospelia",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/img/logo-hospelia.webp`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/blog/${slug}`,
    },
    articleSection: category || "Blog",
    keywords: tags?.join(", "),
  };
}

export function getRealEstateJsonLd(props: {
  title: string;
  description?: string;
  image?: string;
  slug: string;
  address?: string;
  city?: string;
  region?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  bedrooms?: number;
  area?: string;
  price?: number;
  currency?: string;
}) {
  const {
    title,
    description,
    image,
    slug,
    address,
    city,
    region,
    country,
    latitude,
    longitude,
    bedrooms,
    area,
    price,
    currency,
  } = props;

  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateListing", "Accommodation"],
    name: title,
    description: description || `Propiedad en ${city || "Cali"}`,
    image: image || `${BASE_URL}/img/logo-hospelia.webp`,
    url: `${BASE_URL}/propiedad/${slug}`,
    address: address
      ? {
          "@type": "PostalAddress",
          streetAddress: address,
          addressLocality: city || "Cali",
          addressRegion: region || "Valle del Cauca",
          addressCountry: country || "CO",
        }
      : undefined,
    geo:
      latitude && longitude
        ? {
            "@type": "GeoCoordinates",
            latitude,
            longitude,
          }
        : undefined,
    numberOfRooms: bedrooms,
    floorSize: area
      ? {
          "@type": "QuantitativeValue",
          value: area,
          unitCode: "MTK",
        }
      : undefined,
    price: price,
    priceCurrency: currency || "COP",
  };
}
