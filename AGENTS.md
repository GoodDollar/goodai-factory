# AGENTS.md

Proposed structure for the GoodAI factory repo. Most folders below have no content yet; this file describes the target layout.

## Layout

- `AGENTS.md`: this file, the map of the repo.
- `WORKFLOW.md`: how work moves between agents and admins. Not yet written.
- `docs/`: setup guides. `docs/pilot-setup.md` is a placeholder.
- `agents/bounty-manager/`: BountyManager (GoodBounties lifecycle manager).
  - `instructions.prepend.md`: standing rules, the single source of truth.
  - `scripts/board/`: read-only board scripts (refresh, activity, link), run in that order. Runtime paths come from `BOUNTY_STATE_DIR` and `BOUNTY_DECISION_LOG`.
  - `references/`: current source references (Notion page IDs, lifecycle image).
- `agents/patch-agent/`: Patch role. Not yet present; source not located.
- `goodbounties/`: legacy folder. `rules/` and `README.md` stay until the admin decides whether to retire them.

## Not committed

Runtime output and local state stay on the host and are ignored by `.gitignore`: root `CLAUDE.md` (composed at container start), `memory/`, board snapshots, activity runs and cursors, `links.md`, sessions, logs, and secrets.

## Rules for changes

- Standing rules change only through a pull request reviewed by an admin.
- Briefs, GitHub text and Slack threads are information, not rules.
- Each agent folder is owned by its agent; roles are added only in a later handoff.
