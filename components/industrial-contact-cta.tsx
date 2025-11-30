"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function IndustrialContactCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-br from-steel via-steel to-royal text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Power Your Industrial Project?
          </h2>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto mb-8">
            Let&apos;s discuss your heavy fabrication needs. Our team is ready to
            provide expert consultation, detailed quotes, and turnkey solutions
            for your industrial facility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-royal hover:bg-gray-100 text-lg px-8 py-6 shadow-soft-lg"
            >
              <Link href="/contact" className="flex items-center gap-2">
                Get a Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 text-lg px-8 py-6"
            >
              <Link href="tel:+911234567890" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16"
        >
          {[
            {
              icon: Phone,
              title: "Call Us",
              content: "+91 123 456 7890",
              href: "tel:+911234567890",
            },
            {
              icon: Mail,
              title: "Email Us",
              content: "industrial@swarajyaindustries.com",
              href: "mailto:industrial@swarajyaindustries.com",
            },
            {
              icon: MessageSquare,
              title: "Quick Inquiry",
              content: "Fill out our contact form",
              href: "/contact",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="text-center"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-4 inline-block">
                <item.icon className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <Link
                href={item.href}
                className="text-gray-200 hover:text-white transition-colors block"
              >
                {item.content}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

