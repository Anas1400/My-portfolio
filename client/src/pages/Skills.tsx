import { Section, SectionHeader } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { Code, Palette, Terminal, Database, Globe, Cpu } from "lucide-react";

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

export default function Skills() {
  return (
    <div className="pt-20">
      <Section>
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
    </div>
  );
}
