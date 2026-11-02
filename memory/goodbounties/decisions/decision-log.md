---
type: decision-log
description: Changelog of GoodBounties decisions and rule changes from Laurence's clarifications, with message ID, time, item refs and the topic file for reasoning. Standing rules are in instructions.prepend.md. Machine-read by goodbounties/board/link.js.
---

# Decision log (changelog)

A changelog of decisions and rule changes, one row per decision, for reference and reasoning. It does not hold the current rules: those are in /workspace/agent/instructions.prepend.md, the single source. Item refs use repo short name and number (GoodWidget#177). Times are UTC. "Refs" are the board items the decision concerns; link.js joins them to the latest board snapshot. Topic files are in this folder.

| ID | Msg | Time (UTC) | Decision | Refs | File |
|---|---|---|---|---|---|
| D-002 | 22 | 2026-10-22 07:12 | GoodWidget#56 closed by Laurence (read-only check) | GoodWidget#56 | board-changes-2026-10-22.md |
| D-003 | 24 | 2026-10-22 07:26 | A merge is maintainer sign-off; contributor PR merges into AI PR, AI PR merges into main | | rules-lifecycle.md |
| D-004 | 24, 30 | 2026-10-22 07:26-07:45 | Stage 06 Prepare for Deployment scope and feedback loop | | rules-lifecycle.md |
| D-005 | 24, 30 | 2026-10-22 07:26-07:45 | Stage 07 Deploy & Verify scope (main to staging or production, UAT) | | rules-lifecycle.md |
| D-006 | 24 | 2026-10-22 07:26 | AI prepare task stays in stage 01 until a contributor bounty is put out; stage 5 meaning not confirmed | | rules-lifecycle.md |
| D-007 | 24, 30 | 2026-10-22 07:26-07:45 | Blocked is a label, not a stage; Blocked column kept, no moves | | rules-lifecycle.md |
| D-008 | 22, 24 | 2026-10-22 07:13-07:26 | QA-Needed items stay flagged; QA-Needed and Blocked kept separate | | rules-lifecycle.md |
| D-009 | 22 | 2026-10-22 07:13 | Deployments governed by merges into main or master; dev excluded except GoodWidget storybook and standalone widget pages | | rules-lifecycle.md |
| D-010 | 30 | 2026-10-22 07:45 | main/master is dev in most setups | | rules-lifecycle.md |
| D-011 | 24 | 2026-10-22 07:26 | Scope: do not verify deployment yet; do not read #goodbounties-lead | | rules-lifecycle.md |
| D-012 | 32-34 | 2026-10-22 08:06-08:12 | Accountable lead = [Feature] assignee; stage 06 lead defaults to L03TJ3 | | rules-lifecycle.md |
| D-013 | 32-34 | 2026-10-22 08:06-08:12 | Title prefixes normalized for matching, not rewritten; unprefixed internal heuristic | | rules-lifecycle.md |
| D-014 | 36 | 2026-10-22 08:19 | QA report and QA bounty comment formats; Copilot items default to stage 01; review events | | rules-lifecycle.md |
| D-015 | 48, 52 | 2026-10-22 08:19-09:06 | Applicant screening: flag, do not decide | | applicant-screening-and-payments.md |
| D-016 | 40-46 | 2026-10-22 08:19-09:06 | Stage 01 chain; [Draft] removal is spec approval; stage 02 when ready for applications | | rules-lifecycle.md |
| D-017 | 26 | 2026-10-22 07:34 | One Deploy & Verify item moved to Done (unnamed, to confirm); goodbounties-manager repo created | | board-changes-2026-10-22.md |
| D-018 | 54 | 2026-10-22 09:11 | Status renames (ids kept); 3 items moved to Prepare for Deployment | GoodWidget#80, GoodWidget#109, GoodWidget#122 | board-changes-2026-10-22.md |
| D-019 | 58 | 2026-10-22 09:23 | 19 items moved to Deploy & Verify (full list not in memory) | GoodWidget#76 | board-changes-2026-10-22.md |
| D-020 | 62 | 2026-10-22 09:40 | "To be organized" added; 15 off-board items placed | GoodProtocol#297, GoodWallet#23, GoodWallet#38, GoodWallet#53, GoodWallet#56, GoodWallet#76 | board-changes-2026-10-22.md |
| D-021 | 64 | 2026-10-22 09:47 | 14 more open issues placed; 67 remain off board; 1 PR placed | GoodCollective#315 | board-changes-2026-10-22.md |
| D-022 | 66-70 | 2026-10-22 09:48-09:52 | Board is issues-only; PRs linked via issue; remaining 32 open issues placed; GoodServer#532 deleted | GoodServer#532 | board-changes-2026-10-22.md |
| D-023 | 72 | 2026-10-22 09:59 | PR cards removed when linked issue on board; 5 PR cards moved to To be organized | GoodWeb3-Mono#269, GoodWeb3-Mono#271, GoodWidget#54, GoodWidget#9, GoodSDKs#42 | board-changes-2026-10-22.md |
| D-024 | 74 | 2026-10-23 07:40 | Workstream order accepted; one workstream at a time | GoodWidget#177 | workstream-ai-credits.md |
| D-025 | 74 | 2026-10-23 07:40 | GoodWidget#177 moved to In Progress | GoodWidget#177 | workstream-ai-credits.md |
| D-026 | 74 | 2026-10-23 07:42 | PR #206 ("Closes #177") did not close #177; #177 status history unexplained | GoodWidget#177, GoodWidget#206 | workstream-ai-credits.md |
| D-027 | 74 | 2026-10-23 07:40 | GoodWidget#197/#198 vs #199/#200: likely duplicates, not verified | GoodWidget#197, GoodWidget#198, GoodWidget#199, GoodWidget#200 | workstream-ai-credits.md |
| D-028 | 76 | 2026-10-23 07:42 | Live GitHub is source of truth; local snapshot kept up to date | | rules-lifecycle.md |
| D-029 | 2 | 2026-10-23 10:46 | 7 closed "To be organized" GoodProtocol items removed | GoodProtocol#226, GoodProtocol#228, GoodProtocol#229, GoodProtocol#236, GoodProtocol#254, GoodProtocol#262, GoodProtocol#263 | board-cleanup-2026-10-23.md |
| D-030 | 4, 10 | 2026-10-23 10:46-11:05 | Closed-only items to Done; 15 GoodWidget items moved to Done; #95 and #187 held | GoodWidget#47, GoodWidget#103, GoodWidget#105, GoodWidget#118, GoodWidget#150, GoodWidget#152, GoodWidget#154, GoodWidget#156, GoodWidget#159, GoodWidget#180, GoodWidget#183, GoodWidget#184, GoodWidget#185, GoodWidget#199 | board-cleanup-2026-10-23.md |
| D-031 | 12 | 2026-10-23 10:50 | GoodWidget#226 and #95 removed; #187 moved to Done; #154 unchanged | GoodWidget#226, GoodWidget#95, GoodWidget#187, GoodWidget#154 | board-cleanup-2026-10-23.md |
| D-032 | 14 | 2026-10-23 11:00 | Removal rule (superseded by D-033); GoodServer#55 and #167 removed; #303, #333, #339 raised | GoodServer#55, GoodServer#167, GoodServer#303, GoodServer#333, GoodServer#339 | board-cleanup-2026-10-23.md |
| D-033 | 16 | 2026-10-23 11:07 | Standing removal rule: completed items go to Done; removal only if not planned or closed without completion and conditions 1-3 hold | GoodServer#55, GoodServer#167 | board-cleanup-2026-10-23.md |
| D-034 | 18 | 2026-10-23 11:08 | GoodServer#167 stays removed (stale) | GoodServer#167 | board-cleanup-2026-10-23.md |
| D-035 | 98 | 2026-10-23 09:24 | 14 GoodDAPP-related items removed; GoodWidget#243, GoodSDKs#66, GoodProtocol#178, GoodWidget#246 kept and flagged; GoodID items kept | GoodProtocolUI#483, GoodProtocolUI#593, GoodProtocolUI#618, GoodProtocolUI#576, GoodProtocolUI#392, GoodProtocolUI#428, GoodProtocolUI#499, GoodProtocolUI#612, GoodProtocolUI#619, GoodWeb3-Mono#203, GoodWeb3-Mono#225, GoodWeb3-Mono#229, GoodSDKs#11, GoodSDKs#46, GoodWidget#243, GoodSDKs#66, GoodProtocol#178, GoodWidget#246, GoodProtocolUI#556, GoodWeb3-Mono#204, GoodProtocolUI#581 | board-cleanup-2026-10-23.md |
| D-036 | 92 | 2026-10-23 08:47-09:18 | Parent check: 43 of 48 children have parent on board; 5 do not | GoodWeb3-Mono#229, GoodProtocol#225, GoodProtocol#226, GoodProtocol#228, GoodProtocol#229, GoodProtocol#208 | board-cleanup-2026-10-23.md |
| D-037 | 100 | 2026-10-23 09:31 | #157 left-over sub-issue closed; read closed parent's thread first | GoodWidget#157, GoodWidget#154 | board-cleanup-2026-10-23.md |
| D-038 | 102-104 | 2026-10-23 09:41-09:42 | Live counts recorded; Done = closed items | | stage-review-2026-10-23.md |
| D-039 | 106, 110 | 2026-10-23 10:17-10:27 | Stage conclusions: #267 and #264 stage 01; #252 stage 01 under #250; #255 stage 03 (moved) | GoodWidget#267, GoodWidget#264, GoodWidget#252, GoodWidget#250, GoodWidget#255 | stage-review-2026-10-23.md |
| D-040 | 110 | 2026-10-23 10:27 | PR #259 closed because work was not assigned; rule in Notion | GoodWidget#259, GoodWidget#255 | stage-review-2026-10-23.md |
| D-041 | 94 | 2026-10-23 09:18 | Parent rule: parent stays In Progress; 1-week check; accountable = parent assignee; Slack ping | | rules-lifecycle.md |
| D-042 | 28 | 2026-10-22 07:38 | Board rules accepted; Prepare for Deployment option added; GoodWidget#64 stays local | GoodWidget#64 | board-changes-2026-10-22.md |
| D-043 | 96 | 2026-10-23 09:20 | blueogin assigned to and confirmed as lead of GoodWidget#177 | GoodWidget#177 | workstream-ai-credits.md |
| D-044 | 82 | 2026-10-23 07:44 | AI Credits widget workstream: open items, merged PRs, no QA evidence; not moved | GoodWidget#61, GoodWidget#62, GoodWidget#74, GoodWidget#79, GoodWidget#100, GoodWidget#120, GoodWidget#123, GoodWidget#124, GoodWidget#132, GoodWidget#133, GoodWidget#155, GoodWidget#158, GoodWidget#160 | workstream-ai-credits.md |
| D-045 | 84 | 2026-10-23 | Origin of QA Needed on #61, #62, #74, #79 (set by L03TJ3; not moved by BountyManager) | GoodWidget#61, GoodWidget#62, GoodWidget#74, GoodWidget#79 | workstream-ai-credits.md |
| D-046 | 50 | 2026-10-22 | Payments docs stale; Gardens payment process; repeated unsolicited PRs go to maintainers | | applicant-screening-and-payments.md |
| D-047 | 116-128 | 2026-10-23 10:42-11:17 | Snapshot method: board-only deltas; items that leave the board shown as removed; clarifications linked to items | | snapshot-method.md |
| D-049 | 30 | 2026-10-22 07:45 | Board data must be fetchable in full; GraphQL preferred; working-file board reference updated to Notion briefs and clarifications | | rules-lifecycle.md |
| D-050 | 36 | 2026-10-22 08:19 | QA report and QA bounty comment headings; UAT references tracked in Notion and requested at stage 07 | | rules-lifecycle.md |
| D-048 | 86-90 | 2026-10-23 08:24 | GoodWidget#175 closed as DUPLICATE of #177; comment pinging blueogin on #177 | GoodWidget#175, GoodWidget#177, GoodWidget#180 | workstream-ai-credits.md |
| D-051 | 130 | 2026-10-23 13:27 | Cause of 7 GoodProtocol items leaving the board: removed by L03TJ3 (Laurence Weening, msg 132) at 10:44-10:45 UTC (GitHub RemovedFromProjectV2Event), not by BountyManager; GoodServer#509 confirmed Done live | GoodProtocol#5, GoodProtocol#7, GoodProtocol#34, GoodProtocol#178, GoodProtocol#194, GoodProtocol#207, GoodProtocol#225, GoodServer#509 | board-cleanup-2026-10-23.md |
| D-052 | 130 | 2026-10-23 13:27 | Rule check: closed NOT_PLANNED items left on board are GoodServer#303, #333, #339; asked admin | GoodServer#303, GoodServer#333, GoodServer#339 | board-cleanup-2026-10-23.md |
| D-053 | 134 (on 130) | 2026-10-23 13:32 | Condition 2 means no comments after closing; older comments do not count. GoodServer#333 meets all three conditions and was removed from project #5 (issue not changed). GoodServer#303 and #339 removed 13:47 on admin msg 142 (sirpy's closing counts as working on it) | GoodServer#333, GoodServer#303, GoodServer#339 | board-cleanup-2026-10-23.md |
| D-055 | 146 | 2026-10-23 13:52 | Board scripts, decision notes and board snapshots pushed to goodbounties-manager (commit b0d9fbb). Scheduled snapshot switched to board-only refresh, daily 02:00 UTC. Morning summary time: open | | board-cleanup-2026-10-23.md |
| D-056 | 162, 164, 176 | 2026-10-23 14:17 | Stage rule: once the [GoodBounty] is assigned, the [Feature] and its [Plan] move to In Progress together; the [Feature] assignee is accountable, not the trigger. Applied to GoodWidget#243 and #244 | GoodWidget#243, GoodWidget#244, GoodWidget#257 | rules-lifecycle.md |
| D-057 | 8 | 2026-10-29 05:30 | Standing rules made a single source in instructions.prepend.md; this log is a changelog. Rule text removed from the board playbook and clarifications; confirmed lifecycle, QA and applicant-screening rules added to instructions.prepend.md; unconfirmed items kept in open-questions | | instructions.prepend.md |
| D-058 | 10 | 2026-10-29 05:44 | Blocked column kept until admin confirms otherwise; Done = current workstream and requested items finalized, follow-ups tracked separately; main treated as dev | | instructions.prepend.md |
| D-059 | 16 (as cited; 2026-10-28, message not in saved transcripts) | 2026-10-28 | Storybook-related items may be moved; other decisions wait for the next morning summary. Applied to GoodWidget#250 and #252 (Prepare AI Task to In Progress). Not a standing rule; the cited message number clashes with the 2026-10-23 removal rule (msg 16) | GoodWidget#250, GoodWidget#252, GoodWidget#264 | board-changes-2026-10-28.md |
| D-060 | 12 | 2026-10-29 05:55 | Standing rules must not be about particular items. They must enable: efficient navigation and linking of repos, issues and PRs; efficient board reading; clear next steps and who decides; plain-language status context. Added to instructions.prepend.md | | instructions.prepend.md |
| D-061 | 12 | 2026-10-29 05:55 | Removal rule, condition 1: for named people, no context on their work, or a clear comment such as "not fixing" or "stale", counts as met. Confirmed in msg 14 | | instructions.prepend.md |
| D-062 | 14 | 2026-10-29 05:57 | Closed-completed items move to Done when closed because related PRs were merged and the work is confirmed approved and deployed. Otherwise ask | | instructions.prepend.md |
| D-063 | 16 | 2026-10-29 06:01 | Summaries and status updates: plain language, no technical detail, enough context that the reader need not open GitHub, state understood from live data (snapshots only for local surfacing). Added to the reporting style in instructions.prepend.md | | instructions.prepend.md |
| D-054 | 136 (on 132, 130) | 2026-10-23 13:31 | GoodProtocol#178: closed NOT_PLANNED by sirpy 10:39:23 UTC, removed by L03TJ3 (Laurence) 10:44:44 UTC; no comment after closing. Question on restoring withdrawn | GoodProtocol#178 | board-cleanup-2026-10-23.md |
| D-065 | 8 | 2026-11-02 06:17 | Status format accepted: four lines per item (what it is, where it stands checked live, what it waits on, last decision and by whom). Use it for status requests and in the morning summary. Before any status update, verify live state against timeline events, comments and activity. Added to the reporting standard in instructions.prepend.md once the container restarts | | instructions.prepend.md |
| D-066 | 18 | 2026-11-02 06:50 | GoodWidget#147 moved Prepare AI Task to Done (admin: "should be moved to done"). Live check first: closed completed by thalescb 30 Oct, comment says delivered in GoodWidget#148 (merged 21 Aug). Read back: Done. Same session, a wrong item ID set GoodWidget#190 to Done; reverted to Prepare AI Task and read back. #190 was not changed otherwise | GoodWidget#147, GoodWidget#190 | decision-log.md |
| D-064 | 2 | 2026-10-30 09:05 | GoodWidget#177 moved In Progress to Done (admin: yes). GoodWeb3-Mono#279 added to project #5 at To be organized. Comment posted on GoodWidget#137 pinging blueogin for expected status | GoodWidget#177, GoodWeb3-Mono#279, GoodWidget#137 | board-changes-2026-10-30.md |
