import { pgTable, text, serial, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(), // For the details page
  techStack: jsonb("tech_stack").$type<string[]>().notNull(),
  role: text("role").notNull(),
  category: text("category").notNull(), // "UI", "Logic", "Fullstack", etc.
  liveLink: text("live_link"),
  githubLink: text("github_link"),
  imageUrl: text("image_url").notNull(),
});

export const insertProjectSchema = createInsertSchema(projects);

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

// Contact form schema (even if no backend persistence, good to have validation)
export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactForm = z.infer<typeof contactSchema>;
