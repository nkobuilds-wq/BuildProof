# BuildProof MVP - Deployment Guide

## Project Overview

BuildProof is a production-ready MVP web application for construction and professional service project control. This is a complete Next.js + TypeScript + Tailwind CSS application with all core modules implemented.

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd buildproof
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
buildproof/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (app)/             # Protected app routes
│   │   │   ├── dashboard/
│   │   │   ├── projects/
│   │   │   │   └── [id]/
│   │   │   │       ├── dashboard/
│   │   │   │       ├── decisions/
│   │   │   │       ├── variations/
│   │   │   │       ├── payments/
│   │   │   │       ├── site-reports/
│   │   │   │       ├── evidence/
│   │   │   │       ├── people/
│   │   │   │       ├── stages/
│   │   │   │       └── reports/
│   │   │   └── settings/
│   │   ├── client-portal/     # Client-facing portal
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   ├── layout/            # Layout components (Sidebar, Header)
│   │   └── AppShell.tsx       # App shell wrapper
│   ├── data/
│   │   └── demo.ts            # Demo data
│   ├── lib/
│   │   └── utils.ts           # Utility functions
│   └── types/
│       └── index.ts           # TypeScript types
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Implemented Modules

### Core Pages (22 total)
- [x] Landing page
- [x] Sign in / Sign up
- [x] Dashboard (main overview)
- [x] Project list
- [x] Project dashboard
- [x] Stages timeline
- [x] Decision log
- [x] Decision detail
- [x] New decision request
- [x] Variation log
- [x] Variation detail
- [x] New variation order
- [x] Payment milestones
- [x] Site reports list
- [x] New site report (mobile-optimized)
- [x] Site report detail/print
- [x] Evidence library
- [x] People & roles
- [x] Settings
- [x] Report center
- [x] Client portal

### Design System
- [x] Brand colors (Deep Navy, Proof Gold, Success/Risk states)
- [x] Status badges
- [x] Priority badges
- [x] Cards, buttons, inputs, tables
- [x] Responsive layout
- [x] Print-optimized reports

### Demo Data
- [x] Demo workspace and user
- [x] Demo project (East Legon Residence)
- [x] 13 construction stages
- [x] 2 decisions (1 pending, 1 approved)
- [x] 1 variation (submitted)
- [x] 3 payment milestones (1 paid, 1 due, 1 overdue)
- [x] 2 site reports
- [x] 3 evidence files

## Environment Variables

Create a `.env.local` file for any future Supabase connection:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Database Schema

The Supabase schema is available at:
`../05_database/supabase_schema.sql`

This can be used to set up the database when connecting to Supabase.

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Docker

Build the Docker image:
```bash
docker build -t buildproof .
```

Run the container:
```bash
docker run -p 3000:3000 buildproof
```

## Future Enhancements

1. **Supabase Integration**: Connect to Supabase for real auth and database
2. **File Storage**: Implement Supabase Storage for evidence uploads
3. **PDF Export**: Add PDF generation for reports
4. **Notifications**: In-app and email notifications
5. **WhatsApp Integration**: Client notifications via WhatsApp

## License

This is a demo project. All rights reserved.
