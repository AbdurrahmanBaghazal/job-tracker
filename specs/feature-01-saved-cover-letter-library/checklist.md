# Checklist: Saved Cover Letter Library

**Feature:** `feature-01-saved-cover-letter-library`

---

## Scope

- [x] Generated drafts can be saved locally
- [x] Saved drafts appear on `/cover-letters`
- [x] Saved drafts can be searched
- [x] Saved drafts can be deleted
- [x] Cover letter and email content can be copied
- [x] No deployment work included

---

## Technical Review

- [x] Types updated
- [x] Local storage isolated in adapter
- [x] OpenAI remains server-side
- [x] No secrets exposed to browser
- [x] README updated

---

## Verification

- [x] `npm.cmd run typecheck`
- [x] `npm.cmd run build`

---

## Notes

- Remaining risks: Clipboard access depends on browser permission and secure context.
- Follow-up work: Persist saved drafts to Prisma after auth and database wiring are added.
