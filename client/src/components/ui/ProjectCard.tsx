import { Link } from "wouter";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 flex flex-col h-full"
    >
      <Link href={`/project/${project.id}`}>
        <a className="block overflow-hidden relative aspect-video cursor-pointer">
          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
             <span className="bg-background/90 text-foreground px-4 py-2 rounded-full font-medium text-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
               View Details
             </span>
          </div>
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </a>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <Badge variant="outline" className="mb-2 bg-secondary/50 text-secondary-foreground border-transparent">
              {project.category}
            </Badge>
            <h3 className="text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
              <Link href={`/project/${project.id}`}>{project.title}</Link>
            </h3>
          </div>
        </div>
        
        <p className="text-muted-foreground line-clamp-2 mb-6 text-sm leading-relaxed">
          {project.shortDescription}
        </p>
        
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.slice(0, 3).map((tech) => (
              <span key={tech} className="text-xs font-medium px-2 py-1 rounded bg-muted text-muted-foreground">
                {tech}
              </span>
            ))}
            {project.techStack.length > 3 && (
              <span className="text-xs font-medium px-2 py-1 rounded bg-muted text-muted-foreground">
                +{project.techStack.length - 3}
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <Link href={`/project/${project.id}`}>
              <a className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
                Read Case Study <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </Link>
            
            <div className="flex gap-3">
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" title="View Source">
                  <Github className="w-5 h-5" />
                </a>
              )}
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" title="Live Demo">
                  <ExternalLink className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
