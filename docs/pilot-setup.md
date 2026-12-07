# Pilot setup

How the Bounty Lead agent is wired, how to disable it, and what is still open. Facts and open items only; no agent rules, and resolved questions are not tracked here. Observed 2026-12-07 from inside the Lead's container with `ncl` read commands.

## Installed environment

| Item | Value |
|---|---|
| NanoClaw | v2026.10.0 (upstream base `7203e00`) plus a narrow host patch in `src/modules/agent-to-agent/agent-route.ts` on the GoodAI VPS (see Delegation routes). Host restarted |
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

## Design Agent bindings

Status: setup in progress, not ready. Role instructions: `agents/design-agent/instructions.prepend.md`.

| Item | State |
|---|---|
| Agent group | Not yet created |
| Channel | #goodbounties-design: not yet registered with the host |
| Penpot access | Not yet granted. Penpot MCP server `penpot` (`https://design.penpot.app/mcp/stream`) with a credential injected by the gateway, scoped to Design by the owner |
| Intake, reply and Penpot file checks | Not run |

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
| Lead > BountyCoder | **Live and patched.** Destination `bountycoder` (`ag-1784889182643-5xejr1`). The Lead sends only from the workstream's own thread. The first approved assignment starts `[job-id: <slug>] [dispatch:new]`: the host uses the actual Slack thread recorded on the Lead session (not text in the message) and creates a Coder session for that thread if none exists. Follow-ups and retries keep the job ID and omit `[dispatch:new]`: the host reuses that thread's Coder session, and if none matches it reports a blocker in the Lead thread and sends nothing to Coder. The matching Coder session replies to the Lead session of that thread. This separates conversation sessions only, not the filesystem |
| Lead > BountyManager | Live, information requests only. Destination `bountymanager` |
| Lead > Design | **Not live.** Agent group `DesignAgent` and the #goodbounties-design channel are being set up (see Design Agent bindings). The Lead delegates by starting a thread in #goodbounties-design that names DesignAgent; the route counts as verified only when this file says so |
| Lead > Reviewer/QA, GoodDocs | Missing: no agent groups exist |

## Open

1. Slack adapter package/version and runner concurrency limit: host admin to fill in.
2. Verified 2026-12-07 with routing-only tests (`routing-a`, `routing-b`): two Lead threads reached two different Coder sessions, each bound to its own Lead session by `workstream.js` (`NO_WORKSTREAM`, exit 4, as expected with nothing bound), and a follow-up without `[dispatch:new]` reused the same session. Still untested: a real `[dispatch:new]` assignment that creates a checkout, and a follow-up that reuses it. Check these on the first prepared bounties, with replies in their own threads, and record the result here.
3. Coder sessions are separate per thread, but they share one filesystem. Folder separation is only guarded by `agents/bounty-coder/scripts/workstream.js`. Needed from the host owner if stronger isolation is required: per-workstream mounts.
4. When the reviewer/QA and GoodDocs owners create their agents: add a destination (`ncl destinations add`), scope the agent's OneCLI credentials selectively, wire the design and docs channels, then update this file.
5. Reviewer/QA triggers, second-opinion QA and the GoodDocs trigger: to be defined by the Reviewer and GoodDocs owners.
6. Not verified: what happens when one message matches two agents' wirings (for example a message naming both agents).
7. Reconcile the Lead's responsibilities with BountyManager's `leading-rules.md`, once the other agents are set up.
