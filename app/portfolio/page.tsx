"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PortfolioHero from "@/components/portfolio-hero";
import PortfolioFilters, { FilterType } from "@/components/portfolio-filters";
import ProjectCard from "@/components/project-card";
import Lightbox from "@/components/lightbox";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: FilterType;
  images?: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Steel Plant Structure",
    description: "Complete structural fabrication for 50,000 sq ft manufacturing facility",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
    category: "Industrial",
    images: [
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070",
    ],
  },
  {
    id: 2,
    title: "Modern Residential Gate",
    description: "Elegant custom gate design for residential property with security features",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070",
    category: "Civil",
  },
  {
    id: 3,
    title: "Industrial Warehouse Framework",
    description: "Large-scale structural steel for 100,000 sq ft warehouse facility",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070",
    category: "Industrial",
  },
  {
    id: 4,
    title: "Balcony Railing System",
    description: "Beautiful railing installation for modern apartment complex",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
    category: "Civil",
  },
  {
    id: 5,
    title: "Processing Plant Components",
    description: "Custom industrial components for chemical processing facility",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070",
    category: "Industrial",
  },
  {
    id: 6,
    title: "Custom Shop Front Design",
    description: "Unique fabricated shop front with modern architectural elements",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
    category: "Custom Fabrication",
  },
  {
    id: 7,
    title: "Power Plant Installation",
    description: "Complete plant installation and assembly for energy facility",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
    category: "Industrial",
  },
  {
    id: 8,
    title: "Residential Balcony",
    description: "Complete balcony fabrication with decorative elements and railings",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070",
    category: "Civil",
  },
  {
    id: 9,
    title: "Storage Rack System",
    description: "Custom storage racks for commercial warehouse application",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070",
    category: "Custom Fabrication",
  },
  {
    id: 10,
    title: "Manufacturing Equipment Base",
    description: "Heavy-duty base structures for industrial machinery",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
    category: "Industrial",
  },
  {
    id: 11,
    title: "Roofing Structure",
    description: "Durable roofing fabrication for residential building complex",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
    category: "Civil",
  },
  {
    id: 12,
    title: "Artistic Metal Sculpture",
    description: "Custom artistic fabrication for public space installation",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070",
    category: "Custom Fabrication",
  },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxTitle, setLightboxTitle] = useState("");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleImageClick = (project: Project) => {
    const images = project.images || [project.image];
    setLightboxImages(images);
    setLightboxIndex(0);
    setLightboxTitle(project.title);
    setLightboxOpen(true);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PortfolioHero />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                onClick={() => handleImageClick(project)}
                className="cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  category={project.category}
                  delay={index * 0.05}
                />
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onIndexChange={setLightboxIndex}
        title={lightboxTitle}
      />

      <Footer />
    </main>
  );
}
