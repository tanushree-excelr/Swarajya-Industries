"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  CheckCircle2,
  Users,
  Clock,
  Settings,
  ShieldCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: CheckCircle2,
    title: "Comprehensive Solutions",
    description:
      "End-to-end fabrication services from design to installation, all under one roof.",
    color: "text-royal",
    bgColor: "bg-royal/10",
  },
  {
    icon: Users,
    title: "Skilled Team",
    description:
      "Experienced professionals with years of expertise in fabrication and engineering.",
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description:
      "Commitment to deadlines with efficient project management and execution.",
    color: "text-green-600",
    bgColor: "bg-green-600/10",
  },
  {
    icon: Settings,
    title: "Customized Approach",
    description:
      "Tailored solutions designed to meet your specific requirements and challenges.",
    color: "text-purple-600",
    bgColor: "bg-purple-600/10",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Quality Compliance",
    description:
      "Strict adherence to safety standards and quality certifications in all projects.",
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
  },
];

export default function WhyChooseUs() {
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
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Excellence in every project, commitment in every detail
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className={`w-16 h-16 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-4`}
                  >
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base">
                    {feature.description}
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
