# AI Agent Context (AGENTS.md)

Welcome! If you are an AI coding assistant or agent, this document provides the critical context, codebase architecture, and rules you need to contribute effectively to the **AI Voice Screener** (VoiceHire AI) project.

---

## 🚀 Project Overview

**AI Voice Screener** (VoiceHire AI) is a real-time, streaming AI voice interview platform for recruitment. The application has two main workflows:

1. **Recruiter & Admin Panel**:
   - **Dashboard & Auth**: Rich recruiter analytics, KPI tracking, and secure Clerk-powered registration/login.
   - **Candidate Management**: Comprehensive list of candidates, search/filter controls, and a detailed review/evaluation panel.
   - **Interview Configuration**: New interview setups, customizable screening scripts, and interactive voice agent settings.
2. **Candidate Portal (Desktop & Mobile)**:
   - **Onboarding**: Multi-step audio hardware check, camera/microphone permissions, and greeting screens.
   - **Interview Interfaces**: Immersive, real-time voice screening powered by high-quality AI avatars, Google Generative AI, and live Text-to-Speech (TTS) integration.

---

## 📁 Folder & File Structure

This project uses a highly modular structure in the [src/](file:///d:/Projects/Modern%20Web/tanstack-start/ai-voice-screener/src) directory to organize components, state, third-party integrations, and page routing.

```
ai-voice-screener/
├── .cursor/
│   └── rules/
│       └── tanstack.mdc          # Crucial rules for TanStack Start & Router
├── prisma/
│   ├── schema.prisma             # PostgreSQL schema with Prisma ORM
│   └── seed.ts                   # Seed data configuration
├── src/
│   ├── commons/
│   │   └── types/                # Domain-specific global TypeScript definitions
│   │       ├── dashboard/
│   │       └── interview/
│   ├── components/
│   │   ├── layouts/              # Core layout shells (e.g., app-sidebar.tsx)
│   │   ├── shared/               # Custom reusable components
│   │   │   └── forms/            # Safe input wrappers around shadcn/ui
│   │   └── ui/                   # Pure UI primitives from Shadcn UI
│   ├── data/                     # Local static files & mock configurations
│   ├── features/                 # Domain functionality, schemas, and models
│   │   ├── auth/                 # Form schemas (e.g., auth.schema.ts)
│   │   └── candidates/           # Candidate management sub-domain
│   │       ├── queries/          # API queries (e.g., getCandidatesQuery.ts)
│   │       ├── data.candidates.ts # Static mock candidates dataset
│   │       ├── type.candidate.ts # Domain type definitions for candidates
│   │       └── ui.components.tsx # Reusable UI components specific to candidates
│   ├── hooks/                    # Global custom React hooks
│   ├── integrations/             # Configurations for external platform clients
│   │   ├── clerk/                # Authentication provider and components
│   │   └── tanstack-query/       # React Query DevTools & client setup
│   ├── lib/                      # Core utility functions (e.g., utils.ts)
│   ├── routes/                   # File-based routing (TanStack Router)
│   │   ├── admin/                # Authenticated Recruiter routes
│   │   │   ├── (dashboard)/      # Recruiter overview panel (index.tsx)
│   │   │   ├── candidates/       # Candidate listing (index.tsx)
│   │   │   ├── analytics.tsx     # Recruit analytics and performance metrics
│   │   │   ├── route.tsx         # Sidebar layout container for admin routes
│   │   │   ├── settings.tsx      # Recruiter dashboard settings
│   │   │   └── templates.tsx     # Script settings & templates
│   │   ├── auth/                 # Sign-in and sign-up pathways
│   │   │   ├── route.tsx         # Container layout wrapper for auth routes
│   │   │   ├── sign-in.tsx       # Custom Login screen using Clerk hooks
│   │   │   └── sign-up.tsx       # Custom Registration screen using Clerk hooks
│   │   ├── __root.tsx            # Top-level application layout root
│   │   └── index.tsx             # Public landing page / entry portal
│   ├── db.ts                     # Prisma Database Client instance
│   ├── routeTree.gen.ts          # Automatically generated routing tree
│   ├── router.tsx                # TanStack Router instantiation
│   ├── start.ts                  # Vinxi custom dev server startup entry
│   └── styles.css                # Global Tailwind CSS file & Resonance tokens
├── AGENTS.md                     # This file
├── designSystem.md               # Visual brand design specs (Resonance system)
└── package.json                  # Dependencies & execution scripts
```

---

## 🛠️ Tech Stack

- **Core Framework**: **TanStack Start** (Full-stack React running on top of **Vinxi** & **Nitro**)
- **Routing**: **TanStack Router** (Strictly file-based, type-safe navigation)
- **State Management & Fetching**: **TanStack Query** (React Query)
- **Database Layer**: **PostgreSQL** via **Prisma ORM**
- **Authentication**: **Clerk Auth** (Custom visual flows mapped to our theme)
- **Styling & Assets**: **Tailwind CSS v4** & **Shadcn UI**
- **Code Quality**: **Biome** (Strict fast linting & formatting; no Prettier/ESLint)

---

## 📋 Directives & Rules for AI Agents

1. **Follow the TanStack Rules**:
   - Always read and follow [.cursor/rules/tanstack.mdc](file:///d:/Projects/Modern%20Web/tanstack-start/ai-voice-screener/.cursor/rules/tanstack.mdc) before modifying routes or actions.
   - **Important**: Do not use Next.js patterns (like `app/api/route.ts` or `next/navigation`). Use `createServerFn` for server logic and `server.handlers` inside `createFileRoute` for custom API routes.
   - Utilize specialized stitch tools (such as `stitch-loop`, `taste-design`, `design-md`) to generate layouts, configure shadcn/ui primitives, and apply the exact styling system consistently.

2. **Component Architecture**:
   - Favor small, functional, and highly reusable React components.
   - Build custom form components as wrappers in [src/components/shared/forms/](file:///d:/Projects/Modern%20Web/tanstack-start/ai-voice-screener/src/components/shared/forms) (e.g. [InputField.tsx](file:///d:/Projects/Modern%20Web/tanstack-start/ai-voice-screener/src/components/shared/forms/InputField.tsx), [SelectField.tsx](file:///d:/Projects/Modern%20Web/tanstack-start/ai-voice-screener/src/components/shared/forms/SelectField.tsx)) instead of manually creating standard elements.
   - Install new primitive assets using shadcn-cli: `npx shadcn@latest add <component-name>`.

3. **Styling & Resonance Theme**:
   - Strictly follow the **Resonance** Design System documented in [designSystem.md](file:///d:/Projects/Modern%20Web/tanstack-start/ai-voice-screener/designSystem.md).
   - Use high-fidelity aesthetics: Trust-building deep blues (`#0b1c30` / `#131b2e`), Calm Teals (`#006a61`), standard rounded elements (`0.5rem` / `8px` corner radius), Inter typography, and micro-interactions.
   - Ensure premium glassmorphism and ambient shadow layers are utilized where visual separation is required.

4. **Code Quality & Typing**:
   - Strictly declare types for all parameters, interfaces, and function return values. Avoid the `any` type at all costs.
   - Do **NOT** use Prettier or ESLint. This project relies entirely on **Biome** for formatting and linting.
   - Ensure your code passes all lint and format checks before completing any task.

---

## 💻 Common Commands

Use the following commands inside the workspace:

- **Start Dev Server**: `npm run dev` (Starts Vite/Vinxi server on port 3000)
- **Build Production Bundle**: `npm run build`
- **Database Schema Sync**: `npm run db:push` (Pushes local schema directly to PostgreSQL)
- **Run Database Migrations**: `npm run db:migrate` (Creates/runs a new schema migration)
- **Database Studio**: `npm run db:studio` (Launches web explorer on port 5555)
- **Database Seeding**: `npm run db:seed` (Seeds the DB with mock/default entries)
- **Lint Codebase**: `npm run lint` (Checks rules using Biome)
- **Format Codebase**: `npm run format` (Formative rewrite using Biome)
- **Full Type Check & Quality Verification**: `npm run check` (Combined check for formatting, linting, and diagnostics)

---

> **Note to Agent**: Before implementing complex architectural changes or migrating logic from previous versions, always state your assumptions, list your findings, and verify the file structure.
