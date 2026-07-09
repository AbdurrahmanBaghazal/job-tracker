# Specification: Feature Name

**Feature:** `feature-XX-feature-name`
**Date:** YYYY-MM-DD
**Constitution:** `APP_CONSTITUTION.md`

---

## 1. Context

Describe the current product/code situation.

Questions to answer:
- What exists today?
- What problem does the user have?
- Why is this feature needed now?
- What related screens, API routes, components, or data models already exist?

---

## 2. Feature Goal

State the outcome in one or two paragraphs.

The goal should be user-visible and testable.

---

## 3. Scope

### In Scope

- Item 1
- Item 2
- Item 3

### Out Of Scope

- Item 1
- Item 2
- Item 3

---

## 4. User Flow

```txt
User does something
  -> App responds
  -> User confirms or edits
  -> Data is saved or output is generated
```

Include success, cancel, validation, empty, and error states where relevant.

---

## 5. UI Requirements

Describe:
- Screens affected
- Components needed
- Empty states
- Loading states
- Error states
- Mobile behavior
- Accessibility notes

---

## 6. Data Requirements

Describe the data shape.

```typescript
type Example = {
  id: string;
};
```

If Prisma changes are needed, describe:
- Models
- Fields
- Relations
- Indexes
- Ownership rules

---

## 7. API Requirements

List any route handlers or server actions.

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/example` | List records |
| POST | `/api/example` | Create record |

Validation rules:
- Rule 1
- Rule 2

Auth/ownership rules:
- Rule 1
- Rule 2

---

## 8. AI / Provider Requirements

Complete this section only if the feature touches AI, storage, email, calendar, or another provider.

Rules:
- Provider calls stay server-side.
- Missing credentials must fail gracefully in local development.
- Mock/demo output must be clearly labeled.

---

## 9. Analytics Impact

State whether this feature changes analytics.

If yes:
- Which metrics change?
- Where are formulas updated?
- What edge cases matter?

---

## 10. Files Expected To Change

| File | Expected Change |
|---|---|
| `src/...` | Description |

---

## 11. Edge Cases

- Edge case 1
- Edge case 2
- Edge case 3

---

## 12. Acceptance Criteria

- [ ] User-visible behavior works as described.
- [ ] Validation errors are clear.
- [ ] Empty state is handled.
- [ ] Data is saved or generated in the correct place.
- [ ] No secrets are exposed to the browser.
- [ ] Ownership rules are respected for server/database work.
