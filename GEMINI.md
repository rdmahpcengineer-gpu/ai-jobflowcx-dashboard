# GEMINI.md - AgenticFlow Project Configuration

## Project Overview

**Project Name:** AgenticFlow (Job Search Automation Dashboard)
**Description:** An autonomous career scaling platform that deploys AI agents to search, apply, and network for users 24/7.
**Architecture:** React/Vite Frontend + n8n Backend Automation + PostgreSQL/Supabase Database.
**Tech Stack:** 
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Framer Motion/GSAP.
- **Backend Automation:** n8n (Self-hosted or Cloud).
- **Database:** PostgreSQL (Supabase).
- **AI/LLM:** Google Gemini 2.5 (Reasoning & Content Generation).
- **Storage:** S3/Cloudinary (Resume/Asset Storage).

---

## Global Rules

### Code Standards
- **Strict TypeScript:** No `any` types; define interfaces for all data structures (especially backend responses).
- **Functional Components:** Use React Hooks and functional components.
- **Tailwind CSS:** Use utility classes for styling; extend `tailwind.config.js` for custom themes.
- **Accessible UI:** Ensure WCAG 2.1 compliance (aria-labels, contrast).
- **Responsive Design:** Mobile-first approach.

### Feature Flags / Configuration
- **Mock Mode:** Frontend should support a "mock mode" to demonstrate functionality without live n8n backend connection.
- **Environment Variables:**
  - `VITE_API_BASE_URL`: Base URL for n8n webhooks/API.
  - `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`: Database connection (if direct).
  - `VITE_ENABLE_MOCK_DATA`: "true" or "false".

---

## Core Workflows & Architecture

The system is driven by 5 key automated workflows (managed in n8n):
1.  **Job Search & Application Agent**
2.  **Recruiter Inquiry & Sentiment Engine**
3.  **Authority Engine (Social Content)**
4.  **Forecasting & Pipeline Analytics**
5.  **DM Outreach Strategy**

*(See `workflow.md` for detailed logic)*

---

## File Structure (Recommended)

```
/ai-jobflowcx-dashboard/
├── /src/
│   ├── /components/       # Reusable UI components
│   ├── /pages/            # Route pages
│   ├── /services/         # API services (n8n connector, Supabase client)
│   ├── /hooks/            # Custom React hooks
│   ├── /types/            # TypeScript definitions
│   ├── /utils/            # Helper functions
│   └── /assets/           # Static assets
├── /docs/                 # Documentation (this file, agents.md, workflows.md)
├── /n8n/                  # n8n Workflow JSON exports (future)
└── ...config files
```
