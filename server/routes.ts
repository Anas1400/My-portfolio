import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Projects API
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(404).json({ message: "Invalid ID" });
    }
    const project = await storage.getProject(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  });

  // Contact API (Mock implementation as requested "no backend required")
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      // In a real app, we would send an email here
      console.log("Contact form submission:", input);
      res.json({ message: "Message sent successfully" });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid input" });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Seed the database on startup
  await seedDatabase();

  return httpServer;
}

// Seed function to be called from index.ts or manually
export async function seedDatabase() {
  const existing = await storage.getProjects();
  if (existing.length === 0) {
    const seedProjects = [
      {
        title: "E-Commerce Dashboard",
        shortDescription: "A comprehensive dashboard for managing online stores.",
        fullDescription: "Built a fully functional admin dashboard for e-commerce platforms. Features include real-time sales tracking, inventory management, and user analytics. Implemented complex data visualization using Recharts and optimized performance for large datasets.",
        techStack: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
        role: "Frontend Developer",
        category: "Fullstack",
        liveLink: "https://demo.example.com",
        githubLink: "https://github.com/example/dashboard",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426&ixlib=rb-4.0.3",
      },
      {
        title: "Task Management App",
        shortDescription: "Drag-and-drop task organizer with team collaboration features.",
        fullDescription: "A Trello-style task management application supporting drag-and-drop interactions, column customization, and real-time updates. Focused on creating a smooth, native-like drag-and-drop experience using React DnD.",
        techStack: ["React", "Redux", "Node.js", "Socket.io"],
        role: "Full Stack Developer",
        category: "Logic",
        liveLink: "https://tasks.example.com",
        githubLink: "https://github.com/example/tasks",
        imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=2372&ixlib=rb-4.0.3",
      },
      {
        title: "Travel Companion",
        shortDescription: "Interactive map-based travel journaling application.",
        fullDescription: "An interactive travel log that allows users to pin locations on a map, add photos, and write journal entries. Integrated Mapbox API for custom map styles and implemented geolocation features.",
        techStack: ["React", "Leaflet", "Firebase", "Framer Motion"],
        role: "Frontend Developer",
        category: "UI",
        liveLink: "https://travel.example.com",
        githubLink: "https://github.com/example/travel",
        imageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2370&ixlib=rb-4.0.3",
      }
    ];

    for (const p of seedProjects) {
      await storage.createProject(p);
    }
    console.log("Database seeded with projects");
  }
}
