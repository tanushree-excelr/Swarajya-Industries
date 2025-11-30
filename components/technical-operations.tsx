"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Scissors,
  Flame,
  Sparkles,
  Gauge,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const operations = [
  {
    icon: Scissors,
    title: "CNC Cutting",
    description:
      "Precision computer-controlled cutting for accurate shapes and dimensions. Ideal for complex industrial components requiring exact specifications.",
    color: "text-royal",
    bgColor: "bg-royal/10",
  },
  {
    icon: Flame,
    title: "Oxy Fuel Cutting",
    description:
      "High-temperature oxy-fuel cutting for thick metal plates. Efficient and cost-effective for large-scale industrial fabrication projects.",
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
  },
  {
    icon: Sparkles,
    title: "MIG/TIG/ARC Welding",
    description:
      "Advanced welding techniques including MIG, TIG, and ARC welding. Expert welders ensure strong, durable joints for industrial applications.",
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
  },
  {
    icon: Gauge,
    title: "Bending",
    description:
      "Precision metal bending and forming services. From simple angles to complex curves, we shape metal to your exact specifications.",
    color: "text-green-600",
    bgColor: "bg-green-600/10",
  },
];

export default function TechnicalOperations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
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
            Technical Operations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            State-of-the-art equipment and techniques for precision fabrication
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {operations.map((operation, index) => (
            <motion.div
              key={operation.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 text-center">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className={`w-16 h-16 rounded-2xl ${operation.bgColor} flex items-center justify-center mb-4 mx-auto`}
                  >
                    <operation.icon className={`w-8 h-8 ${operation.color}`} />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {operation.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-sm leading-relaxed">
                    {operation.description}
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

