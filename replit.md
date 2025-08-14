# PickFoodPlace

## Overview

PickFoodPlace is a full-stack web application that connects users with dining spaces for time-based bookings. The platform allows users to book spots at restaurants, food courts, or rentable eating spaces by the hour rather than ordering food. Users can search for available spaces, make reservations, and pay for their time slots, while space hosts can list their venues and manage bookings.

The application is built as a modern web platform with real-time availability checking, integrated payments via Stripe, and a comprehensive booking management system. It serves three main user types: customers seeking dining spaces, hosts providing spaces, and administrators managing the platform.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using React with TypeScript, utilizing Vite as the build tool and development server. The application follows a component-based architecture with:

- **UI Framework**: Custom design system built on Radix UI primitives with Tailwind CSS for styling
- **Routing**: Wouter for client-side routing with role-based navigation
- **State Management**: TanStack React Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Authentication**: Session-based authentication integrated with Replit's OIDC system

The frontend structure separates concerns into pages, components, hooks, and utilities, with a shared schema for type safety across the application.

### Backend Architecture
The backend is an Express.js server with TypeScript that provides a RESTful API for the application:

- **Framework**: Express.js with middleware for request processing, authentication, and error handling
- **Database Layer**: Drizzle ORM for type-safe database operations
- **Authentication**: Passport.js with OpenID Connect (OIDC) strategy for Replit authentication
- **Session Management**: Express sessions with PostgreSQL storage
- **API Design**: RESTful endpoints organized by resource (spaces, bookings, reviews, auth)

### Data Storage Solutions
The application uses PostgreSQL as the primary database with:

- **ORM**: Drizzle ORM for type-safe database queries and migrations
- **Connection**: Neon serverless PostgreSQL with connection pooling
- **Schema**: Comprehensive relational schema with users, spaces, bookings, reviews, and availability tables
- **Sessions**: Database-backed session storage for authentication persistence

Key database entities include user profiles with Stripe integration, space listings with amenities and availability, booking records with payment tracking, and review/rating systems.

### Authentication and Authorization
Authentication is built around Replit's OIDC system with session-based persistence:

- **Provider**: Replit OIDC for user authentication
- **Session Management**: Server-side sessions stored in PostgreSQL
- **Authorization**: Role-based access control distinguishing between customers, hosts, and admins
- **Security**: HTTP-only cookies with secure session handling

### External Dependencies

- **Stripe**: Payment processing for booking transactions with customer and subscription management
- **Neon Database**: Serverless PostgreSQL hosting with automatic scaling
- **Replit Authentication**: OIDC-based user authentication and identity management
- **Radix UI**: Accessible component primitives for the design system
- **TanStack Query**: Server state synchronization and caching
- **Wouter**: Lightweight client-side routing
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Drizzle ORM**: Type-safe database operations and schema management

The application integrates payment processing through Stripe for handling booking transactions, uses Neon for managed PostgreSQL hosting, and leverages Replit's authentication system for user management. The frontend utilizes a modern React ecosystem with Radix UI for accessibility and Tailwind for responsive design.