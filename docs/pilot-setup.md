# Pilot setup

How the Bounty Lead agent is wired, how to disable it, and what is still open. Facts and open items only; no agent rules, and resolved questions are not tracked here. Observed 2026-12-07 from inside the Lead's container with `ncl` read commands.

## Installed environment

| Item | Value |
|---|---|
| NanoClaw | Stable v10 |
| Agent runner | `nanoclaw-agent-runner` 1.0.0, Claude Agent SDK 0.3.280, Bun |
| Slack adapter | Channel type `slack`, instance `slack`. Package and version: not visible from the container |
| Threads | Honored: wiring `threads=1`, sessions keyed `slack:<channel>:<thread_ts>` |
| Runner concurrency limit | Not visible from the container (host setting) |

## Bounty Lead bindings

Agent group `ag-1784707174734-ucaju3` (name `BountyAdmin`, folder `dm-with-laurence`).

| Channel | Wiring | Engagement | Sessions |
|---|---|---|---|
| #goodbounties-lead (`mg-1784876579046-wlvzh4`) | `mga-1784876595235-quetir` | `mention-sticky`, sender scope `known`, ignored messages `accumulate`, priority 0 | `per-thread` |
| #gd-patch (`mg-1786600984729-yy8x2x`) | `f48bfcd1-7706-43b0-83a4-e179182bf219` | pattern `(?i)\bbountylead\b`, sender scope `known`, ignored messages `accumulate`, priority -10 | `per-thread` |
| #goodbounties-manager (`mg-1792598838870-79ffo2`) | `dc1b37a1-c761-4b63-8795-9f1c97beea7a` | same as #gd-patch | `per-thread` |

- A new Lead session does not start work or allocate a coder.
- A plain @mention in #gd-patch or #goodbounties-manager belongs to that channel's agent. The Lead engages there only on the keyword "BountyLead".
- Destinations `gd-patch` and `goodbounties-manager` let the Lead post in those channels.
- Not wired: the design and docs channels (no agents yet) and #goodbounties-agent (`slack:C0BK0DK9CSD`, no agent).

## Disable

Each needs host approval.
- #gd-patch / #goodbounties-manager: `ncl wirings delete <wiring-id>` (ids above), then `ncl destinations remove --agent-group-id ag-1784707174734-ucaju3 --local-name gd-patch` (and `goodbounties-manager`).
- #goodbounties-lead, stop new Lead sessions: `ncl wirings update mga-1784876595235-quetir --engage-mode pattern --engage-pattern '(?!)'`, then re-check with `ncl wirings list` (wiring updates have ignored flags before).
- #goodbounties-lead, remove the route: `ncl wirings delete mga-1784876595235-quetir`.
- Undo per-thread sessions (not recommended; one session would then handle every thread): `ncl wirings update mga-1784876595235-quetir --session-mode shared`.

## Delegation routes

| Route | State |
|---|---|
| Human > Lead | Live (#goodbounties-lead) |
| Lead > BountyCoder | **Live, unverified until the first-bounties check.** Destination `bountycoder` (`ag-1784889182643-5xejr1`) targets the group only (`send_message` has no session field). The Lead sends only from the workstream's own thread. Replies (ACKs, results) arrive in that thread; which Coder session receives a message is not visible to the Lead |
| Lead > BountyManager | Live, information requests only. Destination `bountymanager` |
| Lead > Designer, Reviewer/QA, GoodDocs | Missing: no agent groups exist |

## Open

1. Slack adapter package/version and runner concurrency limit: host admin to fill in.
2. Per-workstream Coder session and checkout routing: BountyCoder's rules and checkout guard are in `agents/bounty-coder/instructions.prepend.md` and `agents/bounty-coder/scripts/workstream.js` (verified origin, find or create, reuse, report if lost). Check on the first prepared bounties that two Lead threads reach different Coder sessions and checkouts, with replies in their own threads, and record the result here.
3. Isolation per workstream is only guarded (`agents/bounty-coder/scripts/workstream.js`), not enforced: all delegations still reach one running Coder session. Needed from the host owner: a separate Coder session per Lead thread origin, or per-workstream mounts.
4. When the design, reviewer/QA and GoodDocs owners create their agents: add a destination (`ncl destinations add`), scope the agent's OneCLI credentials selectively, wire the design and docs channels, then update this file.
5. What replaces the downstream contributor step, the Reviewer/QA triggers, second-opinion QA, and the GoodDocs trigger: defined in the BountyCoder, Reviewer and GoodDocs handoffs.
6. Not verified: what happens when one message matches two agents' wirings (for example a message naming both agents).
7. Reconcile the Lead's responsibilities with BountyManager's `leading-rules.md`, once the other agents are set up.

## After the Lead instructions merge

1. Sync merged `main` `agents/bounty-lead/instructions.prepend.md` to `/workspace/agent/instructions.prepend.md` (identical copy).
2. Request the restart of the Lead's group: `ncl groups restart` (admin approval).
3. In a new thread, check that the generated `/workspace/agent/CLAUDE.md` contains the headings `Bounty Lead agent`, `Routing and handoffs` and `BountyCoder job protocol`.
