"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Steel Plant Structure",
    description: "Complete structural fabrication for 50,000 sq ft manufacturing facility",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
    category: "Heavy Fabrication",
  },
  {
    title: "Industrial Warehouse Framework",
    description: "Large-scale structural steel for 100,000 sq ft warehouse",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070",
    category: "Structural",
  },
  {
    title: "Processing Plant Components",
    description: "Custom industrial components for chemical processing facility",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070",
    category: "Component Fabrication",
  },
  {
    title: "Power Plant Installation",
    description: "Complete plant installation and assembly for energy facility",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
    category: "Plant Installation",
  },
  {
    title: "Manufacturing Equipment Base",
    description: "Heavy-duty base structures for industrial machinery",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
    category: "Heavy Fabrication",
  },
  {
    title: "Refinery Structural Work",
    description: "Specialized structural fabrication for oil & gas facility",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070",
    category: "Structural",
  },
];

export default function IndustrialProjects() {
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
            Recent Industrial Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Showcasing our expertise in heavy industrial fabrication
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-gray-200 shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${project.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-steel/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-block bg-royal text-white px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-steel">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {project.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <Button asChild size="lg" className="bg-royal hover:bg-royal/90">
            <Link href="/portfolio" className="flex items-center gap-2">
              View All Projects
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

