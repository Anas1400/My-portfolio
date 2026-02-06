# replit.md

## Overview

This is a personal portfolio website for **Anas Mahmoud**, a Front-End / React Developer. The site showcases projects, skills, and provides a contact form. It's built as a full-stack application with a React frontend and Express backend, using PostgreSQL for data persistence. The portfolio features smooth animations, an artistic calm design aesthetic, and a "Slate & Sage" color palette.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript (no SSR/RSC)
- **Routing**: Wouter (lightweight React router) — routes include Home, Projects, Project Details, Contact, and a 404 page
- **State Management**: TanStack React Query for server state; no global client state manager
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support), custom fonts (Outfit for display, DM Sans for body)
- **UI Components**: shadcn/ui component library (new-york style) built on Radix UI primitives — extensive set already installed
- **Animations**: Framer Motion for page transitions, scroll animations, and interactive motion
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Build Tool**: Vite with React plugin
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend Architecture
- **Framework**: Express 5 on Node.js, running on an HTTP server
- **Language**: TypeScript, executed via `tsx`
- **API Design**: RESTful JSON API with typed route definitions in `shared/routes.ts` using Zod for input/output validation
- **Endpoints**:
  - `GET /api/projects` — list all projects
  - `GET /api/projects/:id` — get single project
  - `POST /api/contact` — submit contact form (logs to console, no email integration yet)
- **Storage Layer**: `IStorage` interface with `DatabaseStorage` implementation using Drizzle ORM, allowing easy swapping of storage backends
- **Dev Server**: Vite dev server is middleware-mounted on Express in development; static files served in production

### Shared Code (`shared/`)
- **Schema** (`shared/schema.ts`): Drizzle ORM table definitions and Zod validation schemas shared between client and server
- **Routes** (`shared/routes.ts`): API route contracts (paths, methods, input/output schemas) used by both frontend hooks and backend handlers — acts as a lightweight API contract layer

### Database
- **Database**: PostgreSQL (required via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema Management**: `drizzle-kit push` for applying schema changes (no migration files workflow)
- **Tables**:
  - `projects` — id, title, shortDescription, fullDescription, techStack (jsonb string array), role, category, liveLink, githubLink, imageUrl
- **Connection**: `pg` Pool via `node-postgres`
- **Database seeding**: Called in `registerRoutes` on server startup (function defined in routes.ts)

### Build & Deploy
- **Dev**: `tsx server/index.ts` with Vite HMR middleware
- **Build**: Custom script (`script/build.ts`) — Vite builds client to `dist/public`, esbuild bundles server to `dist/index.cjs`
- **Production**: `node dist/index.cjs` serves static files and API

### Key Design Patterns
- Type-safe API contracts shared between client and server via Zod schemas
- Custom React Query hooks (`useProjects`, `useProject`, `useContact`) encapsulate all data fetching
- Component-driven UI with reusable Section, SectionHeader, and ProjectCard components
- Smooth scroll navigation for single-page sections (Home page has hero, about, skills anchored sections)
- The Home page acts as a single-page layout with sections (hero, about, skills, featured projects), while Projects and Contact are separate routes

## External Dependencies

### Required Services
- **PostgreSQL Database**: Must be provisioned and connected via `DATABASE_URL` environment variable. Used for storing project data.

### Key npm Packages
- **Frontend**: React 18, Wouter, TanStack React Query, Framer Motion, shadcn/ui (Radix UI primitives), React Hook Form, Zod, Tailwind CSS, Lucide React icons
- **Backend**: Express 5, Drizzle ORM, node-postgres (`pg`), connect-pg-simple (session store, available but not actively used), Zod
- **Build**: Vite, esbuild, tsx

### Fonts (External)
- Google Fonts: DM Sans, Outfit, Fira Code, Geist Mono, Architects Daughter (loaded via CDN in index.html and CSS)

### Replit-specific Plugins
- `@replit/vite-plugin-runtime-error-modal` — runtime error overlay
- `@replit/vite-plugin-cartographer` — dev-only mapping
- `@replit/vite-plugin-dev-banner` — dev-only banner