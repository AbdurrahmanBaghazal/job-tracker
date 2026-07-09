# Plan: Feature Name

**Feature:** `feature-XX-feature-name`
**Date:** YYYY-MM-DD
**Spec:** `specify.md`
**Constitution:** `APP_CONSTITUTION.md`

---

## 1. Guiding Rules

- Follow `APP_CONSTITUTION.md`.
- Keep deployment out of scope unless explicitly requested.
- Keep client/server boundaries clear.
- Keep provider SDKs out of client components.
- Keep user-owned data scoped to the user in server/database work.

---

## 2. Architecture

Describe the implementation shape:
- Client components
- Server components
- API routes
- Prisma changes
- Local-first adapter changes
- Provider abstractions
- Shared utilities

---

## 3. Data Flow

```txt
User action
  -> Client component
  -> Validation
  -> API route or local store
  -> Database/provider/localStorage
  -> UI refresh
```

---

## 4. Files To Create

| File | Purpose |
|---|---|
| `src/...` | Purpose |

---

## 5. Files To Update

| File | Change |
|---|---|
| `src/...` | Change |

---

## 6. Implementation Phases

### Phase 1 - Foundation

- Types
- Schemas
- Utility functions
- Store or API contracts

### Phase 2 - UI

- Components
- Empty/loading/error states
- Navigation

### Phase 3 - Persistence / Provider

- Local store, Prisma, storage, or AI integration

### Phase 4 - Verification

- Typecheck
- Build
- Manual smoke test
- Automated tests if needed

---

## 7. Testing Strategy

Automated:
- Unit tests:
- Component tests:
- E2E tests:

Manual:
- Scenario 1
- Scenario 2
- Scenario 3

---

## 8. Risks And Mitigations

| Risk | Mitigation |
|---|---|
| Risk 1 | Mitigation 1 |

---

## 9. Completion Gate

- [ ] `npm.cmd run typecheck`
- [ ] `npm.cmd run build`
- [ ] Main user flow manually tested
- [ ] README updated if behavior/setup changed
- [ ] `.env.example` updated if config changed
