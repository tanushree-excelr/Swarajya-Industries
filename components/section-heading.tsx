"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center" | "right";
}

export default function SectionHeading({
  title,
  description,
  className,
  align = "center",
}: SectionHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const alignClasses = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className={cn("mb-12 md:mb-16", alignClasses[align], className)}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-steel mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}


