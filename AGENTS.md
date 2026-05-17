# AI Agent Context (AGENTS.md)

Welcome! If you are an AI coding assistant or agent, this document provides the critical context and rules you need to contribute effectively to the **AI Voice Screener** project.

## 🚀 Project Overview

**AI Voice Screener** (VoiceHire AI) is a real-time, streaming AI voice interview platform for recruitment. Based on the official design system, the application encompasses the following core areas:

1. **Recruiter & Admin Features**:
   - **Dashboard & Auth**: Recruiter Dashboard, Registration, and Login flows.
   - **Candidate Management**: Candidate List, Add New Candidate, Candidate Evaluation, and a Review Console.
   - **Interview Configuration**: New Interview Setup, Edit Screening Script, Manage AI Agents, and a Template Library.
2. **Candidate Portal (Desktop & Mobile)**:
   - **Onboarding**: Interview Onboarding and platform landing pages.
   - **Interview Interfaces**: Various real-time Applicant Interview views (Minimal, Dynamic, Centered Avatar) utilizing high-quality AI avatars, Google Generative AI, and Text-to-Speech APIs.

## 🛠️ Tech Stack

- **Core Framework**: TanStack Start (Full-stack React with Nitro)
- **Routing**: TanStack Router (File-based)
- **Data Fetching/State**: TanStack Query
- **Database**: PostgreSQL via Prisma ORM
- **Authentication**: Clerk
- **Styling**: Tailwind CSS v4 & Shadcn UI
- **Code Quality**: Biome (Linting & Formatting)

## 📋 Directives & Rules for AI Agents

1. **Follow the TanStack Rules**: 
   - Always read and follow `.cursor/rules/tanstack.mdc`. 
   - **Crucial**: Use `createServerFn` for server logic and `server.handlers` inside `createFileRoute` for API routes. 
   - Never use Next.js patterns (like `app/api/route.ts` or `next/navigation`).
   - Utilize the newly installed `google-labs-code/stitch-skills` specifically tailored for TanStack Start (e.g., `stitch-loop`, `taste-design`, `design-md`) to generate robust layouts, synthesize designs, and integrate shadcn/ui components consistently.
2. **Component Architecture**: 
   - Favor small, reusable components. 
   - UI components should be generated using Shadcn (`npx shadcn@latest add <component-name>`).
   - Always use Shadcn components and do not use form elements like input,button.
3. **Styling Approach**: 
  
   - The user values **premium, dynamic designs** with high aesthetic quality. Do not write basic/ugly UI. 
   - Use beautiful color palettes, smooth transitions, and glassmorphism where appropriate.
4. **Code Quality**: 
   - Strictly type all variables and returns using TypeScript.
   - Do not use Prettier or ESLint. This project uses Biome (`npm run check`, `npm run format`).

## 💻 Common Commands

- **Development Server**: `npm run dev` (Starts Vite server on port 3000)
- **Database Migration**: `npm run db:push` or `npm run db:migrate`
- **Database Studio**: `npm run db:studio`
- **Format Code**: `npm run format`

> **Note to Agent**: Before implementing complex architectural changes or migrating logic from previous versions, always state your assumptions and verify the file structure.
