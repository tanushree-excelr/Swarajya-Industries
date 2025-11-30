"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Scissors,
  Wrench,
  Gauge,
  Factory,
  Building2,
  Sparkles,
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
    icon: Scissors,
    title: "Cutting",
    description:
      "Precision cutting services using advanced machinery for accurate metal fabrication.",
    color: "from-royal/20 to-royal/5",
  },
  {
    icon: Sparkles,
    title: "Welding",
    description:
      "Expert welding services ensuring strong, durable joints for all fabrication needs.",
    color: "from-orange-500/20 to-orange-500/5",
  },
  {
    icon: Gauge,
    title: "Bending & Forming",
    description:
      "Professional metal bending and forming to create custom shapes and structures.",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: Factory,
    title: "Heavy / Industrial Fabrication",
    description:
      "Large-scale industrial fabrication for heavy machinery and equipment.",
    color: "from-steel/20 to-steel/5",
  },
  {
    icon: Building2,
    title: "Civil Fabrication & Site Work",
    description:
      "On-site fabrication services for construction and civil engineering projects.",
    color: "from-green-500/20 to-green-500/5",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="services"
      className="py-20 md:py-32 bg-white"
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
            Comprehensive fabrication solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}
                  >
                    <service.icon className="w-8 h-8 text-royal" />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base">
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
