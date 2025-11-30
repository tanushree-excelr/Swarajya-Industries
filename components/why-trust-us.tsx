"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  CheckCircle2,
  Users,
  Clock,
  Award,
  ShieldCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const trustPoints = [
  {
    icon: CheckCircle2,
    title: "Proven Track Record",
    description:
      "Thousands of successful industrial projects completed on time and within budget. Our portfolio speaks for itself.",
    color: "text-royal",
    bgColor: "bg-royal/10",
  },
  {
    icon: Users,
    title: "Expert Engineering Team",
    description:
      "Skilled engineers and fabricators with decades of combined experience in heavy industrial fabrication.",
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
  },
  {
    icon: Clock,
    title: "Timely Project Delivery",
    description:
      "Efficient project management ensures your industrial projects are completed on schedule, every time.",
    color: "text-green-600",
    bgColor: "bg-green-600/10",
  },
  {
    icon: Award,
    title: "Quality Certifications",
    description:
      "ISO certified processes and adherence to international quality standards for industrial fabrication.",
    color: "text-purple-600",
    bgColor: "bg-purple-600/10",
  },
  {
    icon: ShieldCheck,
    title: "Safety First Approach",
    description:
      "Rigorous safety protocols and compliance with industrial safety standards on every project.",
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
  },
];

export default function WhyTrustUs() {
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
            Why Industrial Clients Trust Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Delivering excellence that industrial leaders depend on
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className={`w-16 h-16 rounded-2xl ${point.bgColor} flex items-center justify-center mb-4`}
                  >
                    <point.icon className={`w-8 h-8 ${point.color}`} />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {point.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {point.description}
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

