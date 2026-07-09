# AI-Powered Job Application Tracker - Technical Constitution

> This document is the single source of truth for how this application is built, extended, and maintained. Every new feature, refactor, and review must conform to what is written here. When this document and the code conflict, this document wins - fix the code, not the constitution.

---

## 1. Project Overview

**AI-Powered Job Application Tracker** is a full-stack job search dashboard. It helps users track job applications, manage resume versions, generate truthful AI-assisted cover letters, and analyze response rates.

- **Domain:** Personal productivity / job search management
- **Primary users:** Job seekers
- **Core workflow:** Save role -> apply -> follow up -> interview -> offer/reject/withdraw
- **Current app mode:** Local-first MVP using browser storage for interactive CRUD
- **Target app mode:** Authenticated multi-user SaaS backed by PostgreSQL and Prisma
- **Deployment:** Explicitly deferred until the local product is ready

---

## 2. Product Principles

1. **The dashboard must be useful before infrastructure is complete.** Local-first features are allowed while database/auth work is pending, but they must be easy to replace with server-backed data.
2. **The app must never invent career experience.** AI outputs can rephrase, structure, summarize, and tailor. They must not fabricate skills, employers, dates, results, credentials, or personal history.
3. **Every user-owned record must eventually be scoped to a user.** Applications, resumes, cover letters, reminders, analytics, tags, and uploaded files are private user data.
4. **Analytics must be explainable.** Response rate, interview rate, offer rate, follow-ups, and average response time must be derived from clear application fields.
5. **UX must support real job search behavior.** Search, filters, status changes, notes, follow-ups, resume versions, and job descriptions are not decoration; they are core workflow.

---

## 3. Tech Stack

| Layer | Technology |
|---|---|
| App framework | Next.js App Router |
| Language | TypeScript strict mode |
| UI | React, Tailwind CSS |
| Charts | Recharts |
| Icons | lucide-react |
| Validation | Zod |
| Database target | PostgreSQL |
| ORM | Prisma |
| Auth target | Auth.js / NextAuth, Clerk, or Better Auth |
| AI | OpenAI Responses API |
| File storage target | S3, Cloudflare R2, Supabase Storage, or equivalent object storage |
| Current persistence | `localStorage` MVP adapter |
| Package manager | npm via `npm.cmd` on Windows |

---

## 4. Repository Layout

```
/
+-- src/
|   +-- app/                         # Next.js routes, pages, layouts, API route handlers
|   |   +-- api/                     # Server route handlers
|   |   +-- applications/            # Application list/detail/create/edit screens
|   |   +-- analytics/               # Analytics page
|   |   +-- cover-letters/           # Cover letter screens
|   |   +-- dashboard/               # Dashboard page
|   |   +-- resumes/                 # Resume screens
|   |   +-- settings/                # Settings screen
|   +-- components/                  # Reusable UI and feature components
|   +-- lib/                         # Data utilities, clients, analytics, stores, types
+-- prisma/
|   +-- schema.prisma                # Target production data model
+-- scripts/                         # Local developer helper scripts
+-- README.md
+-- APP_CONSTITUTION.md
+-- package.json
+-- .env.example
```

### Current important files

| File | Purpose |
|---|---|
| `src/lib/types.ts` | Shared domain types |
| `src/lib/mock-data.ts` | Seed data for local MVP mode |
| `src/lib/application-store.ts` | Local browser persistence adapter |
| `src/lib/analytics.ts` | Analytics calculations |
| `src/lib/prisma.ts` | Prisma client singleton |
| `src/lib/openai.ts` | OpenAI client factory |
| `src/components/application-form.tsx` | Create/edit application form |
| `src/components/applications-workspace.tsx` | Search/filter/table/board application UI |
| `src/app/api/cover-letters/generate/route.ts` | AI generation endpoint |

---

## 5. Feature Domains

Every feature belongs to one of these domains:

| Domain | Responsibility |
|---|---|
| Applications | Job opportunities, statuses, dates, contacts, job descriptions, notes |
| Resumes | Uploaded resume files, extracted text, default resume, resume versions |
| Cover Letters | AI-generated drafts, short emails, strengths, keywords, resume tweaks |
| Analytics | Response rates, interview rates, offer rates, source performance, time-to-response |
| Reminders | Follow-ups, interview prep, status checks |
| Auth | User identity, sessions, ownership boundaries |
| Storage | Private resume file storage and signed access |
| AI | Truthful generation, provider access, usage tracking |

New code must make it obvious which domain it belongs to.

---

## 6. Data Ownership Rules

### Current MVP

The local MVP stores applications in browser `localStorage` through `src/lib/application-store.ts`.

Rules:
- Components must not read/write `localStorage` directly.
- Components must use the application store or a hook such as `useApplications()`.
- Local storage is a temporary adapter, not the domain model.
- Local records must stay compatible with `JobApplication` in `src/lib/types.ts`.

### Target Production

All private data must be scoped by `userId`.

Rules:
- Never query applications, resumes, cover letters, reminders, tags, or activity globally.
- Every Prisma read/write must include ownership checks.
- A user must never be able to access another user's file, generated letter, or analytics.
- Deletion must respect ownership and related records.

Example production pattern:

```typescript
const application = await prisma.application.findFirst({
  where: {
    id: applicationId,
    userId
  }
});
```

---

## 7. Application Status Model

The canonical statuses are:

```
SAVED
APPLIED
SCREENING
INTERVIEWING
OFFER
REJECTED
WITHDRAWN
GHOSTED
```

Rules:
- Do not introduce new status strings ad hoc in UI components.
- Use `ApplicationStatus` from `src/lib/types.ts`.
- UI labels may be title-cased, but stored values must remain enum-compatible.
- Analytics must treat `SCREENING`, `INTERVIEWING`, `OFFER`, and `REJECTED` as response states unless more precise response data exists.

---

## 8. App Router Rules

### Pages

Pages in `src/app/**/page.tsx` should stay thin.

Preferred pattern:

```typescript
import { FeatureClient } from "@/components/feature-client";

export default function FeaturePage() {
  return <FeatureClient />;
}
```

Rules:
- Put interactive state in client components under `src/components/`.
- Keep page files focused on routing and composition.
- Use server components for static layout and data preloading when useful.
- Avoid duplicating business logic across pages.

### API Routes

Route handlers live in `src/app/api/**/route.ts`.

Rules:
- Validate request bodies with Zod.
- Never expose secrets to client components.
- Never call OpenAI, storage providers, or database mutations directly from browser code.
- Return consistent JSON shapes.
- Future authenticated routes must derive `userId` server-side, never from client input.

Example:

```typescript
const parsed = Schema.safeParse(await request.json());

if (!parsed.success) {
  return NextResponse.json({ message: "Invalid payload." }, { status: 400 });
}
```

---

## 9. Validation Rules

Zod is the standard validation layer.

Rules:
- All API route request bodies must use Zod.
- All form payloads with meaningful domain data should use Zod or a shared schema.
- Do not trust browser inputs, even when fields are controlled.
- Date fields must use ISO date strings (`YYYY-MM-DD`) in the client domain.
- Optional text fields should be normalized from empty string to `undefined`.
- Numeric fields must not silently coerce empty strings to zero.

---

## 10. UI / UX Rules

The application is a working dashboard, not a marketing site.

Rules:
- The first screen after opening the app should be useful.
- Dashboard metrics should reflect actual current data.
- Tables must have empty states.
- Filters/search must not destroy data.
- Details screens must expose next actions: edit, delete, open job post, generate letter, follow up.
- Forms must be scannable and grouped by workflow: role basics, pipeline status, dates, contact, job description, notes.
- Avoid large decorative sections that do not help the user manage applications.
- Keep cards compact and functional.
- Mobile layouts must not clip controls or force horizontal scrolling except for dense tables/boards where intentional.

---

## 11. Analytics Rules

Analytics are computed in `src/lib/analytics.ts` or future server-side analytics services.

Required metrics:
- Total applications
- Response rate
- Interview rate
- Offer rate
- Applications by status
- Applications by source
- Average response time
- Follow-ups due

Rules:
- Analytics must be derived from application records, not separately hand-maintained counters.
- If a calculation has edge cases, encode those edge cases in one shared function.
- Do not duplicate analytics formulas in multiple components.
- Charts must still render safely with zero records.

---

## 12. AI Integration Rules

The AI feature helps users create application materials. It must stay truthful.

Current endpoint:

```
POST /api/cover-letters/generate
```

Rules:
- OpenAI calls must happen only in server route handlers or server-side services.
- Client components must never import the OpenAI client.
- The system instruction must explicitly forbid invented experience.
- The model may use only resume text, job description text, and user-provided notes.
- When `OPENAI_API_KEY` is missing, the app may return demo output, but it must clearly say it is demo output.
- Future production AI calls must log model, response ID, and usage/tokens when available.
- Future production AI calls should save generated letters to the database.

Recommended response shape:

```typescript
type CoverLetterGeneration = {
  coverLetter: string;
  emailVersion: string;
  strengths: string[];
  missingKeywords: string[];
  suggestedResumeTweaks: string[];
  model?: string;
  responseId?: string;
};
```

---

## 13. Resume Upload Rules

Resume upload is a core feature, but files are private user data.

Rules:
- Do not store resume files in PostgreSQL.
- Store files in object storage and persist metadata in the database.
- Store extracted text separately for AI generation and search.
- Validate file type and size before upload.
- Supported target formats: PDF, DOCX, TXT.
- Use private buckets/objects.
- Use signed URLs for downloads/previews.
- Deleting a resume must not break old application records; preserve enough metadata to explain what was used.

Target metadata:

```typescript
{
  userId: string;
  name: string;
  fileUrl?: string;
  fileKey?: string;
  fileType?: string;
  extractedText?: string;
  isDefault: boolean;
}
```

---

## 14. Authentication & Authorization

Authentication is not fully wired yet, but all new production-facing code must be designed for it.

Rules:
- Public routes may show demo/local data only.
- Private data routes must require an authenticated user.
- Authenticated route handlers must obtain user identity from the server session.
- Never accept `userId` from client JSON as proof of ownership.
- Every database query for private records must include `userId`.
- Settings, resumes, cover letters, reminders, and applications are user-private by default.

---

## 15. Prisma / PostgreSQL Rules

Prisma is the production ORM and PostgreSQL is the production database target.

Rules:
- `prisma/schema.prisma` is the canonical database contract.
- Use Prisma enums for stable finite values such as status, source, and work mode.
- Add indexes for common user-scoped queries.
- Prefer explicit relation fields and cascade rules.
- Never bypass Prisma for ordinary app data.
- Do not run migrations casually against production databases.
- Schema changes must be reflected in TypeScript domain types and UI forms.

Read pattern:

```typescript
await prisma.application.findMany({
  where: { userId },
  orderBy: { updatedAt: "desc" }
});
```

Mutation pattern:

```typescript
await prisma.application.update({
  where: {
    id
  },
  data
});
```

Before production, update mutations must use an ownership-safe pattern such as `findFirst` + update or compound unique constraints involving `userId`.

---

## 16. External Provider Pattern

Any feature that depends on an external service must have a small internal abstraction.

Provider-backed domains:
- AI
- File storage
- Email notifications
- Calendar integrations
- Future billing

Rules:
- Do not scatter provider SDK calls across components.
- Use one client/factory file per provider domain.
- Keep environment variable reads in `src/lib/*` factories or server-only services.
- Tests should be able to use mock providers.
- When provider credentials are missing, local development should fail gracefully where possible.

Current example:

```typescript
src/lib/openai.ts
```

Future storage example:

```typescript
src/lib/storage.ts
```

---

## 17. Environment Variables

All environment variables must be documented in `.env.example`.

Current variables:

```env
DATABASE_URL=
AUTH_SECRET=
AUTH_URL=
OPENAI_API_KEY=
S3_BUCKET=
S3_REGION=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
```

Rules:
- Never commit `.env` or `.env.local`.
- Never expose secret values in client components.
- Use `NEXT_PUBLIC_` only for values that are safe to publish.
- Any new provider must update `.env.example`.

---

## 18. Testing & Verification

Current required verification:

```powershell
npm.cmd run typecheck
npm.cmd run build
```

Future test layers:

| Layer | Tool | Purpose |
|---|---|---|
| Unit | Vitest or Node test runner | Analytics, validation, stores, utilities |
| Component | React Testing Library | Forms and key UI states |
| E2E | Playwright | Application CRUD, AI generation, resume flow |

Rules:
- Run typecheck and build before pushing meaningful changes.
- Add tests when changing shared calculations, data adapters, AI response parsing, or auth boundaries.
- Do not rely on manual browser testing alone for critical workflows.

---

## 19. Spec-Driven Feature Documentation

Every meaningful feature should have a spec folder before implementation starts.

Use:

```txt
specs/feature-XX-feature-name/
+-- specify.md
+-- plan.md
+-- tasks.md
+-- history.md
+-- checklist.md
```

Rules:
- `specify.md` defines what the feature must do.
- `plan.md` defines how the feature will be built.
- `tasks.md` breaks the work into executable steps and is updated during work.
- `history.md` is append-only and records what actually happened.
- `checklist.md` is the final verification/audit record.
- Use `specs/_template/` when creating a new feature spec.
- Number feature folders sequentially with zero-padded numbers.
- Small copy-only changes do not need a full spec.
- Database, auth, AI, upload, analytics, or provider work requires a full spec.

---

## 20. Coding Standards

### TypeScript

- Strict mode stays enabled.
- Avoid `any`.
- Prefer explicit domain types from `src/lib/types.ts`.
- Keep shared enums/types in one place.
- Do not duplicate status/source/work mode string unions in components.

### React

- Components should be small and workflow-oriented.
- Client components must start with `"use client"`.
- Hooks must be named with `use`.
- Avoid direct browser APIs outside hooks or local adapter files.
- Keep route pages thin.

### Styling

- Use Tailwind utility classes.
- Prefer existing design patterns before inventing new ones.
- Keep dashboards dense, scannable, and practical.
- Do not add decorative UI that blocks real workflows.

### Data

- Normalize empty form strings to `undefined`.
- Store dates as ISO date strings in client state.
- Use shared helper functions for formatting and title-casing.
- Avoid hidden global mutable state outside explicit stores/adapters.

---

## 21. Git / Change Management

Rules:
- Keep changes focused on the requested feature.
- Do not mix deployment setup into product feature work unless explicitly requested.
- Do not commit generated files such as `.next`, logs, or TypeScript build info.
- Do not rewrite existing user changes without confirmation.
- Before push, run:

```powershell
npm.cmd run typecheck
npm.cmd run build
git status -sb
```

---

## 22. New Feature Implementation Checklist

Use this checklist for every meaningful feature.

### Before coding

- [ ] Create a feature spec folder when the change is meaningful.
- [ ] Identify the feature domain.
- [ ] Decide whether it is local-first, server-backed, or provider-backed.
- [ ] Define the data shape in `src/lib/types.ts` or Prisma.
- [ ] Define validation rules with Zod.
- [ ] Identify affected pages, components, API routes, and analytics.

### Implementation

- [ ] Add/update domain types.
- [ ] Add/update validation schema.
- [ ] Add UI states: empty, loading, error, success.
- [ ] Keep page files thin.
- [ ] Keep provider calls server-side.
- [ ] Preserve user ownership boundaries in all server/database code.
- [ ] Update analytics if the feature affects metrics.
- [ ] Update `.env.example` if new configuration is introduced.
- [ ] Update README if setup or behavior changes.

### Verification

- [ ] Run `npm.cmd run typecheck`.
- [ ] Run `npm.cmd run build`.
- [ ] Manually test the main workflow locally.
- [ ] Add tests when shared logic or high-risk behavior changes.

---

## 23. Roadmap Order

Unless the user asks otherwise, improve the project in this order:

1. Application CRUD and workflow polish
2. PostgreSQL/Prisma persistence
3. Authentication and user scoping
4. Resume upload and text extraction
5. Saved AI cover letters and usage tracking
6. Reminders and notifications
7. Testing coverage
8. Deployment

Deployment stays last until explicitly requested.

---

## 24. What Not to Do

- Do not deploy without explicit instruction.
- Do not add a separate backend unless the architecture decision changes.
- Do not call OpenAI from client components.
- Do not store private resume files in the database.
- Do not build analytics from hard-coded counters.
- Do not add user-private database queries without `userId` scoping.
- Do not invent career facts in AI output.
- Do not replace the whole UI when a focused feature improvement is enough.
