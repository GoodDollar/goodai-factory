# GoodBounties working folder (BountyManager)

Local, unpublished. Read-only work product.

## rules/
- leading-rules.md: documented leading rules (Allocation rules leads for assignment), with sources and last-edited times.
- alignment-changes.md: proposed document changes, open admin decisions, and authority conflicts.
- manager-brief-visualization.png: not tracked here. It is kept in the live workspace only (the lifecycle visualization from the Manager brief). Stage comments in board/stages.js cite it.

Standing rules (single source): /workspace/agent/instructions.prepend.md. Admin clarification history (context only): /workspace/agent/memory/goodbounties/clarifications.md. Decision changelog and topics: /workspace/agent/memory/goodbounties/decisions/index.md. Source briefs and their IDs: /workspace/agent/memory/goodbounties/briefs.md.

## board/ (scripts, all read-only against GitHub)
- refresh.js: board-only refresh of project #5. Each run writes board/snapshots/<UTC stamp>/ with board.json, board.md and delta.md, compared with the previous snapshot. With no earlier snapshot, every item is reported as added. Stops on any GraphQL error or count mismatch.
- activity.js: incremental activity for board items. For each of the eight board repos, searches issues and PRs updated since that repo's saved time, reads their timelines, and anchors each to the board item it is on or linked to. Writes board/activity/<UTC stamp>/activity.md and activity.json. Saved time per repo (board/activity/state.json) moves forward only when that repo's read completes. Also lists linked items not on the board and up to 100 unlinked suggestions (suggestions only).
- link.js: joins the decision log (memory/goodbounties/decisions/decision-log.md) to the latest board run and the one before it. Writes board/links.md.
- lib.js: gql helper (retries). tl.js: timeline selections. stages.js: stage map (board option name to manager-brief stage 01-08; Blocked is a label).
- The nightly scheduled run executes refresh.js, activity.js and link.js in that order.
- board/snapshots/: the four tracked runs from 2026-10-23 (2026-10-23T1119Z to T1347Z; the first board-only run has 197 items). Later snapshots and board/activity/ exist only in the live workspace and are not tracked here. board/links.md is the tracked copy from the last commit.

## snapshot/archive/ (earlier full scans; read by no script)
- snapshot/archive/2026-10-22/summary.md: full-scan snapshot, key numbers, and evidence readings for the closed-not-Done items and GoodWidget#56. Cited by rules/alignment-changes.md and memory.
- The full-scan raw data and scan pipeline for 2026-10-22 and 2026-10-23 (scan/, raw/, history logs, analysis.md, fetch_*.js) exist only in the live workspace and are not tracked. The 2026-10-23 scan scripts were removed from this repo as superseded by the board/ scripts; they remain in git history at e81a1ec.
