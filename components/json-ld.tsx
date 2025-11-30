import Script from "next/script";

interface Organization {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  url: string;
  logo: string;
  description: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  contactPoint: {
    "@type": "ContactPoint";
    telephone: string;
    contactType: string;
    email: string;
    areaServed: string;
    availableLanguage: string;
  };
  sameAs: string[];
}

interface LocalBusiness {
  "@context": "https://schema.org";
  "@type": "LocalBusiness";
  name: string;
  image: string;
  "@id": string;
  url: string;
  telephone: string;
  priceRange: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    "@type": "GeoCoordinates";
    latitude: string;
    longitude: string;
  };
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification";
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }[];
  aggregateRating?: {
    "@type": "AggregateRating";
    ratingValue: string;
    reviewCount: string;
  };
}

interface Service {
  "@context": "https://schema.org";
  "@type": "Service";
  serviceType: string;
  provider: {
    "@type": "Organization";
    name: string;
  };
  areaServed: {
    "@type": "Country";
    name: string;
  };
  description: string;
}

const organizationSchema: Organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Swarajya Industries",
  url: "https://swarajyaindustries.com",
  logo: "https://swarajyaindustries.com/logo.png",
  description:
    "Premium fabrication company specializing in industrial and civil fabrication services. Expert engineering, precision manufacturing, and durable solutions.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "MIDC / Workshop",
    addressLocality: "Your City",
    addressRegion: "Your State",
    postalCode: "XXXXXX",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-XXXXXXXXXX",
    contactType: "Customer Service",
    email: "info@swarajyaindustries.com",
    areaServed: "IN",
    availableLanguage: "English",
  },
  sameAs: [
    "https://www.facebook.com/swarajyaindustries",
    "https://www.linkedin.com/company/swarajyaindustries",
    "https://twitter.com/swarajyaindustries",
  ],
};

const localBusinessSchema: LocalBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Swarajya Industries",
  image: "https://swarajyaindustries.com/og-image.jpg",
  "@id": "https://swarajyaindustries.com",
  url: "https://swarajyaindustries.com",
  telephone: "+91-XXXXXXXXXX",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "MIDC / Workshop",
    addressLocality: "Your City",
    addressRegion: "Your State",
    postalCode: "XXXXXX",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "0.0000",
    longitude: "0.0000",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

const servicesSchema: Service[] = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Industrial Fabrication",
    provider: {
      "@type": "Organization",
      name: "Swarajya Industries",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    description:
      "Heavy industrial fabrication services including structural steel, plant installation, and custom components.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Civil Fabrication",
    provider: {
      "@type": "Organization",
      name: "Swarajya Industries",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    description:
      "Civil and residential fabrication services including gates, railings, balconies, and roofing structures.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Welding Services",
    provider: {
      "@type": "Organization",
      name: "Swarajya Industries",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    description: "Expert MIG, TIG, and ARC welding services for industrial and civil applications.",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Metal Cutting Services",
    provider: {
      "@type": "Organization",
      name: "Swarajya Industries",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    description: "Precision CNC cutting and oxy-fuel cutting services for metal fabrication.",
  },
];

export default function JsonLd() {
  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {servicesSchema.map((service, index) => (
        <Script
          key={index}
          id={`service-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
        />
      ))}
    </>
  );
}

