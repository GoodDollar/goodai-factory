---
type: decision-topic
description: Board changes and rules applied on 2026-10-22 (status options, first moves, To be organized, PR cards), with message IDs and item refs
---

# Board changes, 2026-10-22

Decisions in [decision-log.md](decision-log.md). Live GitHub is the source of truth; these records are what was decided and applied at the time.

## Rules accepted (msg 28, 07:38 UTC)
- D-042: Board-organizing rules accepted: evidence over assumption; keep PR readiness separate from delivery stage; merge is not proof of deployment; no payment from closed issues; ask before any assignment, scope, reward, acceptance or close/reopen change; no item moves until approved.
- D-042: First step: the column set must match the manager brief lifecycle. Columns may be renamed or added. No items may move.
- D-042: Status option "Prepare for Deployment" (id 3ea7a1b7) added between QA-Needed and Deploy & Verify. The eight existing option ids were kept, so item values did not change.
- D-042: GoodWidget#64 stays local only, not in the repo. Later: GoodWidget#64 moved QA-Needed -> Done at 07:32:49 UTC, before msg 26. Unexplained, not reverted, raised with Laurence (see [open-questions.md](open-questions.md)).

## Msg 26 (07:34 UTC)
- D-017: One Deploy & Verify item without a deployment record moved to Done. The item is not named in the message; to confirm.
- D-017: Created private repository GoodDollar/goodbounties-manager and asked for an initial commit of the artifacts.
- D-002 (msg 22, 07:12:29 UTC, read-only check): GoodWidget#56 closed by Laurence.

## Msg 54 (09:11 UTC): renames and first moves
- D-018: Renamed Status options, ids kept: "Ready-For-Assignment" -> "Ready for Assignment"; "QA-Needed" -> "QA Needed"; "Deploy and Verify" -> "Deploy & Verify". Blocked column kept.
- D-018: Moved to Prepare for Deployment (rule: contributor PR merged into AI PR): GoodWidget#80 (PR #99), GoodWidget#109 (PR #112), GoodWidget#122 (PR #135). Verified via GraphQL.
- D-018: Not moved, need review at the time:
  - 13 QA Needed items whose linked PR merged into main (QA gate not evidenced).
  - 18 Prepare AI Task items whose linked PR merged into main (conflicts with msg 42: AI PR stays draft). Moved in D-019.
  - 9 Prepare AI Task items with an open linked PR. Ready PRs: GoodWidget#114, #190, #222, #246, #252, GoodSDKs#62. Draft PRs stay stage 01.
  - GoodWidget#76 (In Progress, PR #77 merged into main directly). Moved in D-019.
  - GoodSDKs#10 and GoodWidget#55 (QA Needed, merged into AI branch; backward move not supported).
  - GoodWidget#183 (Prepare AI Task, merged into feat/ai-credits/redesign).
  - GoodWidget#64 (stays local, see D-042).

## Msg 58 (09:23 UTC): merged-to-main items
- D-019: Moved 19 items to Deploy & Verify: the 18 Prepare AI Task items with linked PR merged into main, plus GoodWidget#76 (In Progress). Verified via GraphQL. Not treated as Done (production verification not evidenced).
- D-019 gap: the full list of the 19 items is not written in memory. It can be recovered from the 2026-10-22 snapshot (goodbounties/snapshot/archive/2026-10-22/) and the board history. Open.
- D-019: Per-item leftover check (open sub-issues, unchecked boxes, open same-repo issues or PRs) was recorded in the reply, not in the repo. Unchecked boxes may be template residue.

## "To be organized" and PR cards (msgs 62-72, 09:40-09:59 UTC)
- D-020 (msg 62): Snapshot board (170 items, 05:56 UTC) fully matched live board. Status changes since then: 3 option renames, 19 moves to Deploy & Verify, 3 moves to Prepare for Deployment.
- D-020: Added status option "To be organized" (id 5f8784c6), first in the list.
- D-020: Placed 15 open GoodBounties-scope items not on the board. 9 carried GoodBounties labels (Future GoodBounty, GoodBounties - Epic/QA/Common). 6 carried [Feature], [PLAN] or [DRAFT] prefixes: GoodProtocol#297, GoodWallet#23, #38, #53, #56, #76. GoodWallet#53 and #56 have the same title (possible duplicate).
- D-021 (msg 62 note): about 2,300 other repo issues and PRs without GoodBounties markers were not placed.
- D-021 (msg 64): Of 81 open issues off the board, 14 were placed (carried GoodBounties markers). 67 remain off board, none with a GoodBounty label, prefix, body mention or board link. Of 88 open PRs off the board, 1 was placed (GoodCollective#315); 87 remain (51 dependency PRs, 12 close board issues and are covered via their issue).
- D-022 (msgs 66-70): Place everything now; reduce and remove later (msg 66). The board shows issues and sub-issues only; PRs are linked through the issue (msg 68). Deleted the 15 PR cards added in that session and GoodServer#532 (added by an interrupted run). Placed the remaining 32 open issues in "To be organized". Live pull after: 251 items.
- D-023 (msg 72, 09:59 UTC): Remove any PR card already represented by its linked issue or sub-issue. Deleted 17 PR cards: GoodWidget#116, #99, #73, #63, #38, #31, #11, #8, #14, #43, #21, #81, #112; GoodSDKs#44, #38, #31; GoodProtocolUI#636.
- D-023: Moved 5 PR cards with no linked issue on the board to "To be organized": GoodWeb3-Mono#269, #271; GoodWidget#54, #9; GoodSDKs#42. Their status values were not kept.
