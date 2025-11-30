"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Scissors,
  Sparkles,
  Gauge,
  Building2,
  Wrench,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const offerings = [
  {
    icon: Scissors,
    title: "Cutting",
    description:
      "Precision cutting services for accurate shapes and clean edges. Perfect for custom designs and standard applications.",
    color: "text-royal",
    bgColor: "bg-royal/10",
  },
  {
    icon: Sparkles,
    title: "Welding",
    description:
      "Expert welding services ensuring strong, seamless joints. Professional finish for all your fabrication needs.",
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
  },
  {
    icon: Gauge,
    title: "Bending",
    description:
      "Precision metal bending and forming to create custom curves and angles. Shape metal to your exact specifications.",
    color: "text-green-600",
    bgColor: "bg-green-600/10",
  },
  {
    icon: Building2,
    title: "Structural",
    description:
      "Complete structural fabrication for buildings, frameworks, and support systems. Built strong and built right.",
    color: "text-purple-600",
    bgColor: "bg-purple-600/10",
  },
  {
    icon: Wrench,
    title: "Custom Fabrication",
    description:
      "Tailored fabrication solutions designed to your unique requirements. From concept to completion, we deliver.",
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
  },
];

export default function WhatWeOffer() {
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
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Complete fabrication capabilities for your civil projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offerings.map((offering, index) => (
            <motion.div
              key={offering.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 text-center bg-white">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className={`w-16 h-16 rounded-2xl ${offering.bgColor} flex items-center justify-center mb-4 mx-auto`}
                  >
                    <offering.icon className={`w-8 h-8 ${offering.color}`} />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {offering.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-sm leading-relaxed">
                    {offering.description}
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

