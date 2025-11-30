"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Zap, Shield } from "lucide-react";

export default function IndustrialAbout() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-steel mb-6">
              Built for Industrial Excellence
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              At Swarajya Industries, we specialize in heavy industrial
              fabrication that meets the rigorous demands of manufacturing,
              processing, and infrastructure sectors. Our expertise spans
              structural steel fabrication, industrial component manufacturing,
              and complete plant installation services.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We understand that industrial projects require precision,
              durability, and reliability. Every component we fabricate undergoes
              stringent quality control to ensure it meets or exceeds industry
              standards. Our team combines advanced fabrication techniques with
              decades of experience to deliver solutions that power your
              operations.
            </p>

            {/* Key Points */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              {[
                { icon: Target, label: "Precision", color: "text-royal" },
                { icon: Zap, label: "Efficiency", color: "text-blue-600" },
                { icon: Shield, label: "Reliability", color: "text-green-600" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-gray-100 rounded-2xl p-4 mb-2 inline-block">
                    <item.icon className={`w-8 h-8 ${item.color} mx-auto`} />
                  </div>
                  <p className="text-sm font-medium text-steel">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-soft-lg">
              <div
                className="aspect-[4/3] bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070')",
                }}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-royal text-white p-6 rounded-2xl shadow-soft-lg hidden lg:block max-w-xs">
              <div className="text-2xl font-bold mb-2">1000+</div>
              <div className="text-sm">Industrial Projects Completed</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

