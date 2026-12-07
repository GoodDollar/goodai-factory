# BountyCoder handoff (from the Bounty Lead)

Not yet picked up. This is a pending request for whoever configures BountyCoder, not an instruction file. When BountyCoder's own instructions are written in this folder, move what is still valid there and delete this file.

## What the Lead does today
- Sends BountyCoder work only from the workstream's own Slack thread in #goodbounties-lead, with `[job-id: <slug>]` in the first message and the issue link.
- Uses `send_message({ to: "bountycoder" })`. It reaches the BountyCoder group, not a chosen session, and the Lead cannot see which session handles it.
- Expects replies in the same Lead thread.

## What BountyCoder needs to provide
1. One dedicated session and checkout per workstream, enforced technically, not by convention.
2. A routing step at entry: identify the workstream from the verified origin (Slack workspace, channel, root thread), find or create that workstream's session on the first approved assignment, and reuse it for follow-ups. No thread ID pasted in message text. No "latest session" fallback.
3. ACK each job with `ACK <job-id>` before work, then status updates. Return ACKs and results to the originating Lead thread.
4. If a follow-up cannot find its session: do nothing, report it in the original thread, reuse the job ID, never deliver elsewhere.
5. Event-driven review/QA handoffs back to the same dedicated session on the exact PR revision (replaces the contributor step; see `WORKFLOW.md` Open questions).
6. Own coding-style rules, checkout layout and plan format.

## Check once built
On the first prepared bounties, two Lead threads must reach different Coder sessions and checkouts, with replies in their own threads. Record the result in `docs/pilot-setup.md`.
