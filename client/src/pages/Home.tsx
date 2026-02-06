import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronDown, Layout, Code, Smartphone } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/button";
import { useProjects } from "@/hooks/use-projects";

export default function Home() {
  const { data: projects, isLoading } = useProjects();
  const featuredProjects = projects?.slice(0, 3) || [];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent-foreground font-medium text-sm mb-6">
                Available for hire
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-tight mb-6">
                Hi, I'm <span className="gradient-text">Anas</span>.
                <br />
                <span className="text-4xl md:text-6xl text-muted-foreground">Frontend Developer.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                I build modern, responsive, and interactive web interfaces using React, focusing on clean architecture and delightful user experiences.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/projects" className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300">
                    View My Work
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-all duration-300">
                    Contact Me
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden md:block"
            >
              {/* Artistic abstract composition instead of face */}
              <div className="relative z-10 w-full aspect-square max-w-md mx-auto">
                 <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl opacity-20 rotate-6 transform transition-transform hover:rotate-3 duration-500"></div>
                 <div className="absolute inset-0 bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center">
                    <div className="text-center p-8">
                      <Code className="w-20 h-20 text-primary mx-auto mb-4 opacity-50" />
                      <div className="space-y-2">
                        <div className="h-2 w-32 bg-muted rounded mx-auto"></div>
                        <div className="h-2 w-24 bg-muted rounded mx-auto"></div>
                        <div className="h-2 w-28 bg-muted rounded mx-auto"></div>
                      </div>
                      <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="p-4 bg-secondary/30 rounded-xl">
                          <Layout className="w-8 h-8 text-primary mb-2 mx-auto" />
                          <span className="text-xs font-semibold">UI Design</span>
                        </div>
                        <div className="p-4 bg-accent/10 rounded-xl">
                          <Smartphone className="w-8 h-8 text-accent mb-2 mx-auto" />
                          <span className="text-xs font-semibold">Responsive</span>
                        </div>
                      </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <ChevronDown />
        </motion.div>
      </section>

      {/* Featured Projects */}
      <Section className="bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            title="Selected Work" 
            subtitle="A few highlights from my recent projects."
          />
          
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Link href="/projects" className="inline-flex items-center font-semibold text-primary hover:text-primary/80 hover:underline decoration-2 underline-offset-4 transition-all">
                View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
