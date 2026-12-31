/**
 * SEO helpers for Hospelia — inspired by commingsoon-betterflow pattern
 * Centralized JSON-LD generators and metadata utilities.
 */

import type { Metadata } from "next";

export const BASE_URL = "https://hospelia.co";
export const SITE_NAME = "Hospelia";
export const HOME_TITLE = "Apartamentos amoblados en Cali por mes | Hospelia";
export const HOME_DESCRIPTION =
  "Encuentra apartamentos amoblados en Cali por mes. Compara zonas, precios y disponibilidad y solicita una reserva con Hospelia.";
export const isIndexableEnvironment =
  process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

export function absoluteSiteUrl(path: string) {
  return new URL(path, BASE_URL).toString();
}

const socialImage = {
  url: absoluteSiteUrl("/social-card"),
  width: 1200,
  height: 630,
  alt: HOME_TITLE,
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: HOME_TITLE, template: "%s | Hospelia" },
  description: HOME_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: BASE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: { type: "website", siteName: SITE_NAME, locale: "es_CO", title: HOME_TITLE, description: HOME_DESCRIPTION, images: [socialImage] },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION, images: [socialImage], site: "@hospelia" },
  robots: {
    index: isIndexableEnvironment,
    follow: isIndexableEnvironment,
    googleBot: { index: isIndexableEnvironment, follow: isIndexableEnvironment, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const homeMetadata: Metadata = {
  alternates: { canonical: absoluteSiteUrl("/") },
  openGraph: { ...siteMetadata.openGraph, url: absoluteSiteUrl("/") },
};

// Serialize user/CMS-facing strings without letting them close the script tag.
export function serializeJsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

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

  };
}

export function getBlogPostingJsonLd(props: {
  title: string;
  excerpt: string;
  cover?: string;
  date: string;
  updatedAt?: string;
  slug: string;
  tags?: string[];
  category?: string;
}) {
  const { title, excerpt, cover, date, updatedAt, slug, tags, category } = props;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: excerpt,
    image: cover ? [cover] : [],
    datePublished: date,
    dateModified: updatedAt ?? date,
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
