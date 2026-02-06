import { useRoute, Link } from "wouter";
import { useProject } from "@/hooks/use-projects";
import { ArrowLeft, ExternalLink, Github, Calendar, User, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ProjectDetails() {
  const [match, params] = useRoute("/project/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: project, isLoading, error } = useProject(id);

  if (isLoading) {
    return (
      <div className="pt-32 container mx-auto px-4 text-center">
        <div className="animate-pulse space-y-8 max-w-4xl mx-auto">
          <div className="h-8 w-32 bg-muted rounded"></div>
          <div className="h-12 w-3/4 bg-muted rounded"></div>
          <div className="h-96 w-full bg-muted rounded-2xl"></div>
          <div className="space-y-4">
            <div className="h-4 w-full bg-muted rounded"></div>
            <div className="h-4 w-5/6 bg-muted rounded"></div>
            <div className="h-4 w-4/6 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="pt-32 container mx-auto px-4 text-center">
        <h1 className="text-2xl font-bold text-destructive mb-4">Project not found</h1>
        <Link href="/projects">
          <a className="text-primary hover:underline">← Back to Projects</a>
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <Link href="/projects">
          <a className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Projects
          </a>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                {project.category}
              </Badge>
              <span className="text-muted-foreground text-sm">•</span>
              <span className="text-muted-foreground text-sm flex items-center gap-1">
                <User className="w-3 h-3" /> {project.role}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              {project.shortDescription}
            </p>
          </div>

          {/* Hero Image */}
          <div className="rounded-3xl overflow-hidden shadow-2xl mb-12 border border-border/50 bg-muted">
            {/* Unsplash image loaded dynamically via project.imageUrl */}
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-auto object-cover max-h-[600px]"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-display font-bold mb-6 text-foreground">Overview</h2>
              <div className="prose prose-lg text-muted-foreground prose-headings:text-foreground prose-a:text-primary mb-12">
                {project.fullDescription.split('\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-primary" /> Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="outline" className="font-medium bg-background">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                <h3 className="font-bold text-foreground mb-4">Links</h3>
                <div className="space-y-3">
                  {project.liveLink && (
                    <a 
                      href={project.liveLink}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-md shadow-primary/20"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                    </a>
                  )}
                  {project.githubLink && (
                    <a 
                      href={project.githubLink}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
                    >
                      <Github className="w-4 h-4 mr-2" /> View Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
