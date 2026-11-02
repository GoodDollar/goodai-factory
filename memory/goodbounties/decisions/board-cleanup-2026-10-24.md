---
type: decision-topic
description: Board Status changes made by the morning summary run on 2026-10-24 (closed-completed Prepare AI Task items to Done), with reasons and items left as questions
---

# Board clean-up, 2026-10-24

Basis: standing permission in [board-cleanup-2026-10-23.md](board-cleanup-2026-10-23.md) (admin msg 184): Status field only, Prepare AI Task items only, when the rule is clear. Rule used: completed items move to Done (admin msg 16, see [rules-lifecycle.md](rules-lifecycle.md) and D-030).

## Status changes applied

| Item | Repo | Before | After | Reason |
|---|---|---|---|---|
| #120 (AI Credits improvements, multi-buyer and channel list) | GoodWidget | Prepare AI Task | Done | Closed as completed 2026-10-23 by blueogin. 0 comments. No merged PR found that references it. |
| #124 (Opened channels list and close flow) | GoodWidget | Prepare AI Task | Done | Closed as completed 2026-10-23 by blueogin. 2 comments (2026-07-30, 2026-08-02), neither a closing comment. Parent #120. |
| #158 (AI Credits Disconnect button) | GoodWidget | Prepare AI Task | Done | Closed as completed 2026-10-23 by blueogin. 0 comments. No merged PR found that references it. |
| #205 (AI Credits Setup onboarding polish) | GoodWidget | Prepare AI Task | Done | Closed as completed 2026-10-23 by blueogin. 0 comments. Sub-issue of #177. No merged PR found that references it. |

Verified after the change: each item reads back as Done (Status field only; no other field, assignee, label, comment or issue state changed).

## Questions (not changed)

- Open Prepare AI Task items with no activity since July–August 2026 (no linked PR, no assignee activity): GoodSDKs#59, GoodWallet#49, GoodWidget#94, #127, #137, #139, #155, #172, #223. Destination for stale open items is not defined in the rules; asked in the morning message.
- GoodWidget#137: references implementation PR #136, which is merged. Possibly complete but open.
- GoodWidget#177: closed as completed 2026-10-23, all 6 sub-issues complete, but board status is In Progress (not Prepare AI Task, so outside this permission). Asked in the morning message.
- GoodWidget#254: moved Prepare AI Task to To be organized by an actor not recorded in our log. Unexplained.
- GoodWidget#270 added as Prepare AI Task (root lint fails on main). Observed, no action.
- Parent changes GoodWidget#252 and #264 to GoodWidget#250; GoodWeb3-Mono#275 assignee Ryjen1. Observed, no action.
- Mechanism used: GitHub GraphQL updateProjectV2ItemFieldValue (singleSelectOptionId for Done, the same helper used on 2026-10-22/23 in goodbounties/snapshot/2026-10-23/scan/lib.js).
