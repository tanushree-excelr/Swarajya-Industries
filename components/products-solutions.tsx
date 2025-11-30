"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  DoorOpen,
  Fence,
  Home,
  Building,
  Package,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const products = [
  {
    icon: DoorOpen,
    title: "Gates",
    description:
      "Custom gates for homes, commercial properties, and industrial facilities. Security meets style with durable designs.",
    color: "text-royal",
    bgColor: "bg-royal/10",
  },
  {
    icon: Fence,
    title: "Railings",
    description:
      "Elegant railings for balconies, staircases, and terraces. Safety and aesthetics combined in beautiful designs.",
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
  },
  {
    icon: Home,
    title: "Balcony",
    description:
      "Complete balcony fabrication including railings, supports, and decorative elements. Enhance your home&apos;s appeal.",
    color: "text-green-600",
    bgColor: "bg-green-600/10",
  },
  {
    icon: Building,
    title: "Roofing",
    description:
      "Durable roofing systems and structural supports. Weather-resistant solutions for long-lasting protection.",
    color: "text-purple-600",
    bgColor: "bg-purple-600/10",
  },
  {
    icon: Package,
    title: "Racks",
    description:
      "Storage racks and shelving systems for commercial and residential use. Organized spaces with custom solutions.",
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
  },
];

export default function ProductsSolutions() {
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
            Products & Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quality products crafted for your civil and residential needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 text-center bg-white">
                <CardHeader>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-2xl ${product.bgColor} flex items-center justify-center mb-4 mx-auto`}
                  >
                    <product.icon className={`w-8 h-8 ${product.color}`} />
                  </motion.div>
                  <CardTitle className="text-xl text-steel">
                    {product.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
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

