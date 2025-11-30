"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Factory, Shield, Award } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="about"
      className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-steel mb-4">
            Crafting Strength through Expertise & Integrity
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Welcome to <span className="font-semibold text-royal">Swarajya Industries</span> — a
              fabrication house committed to transforming raw metal into robust,
              reliable structures. With expertise spanning civil fabrication,
              industrial fabrication, and heavy fabrication, we provide a wide
              array of services including cutting, welding, bending, and on-site
              fabrication works.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our commitment to quality, precision, and timely delivery has made
              us a trusted partner for projects of all scales. We combine
              traditional craftsmanship with modern technology to deliver
              solutions that stand the test of time.
            </p>

            {/* Feature Icons */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              {[
                { icon: Factory, label: "Industrial Grade" },
                { icon: Shield, label: "Quality Assured" },
                { icon: Award, label: "Expert Team" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-royal/10 rounded-2xl p-4 mb-2 inline-block">
                    <item.icon className="w-8 h-8 text-royal mx-auto" />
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
            transition={{ duration: 0.8, delay: 0.3 }}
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
            <div className="absolute -bottom-6 -left-6 bg-royal text-white p-6 rounded-2xl shadow-soft-lg hidden md:block">
              <div className="text-3xl font-bold">15+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
