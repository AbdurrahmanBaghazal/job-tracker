# History: Saved Cover Letter Library

**Feature:** `feature-01-saved-cover-letter-library`

This file is append-only.

---

## 2026-07-15

- Started feature work after user asked to think about enhancements and push to GitHub.
- Chose saved cover letter library because the generator existed but generated output could not be saved or revisited.
- Created `specify.md`, `plan.md`, `tasks.md`, `history.md`, and `checklist.md` before implementation.
- Added `SavedCoverLetter` domain type.
- Added local cover letter persistence adapter and reactive hook.
- Updated the generator to save generated drafts locally with company, role, tone, generated sections, model, and response ID.
- Replaced the static cover letters page empty state with a searchable saved draft library.
- Added copy and delete actions for saved drafts.
- Updated README to describe the saved cover letter library.
