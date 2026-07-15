# Specification: Saved Cover Letter Library

**Feature:** `feature-01-saved-cover-letter-library`
**Date:** 2026-07-15
**Constitution:** `APP_CONSTITUTION.md`

---

## 1. Context

The app can generate cover letter drafts from resume text and job descriptions.
The `/cover-letters` page currently shows a static empty state, so generated
letters disappear after the user leaves the generator.

The app is still a local-first MVP. This feature should improve the product
workflow without requiring deployment, auth, or PostgreSQL setup.

---

## 2. Feature Goal

Users can save generated cover letters locally, return to the Cover Letters
page, search saved drafts, copy their content, and delete drafts they no longer
need.

The saved local shape must be easy to migrate later to the Prisma `CoverLetter`
model.

---

## 3. Scope

### In Scope

- Local browser persistence for generated cover letters.
- Save button in the generator after a draft is produced.
- Cover letter library page that lists saved drafts.
- Search by company, job title, tone, or content.
- Delete saved drafts.
- Copy cover letter or short email text.
- README update.

### Out Of Scope

- Deployment.
- Auth.
- PostgreSQL persistence.
- Resume upload integration.
- Rich text editor for saved letters.
- Sharing/exporting PDFs.

---

## 4. User Flow

```txt
User opens /cover-letters/generate
  -> Enters company, job title, resume text, job description, and tone
  -> Generates a draft
  -> Reviews cover letter, short email, strengths, missing keywords, and tweaks
  -> Clicks "Save Draft"
  -> Draft is stored locally
  -> User opens /cover-letters
  -> Saved draft appears in the library
  -> User can search, copy, or delete it
```

---

## 5. UI Requirements

- The generator shows a save button only after a cover letter exists.
- Saving must show clear success feedback.
- The library page must not show a fake empty state when drafts exist.
- Empty state should link to the generator.
- Cards must show company, job title, tone, date, and a cover letter preview.
- Copy buttons should work for cover letter and email version when available.
- Delete must remove the local draft immediately.

---

## 6. Data Requirements

```typescript
type SavedCoverLetter = {
  id: string;
  companyName: string;
  jobTitle: string;
  tone: string;
  coverLetter: string;
  emailVersion?: string;
  strengths: string[];
  missingKeywords: string[];
  suggestedResumeTweaks: string[];
  model?: string;
  responseId?: string;
  createdAt: string;
};
```

Local storage key:

```txt
jobpilot.coverLetters.v1
```

---

## 7. API Requirements

No new API route is required.

Existing route:

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/cover-letters/generate` | Generate a cover letter draft |

---

## 8. AI / Provider Requirements

- OpenAI stays server-side in the existing API route.
- Missing `OPENAI_API_KEY` continues to return clearly labeled demo output.
- Saved drafts store generated output, not provider secrets.

---

## 9. Analytics Impact

No dashboard metric changes in this feature.

Future analytics may count saved letters per application or tone.

---

## 10. Files Expected To Change

| File | Expected Change |
|---|---|
| `src/lib/types.ts` | Add `SavedCoverLetter` type |
| `src/lib/cover-letter-store.ts` | Add local persistence adapter |
| `src/components/use-cover-letters.ts` | Add hook for saved drafts |
| `src/components/cover-letter-generator.tsx` | Add save draft behavior |
| `src/components/cover-letters-library.tsx` | Add saved draft library UI |
| `src/app/cover-letters/page.tsx` | Use library component |
| `README.md` | Document saved cover letter library |

---

## 11. Edge Cases

- User opens library with no saved drafts.
- User searches and no drafts match.
- User tries to save before generation.
- Generated result has no short email.
- Clipboard access is unavailable.
- Local storage contains malformed JSON.

---

## 12. Acceptance Criteria

- [ ] Generated drafts can be saved locally.
- [ ] Saved drafts appear on `/cover-letters`.
- [ ] Saved drafts can be searched.
- [ ] Saved drafts can be deleted.
- [ ] Cover letter and email content can be copied.
- [ ] The feature works without database or deployment setup.
