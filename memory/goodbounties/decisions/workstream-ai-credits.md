---
type: decision-topic
description: AI Credits workstreams in GoodWidget (onboarding #177 family, widget items, #175 duplicate), with items, status and open questions from 2026-10-22 and 2026-10-23
---

# Workstream: AI Credits (GoodWidget)

Decisions in [decision-log.md](decision-log.md). Source of truth is live GitHub; item states below are as recorded at the message time.

## Order (msg 74, 2026-10-23 07:40 UTC)
- D-024: Workstream order accepted: AI Credits onboarding; AI Credits widget (10 items per Laurence; 15 found, see D-044); Chart components; Superfluid campaign widget; Governance widget; Bridging SDK; QA Needed items; AI PRs ready for review and drafts. One workstream at a time.

## Onboarding: GoodWidget#177 (parent) and sub-issues
- D-025 (msg 74): #177 moved to In Progress. GitHub actor on the move: L03TJ3 (07:36:44Z, 2026-10-23). Laurence's message says he moved it; that the GitHub actor is his account is an inference, not confirmed.
- D-043 (msg 96, 09:20 UTC): blueogin assigned to GoodWidget#177 and confirmed as current lead. Live: assignees = [blueogin]. Accountable person for the 1-week check (D-041) is blueogin.
- Sub-issues (per msg 74 and live check): GoodWidget#183, #184, #185, #187, #199 closed; #205 open (no PR, no checkboxes; Storybook QA). Closing PRs: #183 via PR #188 into feat/ai-credits/redesign (not main; earlier draft said main, corrected); #184 via #192, #185 via #202, #187 via #204, #199 via #200, all into main.
- D-026 (msg 74): PR #206 (into main, merged, body "Closes #177") did not close #177. No close or reopen event in the timeline. Unexplained.
- D-026: Status history of #177: Prepare AI Task 2026-08-18 (automation); Deploy & Verify 2026-10-22 09:24:12Z by goodbounties-nanoclaw-agent (not attributed to BountyManager in memory; unexplained); In Progress 2026-10-23 07:36:44Z by L03TJ3.
- D-026: Open: whether #205 is the last open piece of #177.

## Duplicates
- D-027 (msg 74): GoodWidget#197 (open, Prepare AI Task, assignee blueogin) has the same title as closed #199. #198 (open into main, "Add AntSeed VPR/Desktop download step to AI Credits Setup onboarding") vs #200 (merged, closed #199, "Add Download AntSeed as first Setup onboarding step"). Likely duplicates, not verified against diffs. Admin decision; no action taken.
- D-031 (msgs 86-90): GoodWidget#175 closed as DUPLICATE of #177 (admin-authorized, msg 88; closed by BountyManager with stateReason DUPLICATE plus a comment, because the API has no markIssueAsDuplicate). MarkedAsDuplicateEvent on #177 (actor sirpy, 2026-08-19 11:10:27Z, canonical #177, duplicate #180) verifies the link. #175 had one sub-issue, #180 (closed as DUPLICATE). Board status for #175 is Done.
- D-031: A comment pinging blueogin was posted on #177 (https://github.com/GoodDollar/GoodWidget/issues/177#issuecomment-6360748993). It asks whether the Connect tab and "remember download" state are still needed, and whether Manage stays locked or unchanged. A first comment was misplaced on #175 and deleted the same minute.
- Method used for the #175/#177 analysis (msg 86): parent and sub-issue bodies first; timeline events deduplicated by linked item; each requirement compared as covered, changed, missing or uncertain; PR patches read only when unresolved; compact records kept with source links and timestamps.
- Covered by #177 and its children: Setup tab and 3 steps, signer-key modal, renames, authorize copy, guidance card, step gating (#205, open), tagline (#206, merged), Storybook QA (#205). Missing from #177: Connect tab and "remember download" state (#175 only).
- D-031 open conflict: #175 locks Manage and Connect until connected; #177 and #183 say Manage is unchanged. #155 does not carry the Connect tab. Inference: #177 supersedes the #175 tab design (not verified via createdAt). Waiting on blueogin.

## Left-over and status notes
- D-037 (msg 100): GoodWidget#157 closed as COMPLETED by L03TJ3 (see [board-cleanup-2026-10-23.md](board-cleanup-2026-10-23.md)).
- Parent check (msg 92): all sub-issues of #177 and #175 have their parent on the board.

## Widget items (msg 82, 07:44 UTC)
- D-044 (msg 82): 15 open GoodWidget items on the board in scope. Laurence said 10; to be confirmed. Excludes onboarding (#177 family), dashboard/analytics, and GoodWallet/bridging.
- Open, with merged PR into main: #62 (QA Needed; PR #63), #74 (QA Needed; PR #78), #79 (QA Needed; PR #81), #100 (Deploy & Verify; PR #102), #123 (Deploy & Verify; PR #136), #133 (Deploy & Verify; PR #134).
- Open, no linked PR: #61 (QA Needed, assignee blueogin), #120, #124, #132, #155, #157 (closed since, see above), #158, #160, #175 (Prepare AI Task at the time; now closed as duplicate).
- QA evidence: no "QA Report", "QA Retest" or "QA Bounty" comment in the last 50 comments on PRs #63, #78, #81, #102, #134, #136. PR #63 has 4 changes-requested reviews.
- Board vs evidence: #74, #79, #62 sit in QA Needed with merged PRs. Per the msg 58 rule they may belong in Deploy & Verify, but the QA gate is not evidenced. Not moved.
- D-045 origin of QA Needed (msg 84; not moved by BountyManager): #61 and #62 -> QA-Needed 2026-07-08 by L03TJ3; #79 -> QA-Needed 2026-07-20 by L03TJ3; #74 -> Blocked 2026-07-28, then QA-Needed 2026-07-28, both by L03TJ3.

## Other workstream items named in this topic
- GoodWidget#243 (Bridging, pheobeayo, Prepare AI Task) and GoodSDKs#68 (bridging-sdk not published to npm; blocks #243): pending Laurence's decision (D-035).
- GoodSDKs#66 (face-verification claim bug): pending (D-035).
