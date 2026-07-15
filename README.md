# AI-Powered Job Application Tracker

A full-stack dashboard for tracking job applications, managing resumes, generating tailored cover letters with AI, and analyzing response rates.

## Stack

- Next.js App Router
- TypeScript
- PostgreSQL
- Prisma
- OpenAI Responses API
- Tailwind CSS
- Recharts
- Zod

## Current MVP

- Dashboard with key job-search metrics
- Application list, detail, create, edit, and delete screens
- Local browser persistence for application CRUD while database wiring is pending
- Search, status filters, quick counts, and Kanban-style pipeline view
- Resume management screen
- Cover letter generator UI with OpenAI-ready API route and demo analysis output
- Saved cover letter library with local persistence, search, copy, and delete actions
- Analytics charts and average response time tracking
- Prisma schema for auth, applications, resumes, letters, reminders, tags, and activity
- Mock data fallback so the UI runs before infrastructure is connected

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

To enable persistence:

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Environment

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/job_tracker"
AUTH_SECRET="replace-me"
AUTH_URL="http://localhost:3000"
OPENAI_API_KEY=""
S3_BUCKET=""
S3_REGION=""
S3_ACCESS_KEY_ID=""
S3_SECRET_ACCESS_KEY=""
```

## Next Build Steps

1. Add Auth.js or Clerk authentication.
2. Replace mock application reads with Prisma queries scoped by `userId`.
3. Wire create/edit/delete application actions to the database.
4. Implement private resume uploads with S3/R2/Supabase Storage.
5. Extract resume text from PDF/DOCX files.
6. Save generated cover letters, model IDs, and token usage.
7. Add reminders and email notifications.
8. Add Playwright coverage for the main user flows.
