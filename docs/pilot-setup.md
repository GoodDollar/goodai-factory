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
- Not wired: #goodbounties-agent (`slack:C0BK0DK9CSD`, no agent).

## Design Agent bindings

Status: wired. The Lead delegates by agent message, the same route as GoodDocs; Design's reply to the Lead and design work on a delegated request are not yet verified. Human intake by members is untested. Role instructions: `agents/design-agent/instructions.prepend.md`.

| Item | State |
|---|---|
| Agent group | `DesignAgent` (`ag-1796654784592-dpxd0v`, folder `designagent`), model `claude-sonnet-5-5`, MCP server `penpot` |
| Channel | #goodbounties-design (`mg a19a66ab-64ac-4492-a028-582259b57de9`, `slack:C0CQ560ED1U`, unknown senders `strict`). Design wiring `64294006-360d-4f1f-a073-63726b9eab6d`: `mention-sticky`, sender scope `known`, `accumulate`, `per-thread`, priority 0. Lead keyword wiring `b3d9bbcb-6cc0-4b8b-bdd6-8d93b93e2a78`: pattern `(?i)\bbountylead\b`, `known`, `accumulate`, `per-thread`, priority -10. Destinations: `designagent` and `goodbounties-design` for the Lead; `goodbounties-design` for Design |
| Penpot access | Verified 2026-12-07 (read-only): with the tab's `sessionId` passed, Design read file "Goodwidget-DesignSystem (copy)" (10 pages, active theme Dark) and exported one frame as PNG. With several tabs open, calls without `sessionId` fail with a list of the sessions and their file names, so Design selects by file name; no copying is needed unless the file is missing or ambiguous. Server `https://design.penpot.app/mcp/stream`; credential injected by the gateway, assigned to Design by the owner |
| Intake and thread replies | A real mention by a human starts a thread-bound Design session. A Slack post by the bot does not deliver its text to Design (only the session starts), so the Lead does not delegate that way. Design replies to the Lead through `parent` and in the channel root: its `send_message` has no thread parameter. Human members of the design group not yet added. Patch > Design destination not requested |
| GitHub access | Owner reports GitHub access is assigned to Design (2026-12-07); not yet verified by a credentialed request from Design. Design uses it to open the design reference pull request after human design approval, so Penpot access is not needed downstream (BountyCoder gets none) |

## GoodDocs bindings

Status: wired, not ready. Role instructions (`agents/gooddocs/instructions.prepend.md`) load only after merge, sync and restart.

| Item | State |
|---|---|
| Agent group | `GoodDocs` (`ag-1251d1f3-59b2-4a43-bd84-161cf05ca6ba`, folder `gooddocs`), model `claude-sonnet-5-5`, no MCP servers. Destinations: `gooddocs` (its channel) and `parent` (the Lead) |
| Channel | GoodDocs channel (`mg 318f3fbe-6c4a-49bc-9e10-a3fc7c78f256`, `slack:C0CQJRC950U`, unknown senders `strict`). Wiring `928e9465-0c56-447d-bf57-3fbd64241953`: pattern `(?i)\bgooddocs\b`, sender scope `known`, `accumulate`, `per-thread`, threads on, priority 0. Lead keyword wiring `ecbaa8dc-b760-4e34-a630-ab1da807c1b0`: pattern `(?i)\bbountylead\b`, `known`, `accumulate`, `per-thread`, priority -10. No automatic trigger. Allowed humans: owner only until members are added |
| Credentials | Model and read access work. Writes untested. The GitHub App installation covers 12 repositories with repo-wide Contents write; it should cover `GoodDollar/goodai-factory` only. No GitBook key is used |
| Enforcement | Not decided. Contents write is repo-wide, so "only `docs/gooddocs/`, no merge to main" holds only as a role limit unless the host adds a write policy or a branch rule |
| GitBook sync | Owned by the GitBook admin (access check, snapshot, seed of `docs/gooddocs/`, initial GitHub to GitBook import). Not started. The GitBook space stays authoritative until verified |
| Intake and thread replies | GoodDocs replies in its channel at the root, not in a thread: its `send_message` has no thread parameter. Human intake by keyword is untested with members |

## BountyQA bindings

Status: group created, not ready. Role instructions (`agents/bounty-qa/instructions.prepend.md`) load only after merge, sync and restart.

| Item | State |
|---|---|
| Agent group | `BountyQA` (folder `bountyqa`), model `claude-sonnet-5-5`. Destination `parent` (the Lead); the Lead has `bountyqa`. No channel, no wiring: work arrives only by Lead agent message |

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
| Lead > Design | **Live (owner-confirmed), by agent message.** Destination `designagent` (`ag-1796654784592-dpxd0v`), the same route as GoodDocs; Design replies through `parent`. A Slack post by the bot does not deliver its text to Design, so the Lead does not delegate that way. The message carries the issue link, the human, the home-thread link, the target Penpot file or page and the brief. Design posts its result in its own channel and approval is the human's, said to Design in #goodbounties-design. Thread-aware replies need host support like the BountyCoder per-thread patch. Not yet verified: Design acting on a delegated request |
| Lead > GoodDocs | **Live.** Destination `gooddocsagent` (`ag-1251d1f3-59b2-4a43-bd84-161cf05ca6ba`); GoodDocs replies through `parent`. The Lead delegates by agent message, because Slack posts by the bot do not wake GoodDocs. Thread-aware replies need host support like the BountyCoder per-thread patch |
| Lead > QA (pre-PR) | **Configured, not verified.** Destination `bountyqa` (BountyQA group, own checkout per job). Coder request > Lead > BountyQA > Lead > same Coder job. The Coder routing patch is not assumed to route BountyQA replies or sessions; they must return to the originating Lead thread and nowhere else |
| GdPatchAgent > Lead > QA | **Configured, not verified.** GdPatchAgent's destination `parent` (the Lead) carries the request; there is no GdPatchAgent > BountyQA route. The Lead dispatches to BountyQA and returns the result to GdPatchAgent by agent message under the same job ID. Which Lead session receives the request, and which GdPatchAgent session receives the result, is not thread-aware and is not verified |
| Lead > Reviewer | Missing: no agent group exists; PR review is Sourcery/Copilot then humans |

## Open

1. Slack adapter package/version and runner concurrency limit: host admin to fill in.
2. Untested: a real `[dispatch:new]` assignment that creates a checkout, and a follow-up that reuses it. Check on the first prepared bounties, with replies in their own threads.
3. Coder sessions are separate per thread, but they share one filesystem. Folder separation is only guarded by `agents/bounty-coder/scripts/workstream.js`. Needed from the host owner if stronger isolation is required: per-workstream mounts.
4. BountyQA pre-PR route, to verify on the first prepared bounty: request reaches BountyQA, result returns to the originating Coder only, a mismatched route delivers nowhere else, one exact-SHA flow on a private fork.
4a. GdPatchAgent QA route: verify on the first real request, both for a delegated patch and for a direct #gd-patch request (request reaches the Lead, result returns to GdPatchAgent under the same job ID and nowhere else).
5. A separate Reviewer agent, second-opinion QA and the GoodDocs automatic trigger: to be defined by their owners.
6. Not verified: what happens when one message matches two agents' wirings (for example a message naming both agents).
7. Reconcile the Lead's responsibilities with BountyManager's `leading-rules.md`, once the other agents are set up.
