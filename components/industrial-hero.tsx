"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Factory } from "lucide-react";
import Link from "next/link";

export default function IndustrialHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-steel">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-steel/95 via-steel/90 to-steel/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(47,51,55,0.8)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-block mb-4"
          >
            <div className="bg-royal/20 backdrop-blur-sm rounded-2xl p-4 inline-flex items-center gap-3">
              <Factory className="w-8 h-8 text-royal" />
              <span className="text-white font-semibold text-lg">
                Heavy Industrial Fabrication
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            Powering Industry with{" "}
            <span className="text-royal">Precision Fabrication</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed"
          >
            Heavy-duty fabrication solutions for manufacturing plants, industrial
            facilities, and large-scale infrastructure projects. Built to last,
            engineered to perform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-royal hover:bg-royal/90 text-white text-lg px-8 py-6 shadow-soft-lg"
            >
              <Link href="#services" className="flex items-center gap-2">
                Explore Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 text-lg px-8 py-6"
            >
              <Link href="/contact">Get Quote</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Industrial Accent Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-steel to-transparent" />
    </section>
  );
}

