# GoodBounties working folder (BountyManager)

Local, unpublished. Read-only work product.

- rules/leading-rules.md: documented leading rules (Allocation rules leads for assignment), with sources and last-edited times.
- rules/manager-brief-visualization.png: lifecycle visualization from the Manager brief (Proposed Issue Lifecycle), saved locally for reference.
- rules/alignment-changes.md: proposed document changes, open admin decisions, and authority conflicts.
- Standing rules (single source): /workspace/agent/instructions.prepend.md. Admin clarification history (context only): /workspace/agent/memory/goodbounties/clarifications.md. Decision changelog and topics, with IDs: /workspace/agent/memory/goodbounties/decisions/index.md.
- Source briefs and their IDs: /workspace/agent/memory/goodbounties/briefs.md

## board/ (scripts, all read-only against GitHub)
- refresh.js: board-only refresh of project #5. Each run writes board/snapshots/<UTC stamp>/ with board.json, board.md and delta.md, compared with the previous run (first run compared with snapshot/archive/2026-10-23). Stops on any GraphQL error or count mismatch.
- activity.js: incremental activity for board items. For each of the eight board repos, searches issues and PRs updated since that repo's saved time, reads their timelines (comments, reviews, commits, review requests, cross-references, CI on the PR head), and anchors each to the board item it is on or linked to. Writes board/activity/<UTC stamp>/activity.md and activity.json. Saved time per repo (board/activity/state.json) moves forward only when that repo's read completes; a failed repo keeps its old time and is reported as failed. Also lists linked items not on the board and up to 100 unlinked suggestions (suggestions only). First run reads the last 7 days.
- link.js: joins the decision log to the latest board run. Writes board/links.md (status now vs previous run, per decision).
- lib.js: gql helper (retries). tl.js: timeline selections. stages.js: single stage map (board option name to manager-brief stage 01-08; Blocked as a label).
- board/snapshots/2026-10-23T1119Z/: first board-only run (197 items; 18 removed, 15 status changed).
- board/snapshots/2026-10-23T1327Z/: board-only run after msg 130 (199 items; 0 removed; GoodServer#509 to Done).

## snapshot/archive/ (earlier full scans, moved here; not used by the scripts except the baseline below)
- snapshot/archive/2026-10-23/: full scan from 2026-10-23 (10:36-11:08 UTC). Baseline for board deltas; not repeated. Includes fetch_board.js, scan/ and raw/board_items.json (215 items), which refresh.js and link.js read as the baseline.
- snapshot/archive/2026-10-22/summary.md: full-scan snapshot, key numbers, and evidence readings for the closed-not-Done items and GoodWidget#56.
- snapshot/archive/2026-10-22/scan/analysis.md: full generated tables from the full scan (sections 1-12).
- snapshot/archive/2026-10-22/scan/raw/: full GitHub pull per repo (issues, PRs, comments, timelines).
- snapshot/archive/2026-10-22/scan/history.md: complete event history (all timeline types, incl. board status moves) for the 27 board-vs-repo conflict items. Raw: scan/raw/history/.
- snapshot/archive/2026-10-22/scan/history-board.md: same history for all 170 board items. Raw: scan/raw/history-board/.
- snapshot/archive/2026-10-22/scan/stage-classify.js and stage-classify.json: per-item classification (MOVE / CANNOT / AGREE) against the stage map. stage-breakdown.md is from before the 2026-10-22 clarifications and is stale.
- snapshot/archive/2026-10-22/scan/*.js: full-scan pipeline (scan.js, analyze.js) and history pull (history.js, history-render.js). Read-only.
- snapshot/archive/2026-10-22/raw/ and fetch_*.js: first, open-only pull (superseded).
