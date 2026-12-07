# BountyManager

Runbook and source map for the BountyManager agent. Role and standing rules are in the files listed below; this file adds no policy.

## Sources for this agent

- `instructions.prepend.md`: role, limits and standing rules. This is the runtime copy source. The container loads `/workspace/agent/instructions.prepend.md`, not the copy in this folder. The two must stay identical until a reviewed change is approved.
- `leading-rules.md`: assignment, tiers, board states, review and QA rules, with open admin decisions.
- `references/sources.md`: Notion brief IDs and last-edited times, and the reference image. Briefs are information, not rules.
- `scripts/board/`: board snapshot, activity and link scripts.

## Current schedule (until cutover)

- `goodbounties-snapshot-re-5055`, cron `0 2 * * *`, in the BountyManager group. Check with `ncl tasks get goodbounties-snapshot-re-5055`. Its prompt runs the pre-migration scripts: `/workspace/agent/goodbounties/board/refresh.js`, then `activity.js`, then `link.js`.
- `morning-summary-9d7f`, cron `0 3 * * *`. It reads the newest snapshot and activity folders and the decision log. It does not run the scripts.

## New entrypoint

Run from a checkout of merged main, one run at a time, in this order:

```
export BOUNTY_STATE_DIR=/workspace/agent/goodbounties/board
export BOUNTY_DECISION_LOG=/workspace/agent/memory/goodbounties/decisions/decision-log.md
node agents/bounty-manager/scripts/board/refresh.js
node agents/bounty-manager/scripts/board/activity.js
node agents/bounty-manager/scripts/board/link.js
```

Both variables are required by every script, including `refresh.js`. A missing or relative value stops the run.

## What the variables map to

| Variable | Existing local state |
|---|---|
| `BOUNTY_STATE_DIR` | `/workspace/agent/goodbounties/board`: `snapshots/`, `activity/` (runs and `state.json` cursors), `links.md`. The state folder keeps its existing location so the series continues. |
| `BOUNTY_DECISION_LOG` | `/workspace/agent/memory/goodbounties/decisions/decision-log.md` |

Runtime state is not in Git. A fresh checkout is not runnable until these variables point at existing state. An empty state directory gives an empty baseline, which is not a pass.

## Checks after a run

- `refresh.js`: writes a new snapshot folder against the previous one. With no previous snapshot the baseline is empty, which is not a pass.
- `activity.js`: every repository reads as complete. Cursors move only for completed repositories.
- `link.js`: the number of decision rows parsed matches the decision log.

## Cutover (merging does not do this)

1. Admin approves changing the prompt of `goodbounties-snapshot-re-5055` to the new entrypoint above.
2. Check out merged main on the host.
3. Update the task prompt with the two exports and the new script paths.
4. Run the task once (`ncl tasks run goodbounties-snapshot-re-5055`) and check the checks above.
5. Confirm the next 02:00 run completes.
6. Reconcile `instructions.prepend.md` in this folder with the loaded copy, if the admin has approved changes.

## Rollback

1. Restore the task prompt to the pre-migration commands: `node /workspace/agent/goodbounties/board/refresh.js ; node /workspace/agent/goodbounties/board/activity.js ; node /workspace/agent/goodbounties/board/link.js`.
2. Keep the pre-migration scripts in `/workspace/agent/goodbounties/board/` until the new entrypoint has run on schedule.
3. Do not run old and new scripts in the same window; both write the same state folder.
