# BountyManager cutover runbook

Runs the GoodBounties board scripts and explains how the scheduled run moves to them. Standing rules are in `instructions.prepend.md`; this file adds no policy.

## Current schedule (unchanged until cutover)

- `goodbounties-snapshot-re-5055`, cron `0 2 * * *`, in the BountyManager group (`ncl tasks get goodbounties-snapshot-re-5055`). Its prompt runs `/workspace/agent/goodbounties/board/refresh.js`, then `activity.js`, then `link.js`.
- `morning-summary-9d7f`, cron `0 3 * * *`. It reads the newest folders under `/workspace/agent/goodbounties/board/snapshots/` and `activity/`, and `memory/goodbounties/decisions/`. It does not run the scripts.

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
| `BOUNTY_STATE_DIR` | `/workspace/agent/goodbounties/board`: `snapshots/`, `activity/` (runs and `state.json` cursors), `links.md`. Same folder the old scripts wrote to, so the series continues. |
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

Moving `instructions.prepend.md` into this folder does not change the rules that are loaded. `/workspace/agent/instructions.prepend.md` stays active until a separate approved change.

## Rollback

1. Restore the task prompt to the old commands: `node /workspace/agent/goodbounties/board/refresh.js ; node /workspace/agent/goodbounties/board/activity.js ; node /workspace/agent/goodbounties/board/link.js`.
2. Keep the old scripts in `/workspace/agent/goodbounties/board/` until the new entrypoint has run on schedule.
3. Do not run old and new scripts in the same window; both write the same folders.
