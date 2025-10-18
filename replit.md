# Elite Bone Setting Hospital Website

## Overview

This is a full-stack web application for a bone setting hospital providing orthopedic care services. The application features a modern, trust-focused design with a responsive interface that allows patients to learn about services, read testimonials, and submit contact inquiries. Built with React on the frontend and Express on the backend, it provides a complete solution for a healthcare facility's web presence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for client-side routing (lightweight React Router alternative)

**UI Component System**
- Shadcn/ui component library with Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with a custom design system
- Design follows the "New York" style variant with custom color palette focused on healthcare trust signals (primary red #cc0000, accent gold #fdad14)

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and API synchronization
- React Hook Form with Zod resolvers for type-safe form validation
- Custom hooks for mobile responsiveness and toast notifications

**Key Design Decisions**
- Component-based architecture with reusable UI elements (Navigation, Footer, Hero, etc.)
- Separation of pages (Home, Services, Contact) from shared components
- Path aliases (@/, @shared/, @assets/) for clean imports
- Test IDs throughout components for testing infrastructure

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server with TypeScript
- Custom middleware for request logging and error handling
- Vite integration in development mode for seamless HMR

**API Design**
- RESTful API endpoints under `/api` prefix
- POST `/api/contact` - Submit contact form with validation
- GET `/api/contact` - Retrieve all contact submissions
- Zod schema validation on API boundaries with user-friendly error messages

**Data Layer**
- In-memory storage implementation (MemStorage class) for development/demo
- Drizzle ORM configured for PostgreSQL as the production database solution
- Type-safe schema definitions shared between client and server via `@shared/schema`
- UUID-based primary keys for all entities

**Storage Strategy Rationale**
The application uses an interface-based storage pattern (IStorage) allowing hot-swapping between in-memory and database implementations. This enables:
- Fast development without database dependencies
- Easy testing with isolated data
- Production readiness with simple storage provider swap to Drizzle

### Data Models

**Users Table**
- Basic user authentication structure (currently unused in frontend)
- Fields: id (UUID), username (unique), password

**Contact Submissions Table**
- Captures patient inquiries through contact form
- Fields: id (UUID), name, email, phone, message, createdAt (timestamp)
- Enforced validation: valid email format, minimum phone length (10 chars), minimum message length (10 chars)

### Configuration & Tooling

**TypeScript Configuration**
- Strict mode enabled for maximum type safety
- ESNext module system with bundler resolution
- Path mapping for clean imports across client/server/shared code

**Build Configuration**
- Client builds to `dist/public` for static serving
- Server bundles with esbuild to `dist/index.js`
- Separate dev and production npm scripts

**Development Tools**
- Replit-specific plugins for runtime error overlay and dev banner
- PostCSS with Tailwind and Autoprefixer for CSS processing
- Drizzle Kit for database migrations management

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless** - PostgreSQL driver for Neon serverless database
- **drizzle-orm** - TypeScript ORM for type-safe database queries
- **drizzle-zod** - Integration layer between Drizzle schemas and Zod validation
- **express** - Web application framework for Node.js backend

### Frontend Libraries
- **@tanstack/react-query** - Server state management and data synchronization
- **wouter** - Lightweight routing solution for React
- **react-hook-form** - Performant form handling with validation
- **@hookform/resolvers** - Validation resolvers for React Hook Form (Zod integration)

### UI Component Libraries (Radix UI Primitives)
- Multiple @radix-ui packages for accessible, unstyled UI components
- Includes: accordion, dialog, dropdown-menu, popover, select, toast, and 15+ other primitives

### Styling Dependencies
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Type-safe variant-driven component styling
- **clsx** & **tailwind-merge** - Conditional className utilities
- **cmdk** - Command menu component (search/command palette)
- **embla-carousel-react** - Carousel/slider functionality

### Validation & Utilities
- **zod** - TypeScript-first schema validation
- **zod-validation-error** - Human-friendly Zod error messages
- **date-fns** - Modern date utility library
- **nanoid** - Unique ID generation

### Database & Session Management
- **connect-pg-simple** - PostgreSQL session store for Express (prepared for authentication)
- **drizzle-kit** - CLI tool for database migrations and schema management

### Build & Development Tools
- **vite** - Next-generation frontend build tool
- **@vitejs/plugin-react** - React plugin for Vite
- **tsx** - TypeScript execution engine for Node.js
- **esbuild** - Fast JavaScript bundler for server-side code
- Replit-specific plugins (@replit/vite-plugin-*) for enhanced development experience