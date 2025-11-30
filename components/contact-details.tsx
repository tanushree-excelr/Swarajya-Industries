"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function ContactDetails() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone / WhatsApp",
      content: "+91 XXXXXXXXXX",
      href: "tel:+91XXXXXXXXXX",
      description: "Call us or message on WhatsApp",
    },
    {
      icon: Mail,
      title: "Email",
      content: "swarajyaindustries@example.com",
      href: "mailto:swarajyaindustries@example.com",
      description: "Send us an email anytime",
    },
    {
      icon: MapPin,
      title: "Address",
      content: "MIDC / Workshop / Location",
      href: "#",
      description: "Visit our workshop",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-2xl font-bold text-steel mb-4">Get in Touch</h3>
        <p className="text-gray-600 leading-relaxed">
          Have a project in mind? We&apos;d love to hear from you. Reach out
          through any of these channels, and our team will get back to you
          promptly.
        </p>
      </div>

      <div className="space-y-4">
        {contactInfo.map((info, index) => (
          <motion.div
            key={info.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-soft-lg transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="bg-royal/10 rounded-2xl p-3 flex-shrink-0">
                <info.icon className="w-6 h-6 text-royal" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-steel mb-1">{info.title}</h4>
                {info.href !== "#" ? (
                  <Link
                    href={info.href}
                    className="text-royal hover:text-royal/80 transition-colors block mb-1"
                  >
                    {info.content}
                  </Link>
                ) : (
                  <p className="text-gray-700 mb-1">{info.content}</p>
                )}
                <p className="text-sm text-gray-500">{info.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-gradient-to-br from-royal to-blue-600 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center gap-3 mb-3">
          <MessageCircle className="w-6 h-6" />
          <h4 className="font-semibold text-lg">Quick Response</h4>
        </div>
        <p className="text-gray-100 text-sm">
          We typically respond within 24 hours. For urgent inquiries, please
          call us directly.
        </p>
      </motion.div>
    </motion.div>
  );
}

