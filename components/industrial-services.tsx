"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Factory,
  Building2,
  Cog,
  Wrench,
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
    icon: Factory,
    title: "Heavy Fabrication",
    description:
      "Large-scale metal fabrication for industrial machinery, equipment bases, and heavy-duty structures. Built to withstand extreme conditions and heavy loads.",
    color: "from-royal/20 to-royal/5",
  },
  {
    icon: Building2,
    title: "Structural Fabrication",
    description:
      "Complete structural steel fabrication for industrial buildings, warehouses, and facilities. From beams to trusses, we fabricate it all.",
    color: "from-blue-600/20 to-blue-600/5",
  },
  {
    icon: Cog,
    title: "Industrial Component Fabrication",
    description:
      "Precision fabrication of custom industrial components, parts, and assemblies. Tailored solutions for your specific manufacturing needs.",
    color: "from-green-600/20 to-green-600/5",
  },
  {
    icon: Wrench,
    title: "Plant Installation",
    description:
      "End-to-end plant installation services including fabrication, assembly, and on-site installation. Complete turnkey solutions for your facility.",
    color: "from-orange-600/20 to-orange-600/5",
  },
];

export default function IndustrialServices() {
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
            Industrial Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive fabrication solutions for industrial applications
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
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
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

