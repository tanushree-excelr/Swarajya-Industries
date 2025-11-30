"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  CheckCircle2,
  Palette,
  Clock,
  DollarSign,
  Heart,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const reasons = [
  {
    icon: CheckCircle2,
    title: "Quality Materials",
    description:
      "We use only premium materials that ensure durability and long-lasting beauty for your property.",
    color: "text-royal",
    bgColor: "bg-royal/10",
  },
  {
    icon: Palette,
    title: "Custom Designs",
    description:
      "Every project is unique. We work with you to create custom designs that match your vision and style.",
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
  },
  {
    icon: Clock,
    title: "Timely Completion",
    description:
      "We respect your time and deadlines. Projects are completed on schedule without compromising quality.",
    color: "text-green-600",
    bgColor: "bg-green-600/10",
  },
  {
    icon: DollarSign,
    title: "Competitive Pricing",
    description:
      "Transparent pricing with no hidden costs. Quality fabrication at fair and competitive rates.",
    color: "text-purple-600",
    bgColor: "bg-purple-600/10",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description:
      "Your satisfaction is our priority. We ensure every project exceeds expectations and brings you joy.",
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
  },
];

export default function CivilWhyChooseUs() {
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
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Excellence in every detail, commitment in every project
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className={`w-16 h-16 rounded-2xl ${reason.bgColor} flex items-center justify-center mb-4`}
                  >
                    <reason.icon className={`w-8 h-8 ${reason.color}`} />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {reason.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {reason.description}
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

