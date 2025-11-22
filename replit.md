# Treasury Calculator - Project Guide

## Overview

Treasury Calculator is a premium full-stack financial management platform designed for managing bank accounts, calculating interest, and generating comprehensive financial reports. The application provides role-based access control with distinct features for regular users and administrators, featuring a modern glassmorphism UI design with smooth animations and real-time data visualization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18 with TypeScript**: Provides type-safe component development with modern React features
- **Vite**: Fast build tool and development server with hot module replacement for rapid development
- **Wouter**: Lightweight client-side routing library as an alternative to React Router

**Rationale**: Vite offers significantly faster build times compared to traditional bundlers, while Wouter reduces bundle size. TypeScript catches errors at compile time, reducing runtime bugs in financial calculations.

**State Management Strategy**
- **TanStack Query (React Query)**: Manages all server state, caching, and data fetching with automatic background refetching
- **React Context API**: Handles authentication state and theme preferences globally
- **Local Storage**: Persists authentication tokens and theme settings across sessions

**Rationale**: React Query eliminates the need for Redux by handling server state efficiently with built-in caching and optimistic updates. Context API is sufficient for the limited client-only state (auth and theme).

**UI Design System**
- **TailwindCSS**: Utility-first CSS framework with custom design tokens defined in `tailwind.config.ts`
- **shadcn/ui**: Component library built on Radix UI primitives for accessibility and customization
- **Glassmorphism Design Pattern**: Backdrop blur effects, frosted glass panels, and gradient overlays for premium visual aesthetic
- **Framer Motion**: Declarative animations for page transitions and micro-interactions
- **Recharts**: React wrapper for D3-based charts for financial data visualization

**Rationale**: Glassmorphism creates a modern fintech appearance similar to Stripe and Revolut. Radix UI provides accessible primitives that meet WCAG standards. Recharts integrates seamlessly with React's component model.

**Authentication Flow**
- JWT tokens stored in localStorage for persistence
- Axios interceptors automatically inject tokens into API requests
- Automatic redirect to login on 401 responses via interceptor
- Protected route components verify authentication before rendering
- Role-based access control distinguishes between 'user' and 'admin' roles

**Rationale**: JWT tokens are stateless and scalable. Axios interceptors centralize authentication logic, avoiding repetition in every API call.

### Backend Architecture

**Server Framework**
- **Express.js with TypeScript**: Type-safe REST API with middleware pipeline
- **Dual Server Configuration**: Separate development (`index-dev.ts`) and production (`index-prod.ts`) entry points
- **Vite Middleware Integration**: Development server proxies through Vite for HMR support

**Rationale**: Separating dev and prod servers allows Vite integration in development without affecting production builds. TypeScript ensures API contracts match frontend expectations.

**Database & ORM**
- **PostgreSQL**: Primary relational database for transactional financial data
- **Neon Serverless**: Serverless PostgreSQL provider with WebSocket support for edge deployments
- **Drizzle ORM**: Lightweight TypeScript ORM with type-safe query builder
- **Shared Schema**: Database schema defined in `shared/schema.ts` ensures type consistency between frontend and backend

**Rationale**: PostgreSQL provides ACID compliance critical for financial transactions. Drizzle generates TypeScript types from schema, eliminating type mismatches. Shared schema prevents duplicate type definitions.

**API Structure**
- RESTful endpoints organized by resource (`/api/auth`, `/api/accounts`, `/api/transactions`, `/api/interest`, `/api/reports`)
- Middleware-based authentication using JWT verification
- Admin-only routes protected by `requireAdmin` middleware
- Centralized error handling with structured JSON responses

**Rationale**: REST provides a predictable API contract. Middleware composition allows reusable authentication logic. Structured errors enable consistent frontend error handling.

**Financial Calculation Engine**
- Daily interest calculation based on account balance and interest rate
- Month-end processing that credits accumulated interest with tax deduction
- Transaction-based balance updates with audit trail
- Interest rate configuration per account type (savings, current, fixed deposit)

**Rationale**: Separating daily accrual from monthly crediting provides accurate daily interest tracking while matching real-world banking practices. Transaction logs ensure complete financial audit trails.

**Data Storage Pattern**
- `IStorage` interface in `storage.ts` defines all data access methods
- `DbStorage` class implements the interface using Drizzle ORM
- Seeding logic initializes default admin user and interest rates
- Lazy seeding prevents duplicate data on application restarts

**Rationale**: The storage interface abstraction allows swapping database implementations without changing business logic. Seeding ensures the application works out-of-the-box.

### Security Architecture

**Password Security**
- BCrypt hashing with salt rounds for password storage
- Passwords never stored in plain text or logged
- Registration endpoint validates password strength via Zod schema

**Authentication & Authorization**
- JWT tokens signed with secret key (configurable via `SESSION_SECRET` environment variable)
- Token payload includes user ID, username, and role
- Middleware validates token signature and expiry on protected routes
- Role-based middleware restricts admin endpoints to users with `role: 'admin'`

**Input Validation**
- Zod schemas validate all request bodies before processing
- Schema definitions shared between frontend and backend via `shared/schema.ts`
- Type coercion and sanitization handled automatically by Zod

**Rationale**: BCrypt is industry-standard for password hashing with configurable computational cost. JWT enables stateless authentication suitable for serverless deployments. Shared Zod schemas ensure validation logic stays synchronized.

## External Dependencies

### Database
- **Neon Serverless PostgreSQL**: Cloud-hosted PostgreSQL database with WebSocket support
- **Connection**: Configured via `DATABASE_URL` environment variable in `.env`
- **Schema Management**: Drizzle Kit handles migrations in `migrations/` directory

### Third-Party Services
- **Google Fonts API**: Loads custom fonts (Inter, DM Sans, Geist Mono, Architects Daughter) for typography
- **No email service currently integrated**: Email templates exist in UI but are not sent programmatically

### Build & Development Tools
- **esbuild**: Bundles server-side code for production deployment
- **Drizzle Kit**: CLI tool for database schema migrations and inspection
- **tsx**: TypeScript execution engine for development server

### UI Libraries
- **Radix UI**: Headless component primitives (@radix-ui/react-*)
- **Recharts**: Chart.js and React-Chartjs-2 for data visualization
- **Framer Motion**: Animation library for transitions
- **Lucide React**: Icon library for consistent iconography
- **html2canvas & jsPDF**: Client-side PDF generation for account statements

### Deployment Considerations
- Application designed to be platform-independent (Vercel, Netlify, Railway, Heroku, DigitalOcean, AWS)
- Vite plugins conditionally load only on Replit platform (see `vite.config.ts`)
- Production build outputs static client files to `dist/public` and server bundle to `dist/index.js`
- Requires Node.js runtime with `DATABASE_URL` environment variable configured

**Rationale**: Platform-agnostic design ensures portability. Conditional plugin loading prevents Replit-specific code from affecting other deployments.