import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronDown, Layout, Code, Smartphone, CheckCircle2, Palette, Terminal, Database } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/button";
import { useProjects } from "@/hooks/use-projects";

const skillGroups = [
  {
    title: "Core Development",
    icon: <Code className="w-6 h-6" />,
    skills: ["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "HTML5", "CSS3"]
  },
  {
    title: "Styling & UI",
    icon: <Palette className="w-6 h-6" />,
    skills: ["Tailwind CSS", "Framer Motion", "SASS/SCSS", "Styled Components", "Responsive Design", "UI/UX Principles"]
  },
  {
    title: "Tools & Workflow",
    icon: <Terminal className="w-6 h-6" />,
    skills: ["Git & GitHub", "VS Code", "Vite", "Webpack", "npm/yarn", "Figma"]
  },
  {
    title: "Backend Familiarity",
    icon: <Database className="w-6 h-6" />,
    skills: ["Node.js", "Express", "PostgreSQL", "REST APIs", "SQL", "Drizzle ORM"]
  }
];

export default function Home() {
  const { data: projects, isLoading } = useProjects();
  const featuredProjects = projects?.slice(0, 3) || [];

  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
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
              <div className="relative z-10 w-full aspect-square max-w-md mx-auto">
                 <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl opacity-20 rotate-6 transform transition-transform hover:rotate-3 duration-500"></div>
                 <div className="absolute inset-0 bg-card border border-border rounded-3xl shadow-2xl overflow-hidden group">
                    <div className="absolute inset-0 flex items-center justify-center bg-muted/20">
                      {/* Placeholder for real image */}
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-transparent to-background/50">
                        <div className="w-48 h-48 rounded-2xl bg-primary/10 border-2 border-dashed border-primary/30 flex items-center justify-center mb-4 overflow-hidden group-hover:border-primary/50 transition-colors">
                          <img 
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000" 
                            alt="Anas Mahmoud"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <p className="text-sm font-medium text-muted-foreground">Replace with your photo</p>
                      </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce hidden md:block cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <ChevronDown />
        </motion.div>
      </section>

      {/* About Section */}
      <Section id="about" className="bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            title="About Me" 
            subtitle="My journey and focus as a developer."
          />
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="prose prose-lg text-muted-foreground">
              <p className="mb-6">
                Hello! I'm Anas, a passionate frontend developer dedicated to creating intuitive and visually stunning web applications.
              </p>
              <p className="mb-6">
                With a strong understanding of React fundamentals and modern CSS, I transform complex requirements into clean, maintainable code. I believe that good design is invisible—it just works.
              </p>
              <p>
                When I'm not coding, you can find me exploring new UI trends, contributing to open source, or learning about backend technologies to become a more rounded full-stack engineer.
              </p>
            </div>
            
            <div className="bg-card p-8 rounded-3xl border border-border shadow-xl">
              <h3 className="text-xl font-bold mb-6 font-display">Why work with me?</h3>
              <ul className="space-y-4">
                {[
                  "Clean, semantic code",
                  "Responsive & mobile-first approach",
                  "Eye for detail & aesthetics",
                  "Performance optimized",
                  "Accessible by default",
                  "Great communicator"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" className="bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader 
            title="Technical Skills" 
            subtitle="My toolbox for building digital products."
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    {group.icon}
                  </div>
                  <h3 className="text-xl font-bold font-display">{group.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-4 py-2 bg-secondary rounded-lg text-sm font-medium text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section id="projects" className="bg-background">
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

