# Pilot setup

Record of how the pilot is wired, how to verify it and how to disable it. It holds facts and owner decisions only, no agent rules. This revision covers the Bounty Lead agent (observed 2026-12-07 from inside its container, with `ncl` read commands). BountyManager's cutover is in `agents/bounty-manager/README.md` and is not changed here.

## Installed environment

| Item | Value | Source |
|---|---|---|
| NanoClaw version | Stable v10 (stated by the owner 2026-12-07). Exact tag or commit: host admin to confirm. | owner; no `ncl` version command |
| Agent runner | `nanoclaw-agent-runner` 1.0.0, Claude Agent SDK 0.3.280, Bun | `/app/package.json` in the container |
| Slack adapter | Channel type `slack`, instance `slack`. Package and version not visible from the container; host admin to fill in. | `ncl messaging-groups get` |
| Thread support | Honored: wiring `threads=1`, sessions keyed `slack:<channel>:<thread_ts>` | `ncl wirings list`, `ncl sessions list` |
| Runner concurrency limit | Not visible to the agent (host setting). Host admin to fill in. | none |

## Bounty Lead bindings

Agent group `ag-1784707174734-ucaju3` (name `BountyAdmin`, folder `dm-with-laurence`).

| Setting | Value |
|---|---|
| Wiring | `mga-1784876595235-quetir` |
| Channel | #goodbounties-lead, `slack:C0BK4FA9KLL` (`mg-1784876579046-wlvzh4`) |
| Engage mode | `mention-sticky` |
| Sender scope | `known` (only users with a role or membership) |
| Ignored messages | `accumulate` (stored as context, do not start work) |
| Session mode | `per-thread` (threads on) |
| Priority | 0 |
| Unknown sender policy | `request_approval` |

Behavior: the first qualifying message in a new thread (a mention by a known sender) starts a Lead session; later messages in that thread resume it. A new session does not start work or allocate a coder. Sessions for different threads are separate containers, so workstreams can progress at the same time within the host's queue limit. Concurrent load was not exercised in this handoff.

Other Slack messaging groups, not changed: #goodbounties-manager (BountyManager), #gd-patch (GdPatchAgent), #goodbounties-agent (`slack:C0BK0DK9CSD`, exists, no agent wired), DMs. Approved intake channels other than #goodbounties-lead are not on record (see owner decisions).

## Routing changes

Applied 2026-12-07 (host-approved): the Lead is wired into the channels the owner listed, with its own keyword trigger. A plain @mention there still belongs to that channel's agent.

| Channel | Wiring | Destination |
|---|---|---|
| #gd-patch (`mg-1786600984729-yy8x2x`) | `f48bfcd1-7706-43b0-83a4-e179182bf219`: pattern `(?i)\bbountylead\b`, sender `known`, ignored messages `accumulate`, `per-thread`, threads on, priority -10 | `gd-patch` |
| #goodbounties-manager (`mg-1792598838870-79ffo2`) | `dc1b37a1-c761-4b63-8795-9f1c97beea7a`: same | `goodbounties-manager` |

Not verified: what happens when one message matches two agents' wirings (for example a message naming both). The Lead's instructions say to wait for the channel's own agent to respond first. Not wired yet: the design and docs channels.

To disable: `ncl wirings delete <wiring-id>` for each new wiring (ids in the table above) and `ncl destinations remove --agent-group-id ag-1784707174734-ucaju3 --local-name gd-patch` (and `goodbounties-manager`).

#goodbounties-lead: no change. Per-thread routing was already in place (set 2026-08-21), so it was left alone.

How to disable Lead sessions (each needs host approval):
- Stop new Lead sessions in the channel: `ncl wirings update mga-1784876595235-quetir --engage-mode pattern --engage-pattern '(?!)'` (a pattern that never matches), then re-check with `ncl wirings list`; `wirings` updates have ignored flags before.
- Remove the route: `ncl wirings delete mga-1784876595235-quetir`.
- Undo per-thread sessions (not recommended: one session then handles every concurrent thread): `ncl wirings update mga-1784876595235-quetir --session-mode shared`.

## Delegation routes

| Route | State | Note |
|---|---|---|
| Human > Lead (#goodbounties-lead) | Live | see bindings |
| Lead > BountyCoder | Live | destination `bountycoder` (`ag-1784889182643-5xejr1`); BountyCoder replies through its `parent` destination. It has no channel wiring of its own. |
| Lead > BountyManager | Live, information requests only | destination `bountymanager`. BountyManager's own limits apply; it does not direct downstream agents. |
| Lead > Designer | Not available | no agent group exists |
| Lead > Reviewer / agent QA | Not available | no agent group exists |
| Lead > GoodDocs | Not available | no agent group exists |
| GdPatchAgent | Not a delegation route | wired to its own channel, #gd-patch |

Gaps found:
1. One BountyCoder session per workstream is not guaranteed by the route. `send_message` takes only a destination and text. `ncl sessions list` shows BountyCoder sessions keyed to Slack threads, but two recent Lead threads (2026-12-02 and 2026-12-03) have no BountyCoder session of their own, and BountyCoder's 2026-12-03 activity appears in a session created for an August thread. This is inferred from session listings, not confirmed. Host admin to confirm how agent-to-agent messages select the target session, and whether a per-thread session can be addressed.
2. Per-workstream checkouts are a directory convention (`bounties/<lead>/<task>/repo/`), not enforced. BountyCoder's container config shows no per-workstream mounts and CLI scope `group`. Thread sessions alone do not isolate a shared checkout or restrict tool access.
3. Design, Reviewer/QA and GoodDocs routes cannot be wired until their owners create and configure those agent groups. When one is created: the owner scopes its OneCLI credentials selectively, and a destination is added with `ncl destinations add`.

## BountyCoder workstream routing (admin request)

Actual route today (observed 2026-12-07 from the Lead's container):
- The Lead sends with `send_message({ to, text })`. The tool has no field for a session or thread, so it can only target the `bountycoder` destination, i.e. the BountyCoder group.
- Replies (ACKs and results) arrive as inbound messages in the Lead session that sent the job. For example, `ACK job-gw106-invite-shortcut` and `ACK job-gw332-onchain-balance` appear in the Lead sessions of their own threads, so the return path matches the originating Lead thread.
- Which BountyCoder session receives a message is not visible. The Lead can only read its own group's sessions (`ncl sessions history` works for those only). BountyCoder's session list shows no sessions created after 2026-08-10, yet it handled jobs on 2026-12-02 and 2026-12-03. Inferred: those jobs ran in older sessions, not one per Lead thread.
- One delegation on 2026-12-03 had no ACK for more than 30 minutes (`job-pr333-streamed-mock`, sent 12:09 UTC, re-sent 12:45 UTC).

Request for the host admin (because the Lead-to-Coder tool targets only the group):
1. Confirm the installed NanoClaw tag or commit, and whether the existing Lead-to-Coder tool can target a specific workstream session.
2. If it cannot, route BountyCoder work by the verified Slack workspace, channel and root thread of the Lead's session. Create or reuse the dedicated BountyCoder session on the first approved assignment. On follow-ups, reuse that session and its checkout. Return ACKs and results to the originating Lead thread.
3. Do not route by a thread ID pasted into message text. Do not fall back to the latest BountyCoder session.
4. If a follow-up cannot find its session: stop and report it in the original thread. Resume a stopped session if it still exists. If the link is missing or the session is gone, the operator reconnects it or starts a replacement from the verified checkout and PR revision. Reuse the job ID. Never silently resend elsewhere.

Constraints: keep the current Slack intake wiring and the single BountyCoder group. No new agent groups, no permission expansion, no new test bounties.

Until routing is confirmed, the shared `bountycoder` destination is for setup coordination only.

When the first prepared bounties go through, check that two Lead threads reach different BountyCoder sessions and checkouts, and that each gets its replies back in its own thread. Record the result here.

## Lessons so far (facts for the BountyCoder follow-up handoff, not rules)

Observed while running the previous Lead/BountyCoder flow. Whether and how each becomes a BountyCoder rule is for its own folder.

| Date | What happened | Cause | What was done |
|---|---|---|---|
| 2026-07-24 | BountyCoder did not see a bounty's design reference | Text carry-over between issues does not carry the image | Lead now attaches the file to the handoff |
| 2026-07-24 | BountyCoder's PR creation got a 403 | It had blanket OneCLI credentials, so GitHub calls used a personal PAT instead of the App bot | Credentials must be scoped selectively per agent, with the GitHub App bot enabled (`memory/integrations/github.md`) |
| 2026-07-30 | PR #116's commits showed no GitHub author or committer | Commits carried an invented identity GitHub could not resolve | All commits use the App bot identity `goodbounties-nanoclaw-agent[bot]` |
| 2026-08-07 to 2026-08-21 | Multi-hour silent gaps from BountyCoder (e.g. the Pie/Donut chart stall); replies sometimes never reached the Lead | The Lead's channel session was `shared` (one session for every thread) until changed to `per-thread` on 2026-08-21; BountyCoder has no channel wiring and is reachable only by agent-to-agent `send_message` | Job ID, ACK and state tracking on the Lead side, plus a re-send-once rule |
| ongoing | No reliable view of which BountyCoder session handled which workstream | `send_message` selects the target by destination only (gap 1 above) | Open: host admin to confirm |

## Owner decisions

Answered by Laurence Weening on 2026-12-07 (#goodbounties-lead). "Handoff" means the follow-up handoff for that role.

| # | Decision | Answer | State |
|---|---|---|---|
| 1 | Downstream `[GoodBounty]` contributor step vs the Lead's old rule | The contributor is replaced. Review/QA handoffs become event-driven back to the dedicated BountyCoder. Defined in the BountyCoder handoff. | Decided; details pending in BountyCoder handoff. Lead no longer assumes a human contributor. |
| 2 | Owner of intake, planning and delegation | Lead confirmed: one human Bounty Lead per workstream, with the Lead agent orchestrating across workstreams. | Decided |
| 3 | Who triggers independent review/QA until a Reviewer exists | Set up before the new flow is tested with new bounties. | Pending (Reviewer handoff) |
| 4 | Who does human second-opinion QA, and its trigger | Part of the Reviewer handoff. | Pending (Reviewer handoff) |
| 5 | GoodDocs takeover trigger | The new GoodDocs agent has its own setup. After a PR merges, it governs alignment with documentation updates. | Pending (GoodDocs handoff) |
| 6 | Rename from BountyAdmin | Optional; may rename to BountyLead if the name causes confusion. | Not renamed; no confusion reported |
| 7 | Approved intake channels | For now: #gd-patch, #goodbounties-manager; a docs channel and a design channel come when those agents are set up. The Lead's and BountyCoder's work stays in #goodbounties-lead. | List will grow. How the Lead is routed in the listed channels needs clarification (see open items). |
| 8 | BountyManager cutover | Owner says not relevant to the Lead setup for now. No Lead route depends on it and none was changed. | Closed for the Lead |
| 9 | Enforce BountyCoder per-workstream session and checkout isolation technically | Yes. | Decided; mechanism pending (BountyCoder handoff, host admin) |
| 10 | Reconcile the Lead's responsibilities with BountyManager's `leading-rules.md` | Later, once the other agents are set up. | Deferred |

Open items: none from the owner. Decided 2026-12-07: when patch work is triggered from #goodbounties-lead, the Lead may open one #gd-patch thread naming GdPatchAgent (exception to the hands-off rule). Decision 7 is settled: Lead wired into the listed channels on the keyword "BountyLead".

## Host admin asks

- Fill in the NanoClaw version, Slack adapter package and version, and the runner concurrency limit above.
- Confirm the installed NanoClaw tag or commit, and act on the BountyCoder workstream routing request above (gap 1).
- Per decision 9: scope BountyCoder so each workstream has its own session and checkout, with tool access limited to that workstream (mechanism to be agreed in the BountyCoder handoff).

## Verify after the Lead instructions merge

1. Sync merged `main` `agents/bounty-lead/instructions.prepend.md` to `/workspace/agent/instructions.prepend.md` (identical copy).
2. Request the normal restart of the Lead's own group: `ncl groups restart` (admin approval).
3. In a new thread, check that the generated `/workspace/agent/CLAUDE.md` contains the headings `Bounty Lead agent`, `Routing and handoffs` and `BountyCoder job protocol`.
