---
type: how-to
description: Mechanics for reading and changing the GoodBounties board (project #5) - commands, IDs, how to trace an item, stage map. Standing rules are in instructions.prepend.md, not here. Read first in any board session.
---

# GoodBounties board playbook

Standing rules (what may change, reporting style, stage rules, removal rule): /workspace/agent/instructions.prepend.md. This file only covers how to do the work. Admin: Laurence Weening (GitHub L03TJ3). Decision history: [decisions/decision-log.md](decisions/decision-log.md). Open items: [decisions/open-questions.md](decisions/open-questions.md).

## 0. Tools
- GitHub tools (mcp__github__*): read one issue or PR in full (body, state, assignees, comments), list PRs, search. Use these to trace items (section 2).
- The GitHub tools do not show Projects v2 fields. Board access exists through the gql helper below. Do not tell the admin you have no board access without trying these first.
- Board reads, whole board: `node /workspace/agent/goodbounties/board/refresh.js` (read-only; writes a new snapshot folder). Then read the newest folder under goodbounties/board/snapshots/: board.json (one entry per item with key, itemId, status, state, stateReason, assignees, labels, parent, links, comments) and delta.md (what changed since the last run).
- Board reads, one item: the gql helper in goodbounties/board/lib.js. It is synchronous (`const r = gql(query, vars)`, no .then). Example, read an item's Status:
  `node -e 'const {gql}=require("/workspace/agent/goodbounties/board/lib.js"); const r=gql("query($i:ID!){node(id:$i){... on ProjectV2Item{fieldValues(first:30){nodes{... on ProjectV2ItemFieldSingleSelectValue{name field{... on ProjectV2SingleSelectField{name}}}}}}}}",{i:"<itemId from board.json>"}); console.log(r.data.node.fieldValues.nodes.find(x=>x.field&&x.field.name==="Status").name)'`
- Board writes (Status only, when the standing rules allow it): the same helper with the mutation updateProjectV2ItemFieldValue, project PVT_kwDOAn88J84BIo_w, Status field PVTSSF_lADOAn88J84BIo_wzg5CqUY, singleSelectOptionId from section 1. Always read the Status back afterwards, and log the change in the decisions/ change log.
- Scheduled tasks: `ncl tasks list` shows the nightly refresh and the morning summary. A non-zero FAILED count means a run did not finish; check `ncl tasks get <id>` for the run log.
- Scheduled runs (refresh and morning summary) show in `ncl tasks list`. A failed run shows in the FAILED column and the run log.

## 1. Board facts
- Live GitHub is the source of truth. Local snapshots are for comparison only.
- Board: GoodDollar org project #5, node id PVT_kwDOAn88J84BIo_w. Status field PVTSSF_lADOAn88J84BIo_wzg5CqUY.
- Status option ids: Prepare AI Task 48c04a10, Ready-For-Assignment f75ad846, In Progress 47fc9ee4, In Review 2bec2712, QA-Needed ef954b50, Deploy and Verify 98236657, Done 2f269478, Blocked 520282d5, To be organized 5f8784c6.
- Nightly refresh: goodbounties/board/refresh.js, read-only, writes goodbounties/board/snapshots/<stamp>/ (board.json, board.md, delta.md). Then activity.js, which writes goodbounties/board/activity/<stamp>/activity.md (activity on board items and their linked PRs/issues, with evidence links; saved time per repo in board/activity/state.json). Then link.js, which joins the decision log to the latest snapshot (output goodbounties/board/links.md). The morning summary runs one hour after the refresh.
- Reward text: a dot is a thousands separator. "200.000G$" means 200,000 G$ (admin correction, 2026-10-29).
- Board access check: query organization GoodDollar, projectV2 number 5, items totalCount with the gql helper (expect about 196-220), or run refresh.js. If a fresh session says it has no board access, it is wrong: run that check first.

## 2. Tracing an item before judging it
A GitHub issue's body and its title alone are not enough. Before saying an item has no activity, check:
- Sub-issues and parent links, including "Links back to", "Related:" and "Parent" references in the body and comments.
- Linked PRs (PRs that reference the issue, and timeline cross-references).
- Comments, including the closing comment on a closed parent. For a left-over sub-issue of a closed parent, read the parent's comment thread first; the closure decision is there (D-037).
- Assignees, labels and the timeline (status moves, who moved what).
The 2026-10-22 pull missed GoodWidget#244 and #257 for #243 because of this. The admin called the earlier reading "too lazy" (msg 158).

## 3. Stage map (names only; rules are in instructions.prepend.md)
- Stage 01 Prepare AI Task: spec, plan, first AI pass.
- Stage 02 Ready for Assignment: maintainer approval given; available for pickup.
- Stage 03 In Progress: assignment confirmed; implementation underway.
- Stage 04 In Review, stage 05 QA-Needed, stage 07 Deploy and Verify, Done. Stage 06 Prepare for Deployment and the stage 07 exit gate are not reconciled yet (decisions/open-questions.md).
- Scripts use goodbounties/board/stages.js as the single stage map.

## 4. Board change log
Every Status change (item, what it is about, repo, date, reason, from-to) goes in the change log in decisions/, and is reported to the admin in plain language. Writing and reporting style: instructions.prepend.md.

## 5. Open admin decisions
See decisions/open-questions.md before acting on any item listed there.
