import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import IndustrialHero from "@/components/industrial-hero";
import IndustrialAbout from "@/components/industrial-about";
import IndustrialServices from "@/components/industrial-services";
import TechnicalOperations from "@/components/technical-operations";
import IndustriesServed from "@/components/industries-served";
import WhyTrustUs from "@/components/why-trust-us";
import IndustrialProjects from "@/components/industrial-projects";
import IndustrialContactCTA from "@/components/industrial-contact-cta";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Industrial Fabrication Services",
  description:
    "Heavy industrial fabrication services for manufacturing plants, industrial facilities, and large-scale infrastructure projects. Expert structural steel fabrication, plant installation, and industrial component manufacturing. CNC cutting, welding, and precision fabrication.",
  keywords: [
    "industrial fabrication",
    "heavy fabrication",
    "structural fabrication",
    "plant installation",
    "industrial components",
    "manufacturing facility fabrication",
    "warehouse fabrication",
    "CNC cutting",
    "industrial welding",
  ],
  path: "/industrial",
});

export default function IndustrialPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <IndustrialHero />
      <IndustrialAbout />
      <IndustrialServices />
      <TechnicalOperations />
      <IndustriesServed />
      <WhyTrustUs />
      <IndustrialProjects />
      <IndustrialContactCTA />
      <Footer />
    </main>
  );
}
