"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Factory,
  Zap,
  Droplet,
  Package,
  Car,
  Building2,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const industries = [
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Production facilities and manufacturing plants",
  },
  {
    icon: Zap,
    title: "Power & Energy",
    description: "Power plants and energy infrastructure",
  },
  {
    icon: Droplet,
    title: "Oil & Gas",
    description: "Refineries and processing facilities",
  },
  {
    icon: Package,
    title: "Warehousing",
    description: "Storage facilities and distribution centers",
  },
  {
    icon: Car,
    title: "Automotive",
    description: "Automotive manufacturing and assembly",
  },
  {
    icon: Building2,
    title: "Infrastructure",
    description: "Large-scale infrastructure projects",
  },
];

export default function IndustriesServed() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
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
            Industries We Serve
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by leading industries across multiple sectors
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 text-center">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-2xl bg-royal/10 flex items-center justify-center mb-4 mx-auto"
                  >
                    <industry.icon className="w-8 h-8 text-royal" />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {industry.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{industry.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

