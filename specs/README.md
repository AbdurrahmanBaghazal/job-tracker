# Specs Workflow

Specs are the planning contract for every meaningful feature in this project.
They are written before implementation so the goal, scope, files, data shapes,
edge cases, and verification steps are clear.

Use this workflow when a feature changes product behavior, data shape, API
contracts, AI behavior, file uploads, auth, analytics, or persistence.

Small copy changes and one-line bug fixes do not need a full spec unless they
touch a risky workflow.

---

## Folder Naming

Create one folder per feature:

```txt
specs/
+-- feature-01-application-crud/
+-- feature-02-authentication/
+-- feature-03-resume-upload/
```

Rules:
- Use `feature-XX-kebab-case-name`.
- Number features sequentially.
- Keep the name focused on the user-visible outcome.
- Do not reuse feature numbers.

---

## Required Files

Each feature folder should contain:

```txt
feature-XX-name/
+-- specify.md
+-- plan.md
+-- tasks.md
+-- history.md
+-- checklist.md
```

| File | Purpose | When Written |
|---|---|---|
| `specify.md` | What the feature must do | Before code |
| `plan.md` | How it will be built | Before code |
| `tasks.md` | Atomic implementation checklist | Before code, updated during work |
| `history.md` | Append-only work log | During work |
| `checklist.md` | Final verification record | After implementation |

For very small features, `specify.md`, `plan.md`, and `tasks.md` are enough.
For database/auth/AI/storage features, all five files are required.

---

## How To Create A New Spec

1. Copy the template folder:

```powershell
Copy-Item -Recurse specs\_template specs\feature-XX-feature-name
```

2. Replace every placeholder:

```txt
Feature Name
feature-XX-feature-name
YYYY-MM-DD
```

3. Fill `specify.md` first.
4. Fill `plan.md` from the spec.
5. Convert the plan into executable tasks in `tasks.md`.
6. Implement the feature.
7. Update `history.md` as work happens.
8. Complete `checklist.md` after validation.

---

## What Goes In `specify.md`

The spec defines the product behavior.

Include:
- Context
- Feature goal
- In scope
- Out of scope
- User flows
- UI details
- Data model changes
- API contracts
- Validation rules
- Edge cases
- Analytics impact
- AI safety rules, if relevant
- Files expected to change
- Acceptance criteria

Do not include implementation guesses that belong in `plan.md`.

---

## What Goes In `plan.md`

The plan defines the engineering approach.

Include:
- Architecture decisions
- Client/server boundary
- Data flow
- Component structure
- API route behavior
- Prisma/storage/provider changes
- Migration path from local-first data, if needed
- Testing strategy
- Implementation phases
- Risks and mitigations

---

## What Goes In `tasks.md`

Tasks must be small enough to execute one by one.

Good:

```md
- [ ] Add `ApplicationStatus` option to `src/lib/types.ts`
- [ ] Add empty state to `ApplicationsTable`
- [ ] Run `npm.cmd run typecheck`
```

Bad:

```md
- [ ] Build the whole feature
```

---

## What Goes In `history.md`

History is append-only.

Write what actually happened:
- Files created or changed
- Decisions made
- Deviations from the plan
- Bugs found
- Tests run
- Known gaps

Do not rewrite history to make the work look cleaner.

---

## What Goes In `checklist.md`

Checklist is the final audit.

Include:
- Scope completed
- Product acceptance criteria
- Technical checks
- Tests run
- Manual smoke tests
- Remaining risks
- Follow-up work

---

## Verification Gate

Before marking a spec complete, run:

```powershell
npm.cmd run typecheck
npm.cmd run build
```

If a check cannot be run, record why in `checklist.md`.
