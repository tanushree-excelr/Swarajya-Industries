import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CivilHero from "@/components/civil-hero";
import CivilAbout from "@/components/civil-about";
import CivilServices from "@/components/civil-services";
import WhatWeOffer from "@/components/what-we-offer";
import ProductsSolutions from "@/components/products-solutions";
import CivilWhyChooseUs from "@/components/civil-why-choose-us";
import CivilGallery from "@/components/civil-gallery";
import CivilContactCTA from "@/components/civil-contact-cta";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Civil & Residential Fabrication",
  description:
    "Beautiful fabrication solutions for civil, residential, and commercial projects. Custom gates, railings, balconies, roofing structures, and shop fronts. Expert civil metal works with precision and quality craftsmanship.",
  keywords: [
    "civil fabrication",
    "residential fabrication",
    "commercial fabrication",
    "gates fabrication",
    "railings",
    "balcony fabrication",
    "roofing structures",
    "shop fronts",
    "civil metal works",
    "residential metal works",
  ],
  path: "/civil",
});

export default function CivilPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <CivilHero />
      <CivilAbout />
      <CivilServices />
      <WhatWeOffer />
      <ProductsSolutions />
      <CivilWhyChooseUs />
      <CivilGallery />
      <CivilContactCTA />
      <Footer />
    </main>
  );
}
