"use client";

import { motion, MotionProps } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MotionFadeUpProps extends Omit<MotionProps, "initial" | "animate"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  margin?: string;
}

export default function MotionFadeUp({
  children,
  delay = 0,
  duration = 0.6,
  className,
  once = true,
  margin = "-100px",
  ...props
}: MotionFadeUpProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: margin as any });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration, delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
