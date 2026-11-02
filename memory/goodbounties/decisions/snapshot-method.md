---
type: decision-topic
description: How GoodBounties board snapshots are taken (board-only, delta-based, removed items shown as removed) and how clarifications link to board items
---

# Snapshot method and linking

Decision D-047 (msgs 116-128, 2026-10-23 10:42-11:17 UTC). Decisions in [decision-log.md](decision-log.md).

## Decision
- Snapshots cover only what is on project #5 now (board items), not a repo scan. Repo scans were slow and re-surfaced concluded items.
- Each run compares with the previous run and writes a delta. Items that leave the board are shown as removed, with their last status. They are not dropped silently (msg 122 question; planned as "show as removed").
- The 2026-10-23 full scan (goodbounties/snapshot/archive/2026-10-23/) stays as the baseline for the first board run.
- A partial GraphQL result stops the run. Nothing is written for partial data.

## Where
- goodbounties/board/refresh.js: board fetch, board.json, board.md, delta.md per run in goodbounties/board/snapshots/<UTC stamp>/.
- goodbounties/board/link.js: joins the decision log (this folder) to the latest board snapshot. Writes goodbounties/board/links.md.
- Read-only against GitHub. No comments, labels, status changes or assignments.

## Linking clarifications to the board
- Each decision has an ID (D-nnn), the Slack message number and time, and explicit item refs in the decision log.
- link.js reads the log and the board, and shows for each decision: current status and state of each ref, its status at the previous run, and whether it changed since the decision.
- Items that are in a decision but not on the board show as "not on board" (for example, removed items).
- This gives a backlog of decisions and the board state they relate to. It does not decide anything.

## Known gaps
- Scheduled task "goodbounties snapshot refresh" (02:00 UTC daily) still runs the older full-scan approach. Not changed yet; needs Laurence's go-ahead.
- refresh.js and link.js are not pushed to goodbounties-manager. Push needs confirmation.
