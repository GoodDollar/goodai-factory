---
type: decision-topic
description: Board clean-up and removal decisions made on 2026-10-23 (closed items to Done, removal rule, GoodDAPP removal, parent check), with message IDs and item refs
---

# Board clean-up, 2026-10-23

Decisions in [decision-log.md](decision-log.md). Board deltas for these steps are in goodbounties/board/snapshots/ (delta.md per run).

## Closed-only items to Done (msgs 4-10, 10:46-11:05 UTC)
- D-029 (msg 2): Removed 7 closed "To be organized" items: GoodProtocol#226, #228, #229, #236, #254, #262, #263.
- D-030 (msg 10 rule): Closed-only items with no comment move to Done. Closed items with a relevant closing comment move to Done, with the comment relayed. Unsure = raise.
- D-030 (msg 10 applied): Moved 15 GoodWidget items to Done: #47, #103, #105, #118, #150, #152, #154, #156, #159, #180, #183, #184, #185, #199, #226. GoodWidget#226 was later removed (D-031). Held: #95 and #187.
- D-031 (msg 12): Removed GoodWidget#226 and GoodWidget#95 from the board. Moved GoodWidget#187 to Done. GoodWidget#154 unchanged (already Done; its sub-issue was never closed, per Laurence).

## Removal rule (msgs 14-18)
- D-032 (msg 14, superseded by D-033): Closed, not planned, zero comments -> removed. Applied to GoodServer#55 and #167. Raised, not removed: GoodServer#303, #333, #339. They are still on the board, closed as NOT_PLANNED (see [open-questions.md](open-questions.md)).
- D-033 (msg 16, 11:07 UTC, standing, also in instructions.prepend.md): Completed items move to Done, not removed, even with no comments if related PRs merged. Remove from the board only if the item is not planned or closed without completion, AND (1) GoodBounty-flagged or worked on by blueogin, sirpy, L03TJ3 or thalescb, AND (2) no comments and no linked open PR, AND (3) stale. Unclear = raise.
- D-033 check: GoodServer#55 meets the rule (author and assignee sirpy, created 2019, not planned, no comments, no PR). GoodServer#167 does not meet condition (1) (author serdiukov-o-nordwhale, assignee johnsmith-gooddollar; none of the four named people worked on it).
- D-034 (msg 18, 11:08 UTC): GoodServer#167 stays removed (closed due to staleness). Admin decision.

## GoodDAPP removal (msg 98, 09:24 UTC)
- D-035: Removed 14 GoodDAPP-related items (deleteProjectV2Item, verified by node lookup; board 233 -> 219): GoodProtocolUI#483, #593, #618, #576, #392, #428, #499, #612, #619; GoodWeb3-Mono#203, #225, #229; GoodSDKs#11, #46.
- D-035 kept and flagged for Laurence: GoodWidget#243 (bridging, workstream "Bridging SDK"; mentions GoodDAPP only as origin); GoodSDKs#66 (face-verification claim bug, Prepare AI Task, outside the To-be-organized exemption); GoodProtocol#178 (single reference to GoodDAPP#3312); GoodWidget#246 (only says GoodDAPP never had the feature; not related).
- D-035 kept as GoodID / face-verification in "To be organized": GoodProtocolUI#556, GoodWeb3-Mono#204, GoodProtocolUI#581.
- D-035 conflict: the 2026-10-23 11:19 board run shows GoodProtocol#178 no longer on the board, although the note above says it was kept. No logged decision explains this. See [open-questions.md](open-questions.md).

## Parent check (msg 92, 08:47-09:18 UTC)
- D-036: Across the 48 board issues with a parent, 43 had the parent on the board. The 5 without: GoodWeb3-Mono#229 (parent GoodDAPP#3514) and GoodProtocol#225, #226, #228, #229 (parent GoodProtocol#208). Those children sat in "To be organized".
- D-036 follow-up: GoodWeb3-Mono#229 was removed under D-035. GoodProtocol#226, #228, #229 were removed under D-029. GoodProtocol#225 was removed by L03TJ3 (see D-051).

## Removal under the msg 16 rule, clarified (msgs 130, 134, 13:32 UTC)
- Msg 134 (13:29 UTC) clarified condition 2: no comments after the closing. Older comments do not count.
- Change log (written summary): 2026-10-23 13:32 UTC, GoodServer#333 ("user index by address/mobile/email should be done on user profiles database"), removed from project #5 with deleteProjectV2Item (itemId PVTI_lADOAn88J84BIo_wzhCqai0). Reason: NOT_PLANNED, closed by sirpy 11:01:31 UTC; assignee sirpy (condition 1); no comment after closing (last 2022-08-16; condition 2); no open linked PR; stale (condition 3). Issue not closed, edited or labelled. Board run 2026-10-23T1332Z: 198 items.
- 2026-10-23 13:47 UTC, GoodServer#303 and GoodServer#339 removed from the board (admin msg 142, 13:47 UTC: "obviously they can be removed"). Same reason as #333: NOT_PLANNED, closed by sirpy 11:01 UTC, no comment after closing, no open linked PR, stale. Issues not changed. Board run 2026-10-23T1347Z: 196 items. Also in that run: GoodWidget#268 moved Prepare AI Task -> In Progress (not by us).

## Standing permission for status updates (admin msg 184, 14:35 UTC)
- Admin allows status updates for stale Prepare AI Task items found during the refresh and the following morning summary, when the rule is clear. Only the board Status field. Document each change and notify the admin in plain language. Ask when unsure.
- The refresh task stays read-only. The morning summary task (morning-summary-9d7f) applies the changes and writes the change log.
- Not covered: any other field, assignee, label, comment, or issue state.

## Unexplained GoodProtocol removals (msg 130, 13:27 UTC check)
- D-051: GoodProtocol#5, #7, #34, #178, #194, #207, #225 were removed by L03TJ3 at 10:44:24-10:45:06 UTC (GitHub RemovedFromProjectV2Event). L03TJ3 is Laurence Weening (msg 132). Our removal scripts show goodbounties-nanoclaw-agent as actor, so these were not ours. GoodProtocol#178 was kept under D-035; whether it should return is open.
- D-052 (msg 130, rule check): Closed NOT_PLANNED items left on the board are GoodServer#303, #333, #339 only (comments 1, 3, 1). Condition (2) fails, so they are not removed. All three were closed NOT_PLANNED by sirpy at 11:01 UTC on 2026-10-23. Their only comments are 2021-2022 triage questions ("still relevant?", "close or move to IceBox?"), with one reply by sirpy in 2021 ("put it in backlog", #333). Asked the admin whether "no comments" in condition (2) means no comments at all or no live activity.

## Lesson (msg 100, 09:31 UTC)
- D-037: #157 (GoodWidget, "[DRAFT][PLAN] AI Credits widget: Revoke Operator button") was a left-over sub-issue of closed parent GoodWidget#154. L03TJ3 closed it as COMPLETED at 08:28:55Z with the comment "Based on comment thread in parent, sub-issue should also be closed". Rule: for a left-over sub-issue, read the closed parent's comment thread first. The closure decision is there.
