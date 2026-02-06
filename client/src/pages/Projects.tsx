import { Section, SectionHeader } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { useProjects } from "@/hooks/use-projects";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "UI", "Logic", "Fullstack"];

export default function Projects() {
  const { data: projects, isLoading, error } = useProjects();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects?.filter(p => 
    activeCategory === "All" || p.category === activeCategory
  ) || [];

  return (
    <div className="pt-20 min-h-screen">
      <Section>
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            title="My Projects" 
            subtitle="A collection of apps and experiments I've built."
          />

          {/* Filter Tabs */}
          <div className="flex justify-center mb-12 flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive font-medium">Failed to load projects. Please try again later.</p>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProjectCard project={project} index={0} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {!isLoading && filteredProjects.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No projects found in this category.
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
