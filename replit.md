# AI & Software Services Website

## Overview

This is a modern, professional website for an AI and software services startup called "TechVision". The application is built as a full-stack solution featuring a React-based frontend with a shadcn/ui design system and an Express.js backend. The site showcases the company's services (AI Solutions, Custom Software Development, Cloud Integration, and Consulting), provides company information, and includes a contact form for lead generation.

The application follows a clean, tech-industry-inspired design aesthetic similar to companies like Linear, Vercel, and Stripe, emphasizing clarity and professionalism.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast iteration
- Wouter for lightweight client-side routing (Pages: Home, Services, About, Contact)

**UI Component System:**
- shadcn/ui component library (New York style variant) built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Component architecture follows atomic design principles with reusable UI components
- CSS custom properties for theming (supports light mode with variables defined in index.css)

**State Management:**
- TanStack Query (React Query) for server state management and data fetching
- No global client state - uses React's built-in state management for local component state

**Styling Approach:**
- Tailwind configuration extends base theme with custom colors, border radii, and spacing
- Design system emphasizes neutral color palette with primary blue accent (#3b82f6 / HSL 217 91% 60%)
- Responsive design with mobile-first breakpoints
- Typography uses DM Sans and other Google Fonts per design guidelines

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript
- Separate entry points for development (index-dev.ts with Vite integration) and production (index-prod.ts with static file serving)
- Middleware for JSON parsing, URL encoding, and request logging

**API Design:**
- RESTful API structure under `/api` prefix
- Currently implements two endpoints:
  - `POST /api/contact` - Submit contact form data
  - `GET /api/contact` - Retrieve contact submissions
- Request validation using Zod schemas from shared schema definitions
- Consistent error handling with appropriate HTTP status codes

**Data Storage:**
- Drizzle ORM configured for PostgreSQL database operations
- In-memory storage implementation (`MemStorage`) for development/testing
- Database schema defined using Drizzle's schema builder in TypeScript
- Prepared for Neon serverless PostgreSQL integration (@neondatabase/serverless package included)

### Database Schema

**Tables:**
1. **users** - User authentication table
   - id (varchar, primary key, auto-generated UUID)
   - username (text, unique, not null)
   - password (text, not null)

2. **contact_submissions** - Contact form submissions
   - id (varchar, primary key, auto-generated UUID)
   - name (text, not null)
   - email (text, not null)
   - service (text, not null)
   - message (text, not null)
   - submittedAt (timestamp, auto-generated)

**Schema Validation:**
- Zod schemas auto-generated from Drizzle table definitions using drizzle-zod
- Type-safe insert and select operations with TypeScript inference

### External Dependencies

**UI Libraries:**
- @radix-ui/* - Headless UI component primitives (accordion, dialog, dropdown, etc.)
- embla-carousel-react - Carousel functionality
- lucide-react - Icon library
- class-variance-authority - Type-safe CSS variant management
- tailwindcss - Utility-first CSS framework

**Form Handling:**
- react-hook-form - Form state management
- @hookform/resolvers - Form validation integration with Zod

**Database & ORM:**
- drizzle-orm - TypeScript ORM
- @neondatabase/serverless - Neon PostgreSQL driver
- drizzle-kit - Database migrations and schema management

**Build Tools:**
- vite - Frontend build tool and dev server
- esbuild - Backend bundling for production
- tsx - TypeScript execution for development
- @vitejs/plugin-react - React support in Vite

**Development Tools:**
- @replit/vite-plugin-runtime-error-modal - Error overlay for Replit
- @replit/vite-plugin-cartographer - Replit-specific tooling
- @replit/vite-plugin-dev-banner - Development banner

**Utilities:**
- date-fns - Date manipulation
- nanoid - Unique ID generation
- zod - Runtime type validation
- clsx & tailwind-merge - Conditional class name utilities

**Notable Configuration:**
- TypeScript configured with strict mode and ESNext module resolution
- Path aliases configured for clean imports (@/, @shared/, @assets/)
- PostCSS with Tailwind and Autoprefixer for CSS processing