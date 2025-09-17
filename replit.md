# Overview

This is a business consulting website for Wendy Nieto, built as a full-stack web application. The site showcases consulting services in ecommerce, LinkedIn strategies, creativity workshops, and technology conferences. It features a modern, professional design with sections for services, case studies, testimonials, process overview, and contact functionality. The application is designed to attract potential clients and provide an easy way to request consultations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple single-page application structure
- **UI Framework**: Tailwind CSS with shadcn/ui component library for consistent design
- **Styling**: Custom CSS variables for theme management with light/dark mode support
- **State Management**: React Query (@tanstack/react-query) for server state and data fetching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Component Architecture**: Modular component structure with reusable UI components and business logic separation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API structure with centralized route registration
- **Request Processing**: Express middleware for JSON parsing, logging, and error handling
- **Development Setup**: Hot reload with Vite integration for seamless development experience

## Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured via Neon Database serverless connection
- **Schema Management**: Drizzle migrations with shared schema definitions between client and server
- **Development Storage**: In-memory storage implementation for development and testing
- **Session Management**: PostgreSQL session store using connect-pg-simple

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL backing store
- **User Schema**: Basic user authentication schema with username/password
- **API Security**: Session-based authentication with credential inclusion in requests

## External Dependencies
- **Database**: Neon Database (PostgreSQL serverless)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Inter) for typography
- **Asset Management**: Vite-based asset handling with path resolution
- **Development Tools**: Replit integration for development environment

The architecture follows a monorepo structure with shared TypeScript definitions, enabling type safety across the full stack while maintaining clear separation between client and server concerns.