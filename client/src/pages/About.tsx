import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="pt-20">
      <Section className="min-h-[80vh] flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h1 
              className="text-4xl md:text-5xl font-display font-bold text-foreground mb-8 text-center"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              About Me
            </motion.h1>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div 
                className="prose prose-lg text-muted-foreground"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <p className="mb-6">
                  Hello! I'm Anas, a passionate frontend developer dedicated to creating intuitive and visually stunning web applications.
                </p>
                <p className="mb-6">
                  With a strong understanding of React fundamentals and modern CSS, I transform complex requirements into clean, maintainable code. I believe that good design is invisible—it just works.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new UI trends, contributing to open source, or learning about backend technologies to become a more rounded full-stack engineer.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-card p-8 rounded-3xl border border-border shadow-xl"
              >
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
              </motion.div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
