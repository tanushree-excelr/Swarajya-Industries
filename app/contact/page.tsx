import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContactForm from "@/components/contact-form";
import ContactDetails from "@/components/contact-details";
import ContactMap from "@/components/contact-map";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Swarajya Industries for fabrication services. Contact us via phone, email, or visit our workshop. Expert consultation and quotes for industrial and civil fabrication projects.",
  keywords: [
    "contact fabrication company",
    "fabrication quote",
    "fabrication consultation",
    "fabrication services near me",
  ],
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-royal via-blue-600 to-royal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto">
            Let&apos;s discuss your fabrication project. We&apos;re here to help
            bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Contact Details */}
            <div>
              <ContactDetails />
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-8">
            <ContactMap />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
