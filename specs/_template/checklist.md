# Checklist: Feature Name

**Feature:** `feature-XX-feature-name`

---

## Scope

- [ ] In-scope items completed
- [ ] Out-of-scope items were not added
- [ ] Product behavior matches `specify.md`

---

## Technical Review

- [ ] Types updated
- [ ] Validation added
- [ ] Client/server boundaries respected
- [ ] Provider calls stay server-side
- [ ] User-owned data is scoped by user where applicable
- [ ] No secrets exposed to browser
- [ ] No deployment work included

---

## Verification

- [ ] `npm.cmd run typecheck`
- [ ] `npm.cmd run build`
- [ ] Manual happy path tested
- [ ] Manual validation/error path tested
- [ ] Empty state tested

---

## Notes

- Remaining risks:
- Follow-up work:
