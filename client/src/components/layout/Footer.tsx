import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/60 py-12 md:py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Link href="/" className="text-xl font-display font-bold text-foreground mb-4 block">
                Anas Mahmoud
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
              Crafting beautiful digital experiences with a focus on motion, accessibility, and performance.
            </p>
            <div className="flex gap-4">
              <SocialLink href="https://github.com" icon={<Github className="w-5 h-5" />} />
              <SocialLink href="https://linkedin.com" icon={<Linkedin className="w-5 h-5" />} />
              <SocialLink href="https://twitter.com" icon={<Twitter className="w-5 h-5" />} />
              <SocialLink href="mailto:anas@example.com" icon={<Mail className="w-5 h-5" />} />
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2">
              <FooterLink href="/" label="Home" />
              <FooterLink href="/about" label="About" />
              <FooterLink href="/projects" label="Projects" />
              <FooterLink href="/contact" label="Contact" />
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Privacy Policy</li>
              <li className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Terms of Service</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Anas Mahmoud. All rights reserved.</p>
          <p>Built with React & Tailwind</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-primary hover:text-primary-foreground hover:-translate-y-1 transition-all duration-300"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors block py-1">
          {label}
      </Link>
    </li>
  );
}
