import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import WhyChooseUs from "@/components/why-choose-us";
import PortfolioSection from "@/components/portfolio-section";
import ContactSection from "@/components/contact-section";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Premium Fabrication Solutions",
  description:
    "Swarajya Industries - Leading fabrication company specializing in industrial and civil fabrication services. Expert engineering, precision manufacturing, welding, cutting, and durable solutions. From heavy industrial fabrication to beautiful residential structures.",
  keywords: [
    "fabrication company",
    "industrial fabrication services",
    "civil fabrication",
    "welding services",
    "metal cutting",
    "steel fabrication",
    "custom fabrication",
  ],
  path: "/",
});

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <PortfolioSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
