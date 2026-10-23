---
type: admin-clarification
description: Entry point for standing clarifications from Laurence Weening (goodbounties-manager), 2026-10-22 to 2026-10-23. Points to decisions/ for the detail.
---

# GoodBounties clarifications (admin: Laurence Weening)

The detail now lives in [decisions/](decisions/index.md). Start with [decisions/decision-log.md](decisions/decision-log.md): one row per decision (D-nnn) with message number, UTC time, item refs and topic file. Board state for each decision is produced by `goodbounties/board/link.js` (output: goodbounties/board/links.md).

Brief text is unchanged. Any brief edit is a proposal to the admin. Open questions and unexplained board changes: [decisions/open-questions.md](decisions/open-questions.md).

## Standing rules, in short
- Merge is maintainer sign-off. Contributor PR merges into the AI PR; AI PR merges into main. Stage 06 is the follow-up loop; stage 07 is main to staging or production. Details: [rules-lifecycle.md](decisions/rules-lifecycle.md).
- Blocked is a label, not a stage (D-007). QA-Needed items stay flagged (D-008).
- Parent issues stay In Progress until their sub-issues are confirmed closed or deployed. 1-week check; accountable person is the parent's assignee; Slack ping (D-041).
- Completed items move to Done, not removed. Removal only if not planned or closed without completion and the three conditions in D-033 hold.
- Applicant screening: flag, do not decide (D-015).
- Live GitHub is the source of truth (D-028). Board snapshots are board-only deltas (D-047, [snapshot-method.md](decisions/snapshot-method.md)).

## Source messages
#goodbounties-manager messages 2 to 128 (2026-10-22 07:12 UTC to 2026-10-23 11:17 UTC). Each decision row in the log names its message number.
