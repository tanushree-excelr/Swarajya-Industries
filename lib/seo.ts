import { Metadata } from "next";

export const siteConfig = {
  name: "Swarajya Industries",
  description:
    "Premium fabrication company specializing in industrial and civil fabrication services. Expert engineering, precision manufacturing, and durable solutions.",
  url: "https://swarajyaindustries.com", // Update with actual domain
  ogImage: "/og-image.jpg", // Add OG image later
  keywords: [
    "fabrication",
    "industrial fabrication",
    "civil fabrication",
    "metal fabrication",
    "welding",
    "cutting",
    "bending",
    "heavy fabrication",
    "structural fabrication",
    "steel fabrication",
    "custom fabrication",
    "engineering",
    "manufacturing",
    "CNC cutting",
    "MIG welding",
    "TIG welding",
    "ARC welding",
    "oxy fuel cutting",
    "metal works",
    "civil metal works",
    "industrial metal works",
    "plant installation",
    "warehouse fabrication",
    "commercial fabrication",
    "residential fabrication",
    "gates",
    "railings",
    "balcony fabrication",
    "roofing",
    "storage racks",
    "fabrication services",
    "metal cutting services",
    "welding services",
    "precision fabrication",
  ],
};

export function generateMetadata({
  title,
  description,
  keywords,
  path = "",
  ogImage,
}: {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  ogImage?: string;
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const url = `${siteConfig.url}${path}`;
  const image = ogImage ? `${siteConfig.url}${ogImage}` : `${siteConfig.url}${siteConfig.ogImage}`;
  const allKeywords = keywords
    ? [...siteConfig.keywords, ...keywords]
    : siteConfig.keywords;

  return {
    title: fullTitle,
    description,
    keywords: allKeywords.join(", "),
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
      creator: "@swarajyaindustries", // Update with actual handle
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      // Add verification codes when available
      // google: "verification_token",
      // yandex: "verification_token",
    },
  };
}

