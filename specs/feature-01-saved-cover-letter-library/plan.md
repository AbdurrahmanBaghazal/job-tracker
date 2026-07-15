# Plan: Saved Cover Letter Library

**Feature:** `feature-01-saved-cover-letter-library`
**Date:** 2026-07-15
**Spec:** `specify.md`
**Constitution:** `APP_CONSTITUTION.md`

---

## 1. Guiding Rules

- Keep deployment out of scope.
- Keep the OpenAI client server-side.
- Use local storage through an adapter, not directly in UI components.
- Keep the saved data shape close to the future Prisma `CoverLetter` model.

---

## 2. Architecture

- Add `SavedCoverLetter` to `src/lib/types.ts`.
- Add `src/lib/cover-letter-store.ts` as the local persistence adapter.
- Add `src/components/use-cover-letters.ts` for reactive local state.
- Update the generator to save the latest generated draft.
- Replace the static `/cover-letters` empty state with a client library component.

---

## 3. Data Flow

```txt
Generate form submit
  -> /api/cover-letters/generate
  -> Generator displays result
  -> User clicks Save Draft
  -> cover-letter-store saves local record
  -> /cover-letters reads drafts through hook
```

---

## 4. Files To Create

| File | Purpose |
|---|---|
| `src/lib/cover-letter-store.ts` | Local persistence adapter |
| `src/components/use-cover-letters.ts` | Hook for saved drafts |
| `src/components/cover-letters-library.tsx` | Saved draft library UI |

---

## 5. Files To Update

| File | Change |
|---|---|
| `src/lib/types.ts` | Add saved draft type |
| `src/components/cover-letter-generator.tsx` | Save generated draft locally |
| `src/app/cover-letters/page.tsx` | Render library UI |
| `README.md` | Document behavior |

---

## 6. Implementation Phases

### Phase 1 - Foundation

- Add saved draft type.
- Add local storage adapter.
- Add hook.

### Phase 2 - Generator

- Capture last submitted metadata.
- Add Save Draft action.
- Show save feedback.

### Phase 3 - Library

- List drafts.
- Add search.
- Add copy and delete actions.
- Add empty and no-results states.

### Phase 4 - Verification

- Run typecheck.
- Run build.
- Check main flows manually if a browser is available.

---

## 7. Testing Strategy

Automated:
- Typecheck.
- Production build.

Manual:
- Generate demo draft and save it.
- Confirm draft appears in library.
- Search, copy, and delete draft.

---

## 8. Risks And Mitigations

| Risk | Mitigation |
|---|---|
| Malformed local storage breaks page | Store adapter falls back to empty array |
| Clipboard API unavailable | Copy button reports failure instead of crashing |
| Future DB migration is harder | Keep saved shape close to Prisma `CoverLetter` |

---

## 9. Completion Gate

- [ ] `npm.cmd run typecheck`
- [ ] `npm.cmd run build`
- [ ] README updated
- [ ] Checklist completed
