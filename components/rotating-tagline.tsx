"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const taglines = [
  "Fabrication that lasts. Quality you can trust.",
  "We don't just build steel — we build reliability.",
  "Strong design. Strong steel. Strong execution.",
  "Where fabrication meets precision.",
];

export default function RotatingTagline() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % taglines.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-8 sm:h-10 md:h-12 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="text-lg sm:text-xl md:text-2xl text-gray-200 font-medium absolute inset-0"
        >
          {taglines[currentIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

