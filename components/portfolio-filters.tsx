"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type FilterType = "All" | "Industrial" | "Civil" | "Custom Fabrication";

interface PortfolioFiltersProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: FilterType[] = ["All", "Industrial", "Civil", "Custom Fabrication"];

export default function PortfolioFilters({
  activeFilter,
  onFilterChange,
}: PortfolioFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4 justify-center mb-12">
      {filters.map((filter, index) => (
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <Button
            variant={activeFilter === filter ? "default" : "outline"}
            onClick={() => onFilterChange(filter)}
            className={cn(
              "rounded-2xl transition-all",
              activeFilter === filter
                ? "bg-royal hover:bg-royal/90 text-white"
                : "border-royal text-royal hover:bg-royal/5"
            )}
          >
            {filter}
          </Button>
        </motion.div>
      ))}
    </div>
  );
}

