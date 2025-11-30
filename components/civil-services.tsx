"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Building2,
  Home,
  Store,
  Warehouse,
  Hammer,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    icon: Building2,
    title: "Civil Fabrication",
    description:
      "Complete civil fabrication services for infrastructure projects, bridges, and public works. Durable solutions built to last.",
    color: "from-royal/20 to-royal/5",
  },
  {
    icon: Home,
    title: "Residential Fabrication",
    description:
      "Custom fabrication for homes including gates, railings, balconies, and structural elements. Beautiful and functional.",
    color: "from-blue-600/20 to-blue-600/5",
  },
  {
    icon: Store,
    title: "Commercial Fabrication",
    description:
      "Professional fabrication services for commercial buildings, offices, and retail spaces. Modern designs that impress.",
    color: "from-green-600/20 to-green-600/5",
  },
  {
    icon: Warehouse,
    title: "Shops & Sheds",
    description:
      "Fabrication of shop fronts, sheds, and storage structures. Practical solutions for business and storage needs.",
    color: "from-orange-600/20 to-orange-600/5",
  },
];

export default function CivilServices() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="services"
      className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-steel mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive fabrication solutions for civil and residential projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}
                  >
                    <service.icon className="w-8 h-8 text-royal" />
                  </motion.div>
                  <CardTitle className="text-2xl text-steel">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

