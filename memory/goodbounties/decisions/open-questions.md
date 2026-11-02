---
type: decision-topic
description: Open GoodBounties questions and pending admin decisions as of 2026-10-23 11:20 UTC, with source message and item refs
---

# Open questions and pending decisions (as of 2026-10-23 13:27 UTC)

Decisions in [decision-log.md](decision-log.md). Nothing here is decided. Each item needs an admin answer or a check before acting.

## Rules: not confirmed, or in conflict (2026-10-29)
Not in instructions.prepend.md. Each needs an admin answer before it becomes a rule.
- Conflict: D-011 (msg 24, 2026-10-22) says do not read or act on #goodbounties-lead threads yet. instructions.prepend.md says to read them and to treat them as read-only. Which applies?
- Stage 06 and 07: the Manager brief's exit gate (production deployment and verification recorded) differs from msg 24 (merged into main, plus publishing, wallet release and UAT). Not reconciled (D-004, D-005). Main is now treated as dev (msg 10, 2026-10-29), which does not settle the exit gate.
- "Stage 5" wording: whether a return to QA-Needed happens (D-006).
- "Keep QA-Needed and Blocked separate for later classification": meaning not confirmed (D-008).
- Blocked column: kept until the admin confirms otherwise (msg 10). Resolved for now.
- Resolved 2026-10-29 (msg 12, msg 14): removal condition 1 wording (D-061) and closed-completed items moving to Done only when confirmed approved and deployed (D-062).
- Brief-derived rules (goodbounties/rules/leading-rules.md and alignment-changes.md, Allocation rules and Manager brief) are information, not admin rules. Should any of them become standing rules? None moved.
- CLAUDE.md is composed at spawn ("do not edit") and still has copies of the morning-summary and removal sections. .claude-fragments/persona.md is its source. I have not edited either. Who owns them?

## Board changes (found by board runs)
- GoodProtocol#5, #7, #34, #178, #194, #207, #225 were removed by L03TJ3 at 10:44-10:45 UTC on 2026-10-23 (GitHub RemovedFromProjectV2Event; checked live at 13:27 UTC). L03TJ3 is Laurence Weening (msg 132), so these were the admin's own removals, not BountyManager's and not the D-035 script. Closed by sirpy at 10:39:23 UTC, before the removal. Restoring #178 is withdrawn (msg 136, D-054).
- GoodServer#509: moved to Done by Laurence (msg 130), confirmed live at 13:27 UTC. Resolved.
- GoodServer#333 removed 13:32 UTC under msg 130 and clarified msg 134 (D-053). GoodServer#303 and #339 removed 13:47 UTC on admin's instruction (msg 142). Closed by sirpy counts as "worked on" by sirpy, per the admin.
- GoodProtocol#178: restoring it is withdrawn (msg 136, D-054). Not restored.
- GoodServer#55 and #167: closed NOT_PLANNED by sirpy at 11:01 UTC, removed by goodbounties-nanoclaw-agent at 11:05 UTC (msg 14, before the msg 16 rule). The 11:19 delta lists them as OPEN because its baseline was 10:36. Acknowledged in msg 18 (D-034).

## Pending decisions from Laurence
- GoodSDKs#66 (face-verification claim bug): admin said keep where it is (msg 158, 13:58 UTC). Resolved.
- GoodWidget#268 (Citizen Claim test patch, created by L03TJ3 today): admin said keep where it is (msg 158). Resolved.
- GoodWidget#243 (bridging): still open. Native sub-issue GoodWidget#244 (plan, Prepare AI Task, on board, 2 comments) and related GoodWidget#257 (In Progress, edehvictor, 7 comments, bug fixes for PR #251). PR #251 implements #243 and is open, not draft, last updated 2026-10-16. Admin asked why the scan missed the sub-issue (msg 158); the earlier "no comments" reading was wrong for #244 and #257. Admin msg 160 (14:15 UTC): assigned contributor bounty should move to In Progress per confirmed rules. Moved Prepare AI Task -> In Progress (verified live), then reverted to Prepare AI Task on my own error. Admin msg 176: the feature and its plan should be In Progress together. Moved GoodWidget#243 and #244 to In Progress; verified in board snapshot 2026-10-23T1420Z (2 status changes). Rule: leading-rules.md section 5 (In Progress = assignment confirmed, implementation underway).
- GoodProtocol#178 (see above), GoodWidget#246 (D-035).
- 5 PR cards left in To be organized with status not kept: GoodWeb3-Mono#269, #271; GoodWidget#54, #9; GoodSDKs#42 (D-023).
- 6 [Feature]/[PLAN] items in To be organized: GoodProtocol#297, GoodWallet#23, #38, #53, #56, #76. GoodWallet#53 and #56 have the same title (D-020).
- [Feature]/[PLAN] may be removed from the board while the [GoodBounty] is in progress, and tracked again after stage 5. Whether the 6 items above stay until stage 5 (D-022 msg 70).
- 67 open issues and 87 open PRs are still off the board, unplaced (D-021).
- The 19 items moved to Deploy & Verify in D-019 are not listed in memory. Recover from the 2026-10-22 snapshot and confirm.
- The one unnamed Deploy & Verify item moved to Done in D-017.
- GoodWidget#64: moved QA-Needed -> Done at 07:32:49 UTC on 2026-10-22, before msg 26. Unexplained (D-042).
- Member and admin list for focused Slack pings (D-041).
- Accountable lead, next-action owner, next action, blocker and source-link fields: only Status exists on the board. Adding fields needs approval (msg 24 rule about field changes).
- Meaning of "keep QA-Needed and Blocked separate for later classification" (D-008).
- Blocked column: remove after items are moved back to their stage with the label? Needs approval (D-007).
- Stage 07 exit gate: the Manager brief says production deployment and verification are recorded; msg 24 says fully merged into main plus publishing, wallet release and UAT. Not reconciled (D-005).
- "Stage 5" wording: whether a return to QA Needed happens (D-006).
- Morning summary: admin msg 178 (14:21 UTC): one hour after the nightly refresh, daily. Created task morning-summary-9d7f (schedule 0 3 * * *, sends to goodbounties-manager only, no board changes). Times are UTC; admin accepted this (msg 182, 14:22 UTC). Refresh is 02:00 UTC (09:00 GMT+7 in admin's terms). Resolved. Content: important items and what happened since the last summary.

## AI Credits workstream (see [workstream-ai-credits.md](workstream-ai-credits.md))
- GoodWidget#177: merged PR #206 did not close it; status history 2026-10-22 Deploy & Verify move by goodbounties-nanoclaw-agent is unexplained (D-026).
- Whether #205 is the last open piece of #177 (D-026).
- GoodWidget#197/#198 vs #199/#200: duplicates? (D-027).
- Connect tab and "remember download" state (#175 only) vs #177 "Manage unchanged": waiting on blueogin (D-048).
- Workstream item count: 15 found vs 10 stated by Laurence (D-044).
- QA gate for merged PRs #63, #78, #81, #102, #134, #136: no QA evidence (D-044).
- GoodWidget#175 is Done on the board while closed as DUPLICATE. Status meaning to confirm.

## Other open items
- GoodProtocol#225 parent check (D-036) and GoodWeb3-Mono#229: children whose parents were removed. Confirm after the removals above.
- #245 (assigned to edehvictor with handoff comment and PR #249): In Progress or Prepare AI Task? PRs #116, #248, #249, #253, #256 need checking against the board.
- GoodWidget#255 is In Progress; QA issue #263 is open while Copilot PR #256 is still draft (D-039).
- Board total: 220 (msg 104) before the removals; 197 on the 2026-10-23T1119Z run. The full reconciliation (removals and moves since msg 104) is not yet written.
