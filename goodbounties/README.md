# GoodBounties working folder (BountyManager)

Local, unpublished. Read-only work product.

- rules/leading-rules.md: documented leading rules (Allocation rules leads for assignment), with sources and last-edited times.
- rules/manager-brief-visualization.png: lifecycle visualization from the Manager brief (Proposed Issue Lifecycle), saved locally for reference.
- Standing clarifications from the admin: /workspace/agent/memory/goodbounties/clarifications.md (entry point). Decisions by topic, with IDs: /workspace/agent/memory/goodbounties/decisions/index.md.
- board/refresh.js: board-only refresh of project #5 (read-only). Each run writes board/snapshots/<UTC stamp>/ with board.json, board.md and delta.md, compared with the previous run (first run compared with snapshot/2026-10-23). Stops on any GraphQL error or count mismatch.
- board/link.js: joins the decision log to the latest board run. Writes board/links.md (status now vs previous run, per decision).
- board/snapshots/2026-10-23T1119Z/: first board-only run (197 items; 18 removed, 15 status changed).
- board/snapshots/2026-10-23T1327Z/: board-only run after msg 130 (199 items; 0 removed; GoodServer#509 to Done).
- snapshot/2026-10-23/: full scan from 2026-10-23 (10:36-11:08 UTC). Baseline for board deltas; not repeated. Includes fetch_board.js, scan/stages.js and raw/board_items.json (215 items).
- rules/alignment-changes.md: proposed document changes, open admin decisions, and authority conflicts.
- snapshot/2026-10-22/summary.md: full-scan snapshot, key numbers, and evidence readings for the closed-not-Done items and GoodWidget#56.
- snapshot/2026-10-22/scan/analysis.md: full generated tables from the full scan (sections 1-12).
- snapshot/2026-10-22/scan/raw/: full GitHub pull per repo (issues, PRs, comments, timelines).
- snapshot/2026-10-22/scan/history.md: complete event history (all timeline types, incl. board status moves) for the 27 board-vs-repo conflict items. Raw: scan/raw/history/.
- snapshot/2026-10-22/scan/history-board.md: same history for all 170 board items. Raw: scan/raw/history-board/.
- snapshot/2026-10-22/scan/stages.js: single stage map (board option name to manager-brief stage 01-08; Blocked as a label). Used by the scripts below.
- snapshot/2026-10-22/scan/stage-classify.js and stage-classify.json: per-item classification (MOVE / CANNOT / AGREE) against the stage map. stage-breakdown.md is from before the 2026-10-22 clarifications and is stale.
- snapshot/2026-10-22/scan/*.js: full-scan pipeline (lib.js, tl.js, scan.js, analyze.js) and history pull (history.js, history-render.js). Read-only.
- snapshot/2026-10-22/raw/ and fetch_*.js: first, open-only pull (superseded).

Source briefs and their IDs: /workspace/agent/memory/goodbounties/briefs.md
