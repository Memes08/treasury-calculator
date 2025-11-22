# Treasury Calculator - Project Guide

## Overview

Treasury Calculator is a premium full-stack financial management platform designed for managing bank accounts, calculating interest, and generating financial reports. The application provides role-based access for regular users and administrators, featuring real-time interest calculations, comprehensive reporting, and an elegant glassmorphism UI inspired by premium fintech applications like Stripe, Revolut, and Apple.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Client-side routing using Wouter for lightweight navigation

**State Management**
- React Query (TanStack Query) for server state management, caching, and data fetching
- React Context API for authentication state and theme preferences
- Local storage for persisting authentication tokens and theme settings

**UI Design System**
- TailwindCSS utility-first framework with custom design tokens
- shadcn/ui component library (Radix UI primitives) for accessible, customizable components
- Glassmorphism design pattern with backdrop blur effects, frosted glass panels, and gradient overlays
- Framer Motion for page transitions and micro-interactions
- Recharts for interactive data visualization

**Authentication Flow**
- JWT token-based authentication stored in localStorage
- Axios interceptors for automatic token injection in API requests
- Protected route components that redirect unauthenticated users to login
- Role-based access control distinguishing between regular users and administrators

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for type-safe API development
- Custom development and production server configurations
- Middleware for JSON parsing, URL encoding, and request logging

**Database & ORM**
- PostgreSQL as the primary database (configured via Neon serverless)
- Drizzle ORM for type-safe database queries and schema management
- Schema definitions in `shared/schema.ts` for cross-platform type sharing

**API Structure**
- RESTful API endpoints organized by resource (auth, accounts, transactions, interest, reports, admin)
- JWT-based authentication middleware protecting sensitive endpoints
- Role-based authorization middleware for admin-only operations
- Centralized error handling and response formatting

**Business Logic**
- Daily interest calculation engine that accrues interest based on account balances and interest rates
- Month-end processing for crediting interest with automatic tax deduction
- Transaction tracking with complete audit trails
- Support for multiple account types (Savings, Current, Fixed Deposit) with configurable interest rates

### Data Model

**Core Entities**
- Users: Authentication credentials, profile information, and role assignments
- Accounts: User-owned accounts with balance tracking, account type, and status
- Transactions: Complete ledger of all financial activities with timestamps and descriptions
- Interest Rates: Configurable rates per account type with effective date ranges
- Daily Interest Logs: Record of daily interest accruals for auditing
- Monthly Interest Summaries: Aggregated monthly interest calculations with tax deductions

**Relationships**
- One-to-one relationship between users and accounts
- One-to-many relationship between accounts and transactions
- Interest rates linked to account types with temporal validity

### Security Design

**Authentication**
- BCrypt password hashing with salt rounds for secure credential storage
- JWT tokens with configurable secret key and expiration
- Token refresh mechanism via interceptors

**Authorization**
- Role-based access control with "user" and "admin" roles
- Protected API endpoints requiring valid authentication tokens
- Admin-only routes for account management, interest rate configuration, and system operations

**Data Protection**
- Environment variable configuration for sensitive credentials
- HTTPS enforcement in production environments
- Input validation using Zod schemas for type safety and data integrity

## External Dependencies

### Database
- PostgreSQL database (hosted via Neon serverless platform)
- Connection managed through `@neondatabase/serverless` package
- Database migrations handled by Drizzle Kit

### Third-Party Libraries

**Frontend**
- `@tanstack/react-query`: Data fetching, caching, and synchronization
- `axios`: HTTP client with interceptor support
- `framer-motion`: Animation library for transitions and gestures
- `recharts`: Charting library for financial data visualization
- `react-hook-form`: Form state management with validation
- `zod`: Runtime type validation and schema definition
- `date-fns`: Date manipulation and formatting utilities

**Backend**
- `jsonwebtoken`: JWT creation and verification
- `bcryptjs`: Password hashing and comparison
- `drizzle-orm`: Type-safe database ORM
- `express`: Web application framework

**UI Components**
- `@radix-ui/*`: Primitive component library for accessibility
- `lucide-react`: Icon library
- `tailwindcss`: Utility-first CSS framework
- `class-variance-authority`: Type-safe variant styling
- `clsx` & `tailwind-merge`: Conditional class name utilities

### Development Tools
- TypeScript for static type checking across frontend and backend
- ESBuild for production builds
- Vite plugins for development experience enhancements (Replit-specific plugins for cartographer and dev banner)

### Email System
- HTML email templates for account creation and notifications (currently preview-only in the application)
- Responsive email design following fintech design principles