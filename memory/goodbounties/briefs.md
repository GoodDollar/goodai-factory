---
type: brief-tracker
description: The three Notion briefs BountyManager must track, with last-edited timestamps for change detection
---

# GoodBounties briefs

Identified by search (no direct links were given by an admin). Not yet confirmed by an admin that these are the intended three documents — flagged as an open question on 2026-10-21.

## Manager brief
- Title: "GoodBounties: Agentic bounties manager"
- URL: https://app.notion.com/p/GoodBounties-Agentic-bounties-manager-3f2f258232f0809cb9f1c2bc301bbea0
- Page ID: 3f2f2582-32f0-809c-b9f1-c2bc301bbea0
- Last edited (as of 2026-10-21 read): 2026-10-15T05:34:00.000Z
- Content: board states/columns, PR states, deterministic vs non-deterministic transition evidence, reminder rules, announcement rules. Final section "Assignment and contributor eligibility" is a bare heading with no direct body text, but one earlier bullet ("Prepare AI Task" area) has a collapsed child noting contributor eligibility criteria including "only one bounty active per contributor" (framed with TBDs/Suggestions, not firm).

## Allocation rules
- Title: "Contributor Allocation Agent: Rules (oct 13)"
- URL: https://app.notion.com/p/Contributor-Allocation-Agent-Rules-oct-13-3f9f258232f08171891cf8d4e2b981d5
- Page ID: 3f9f2582-32f0-8171-891c-f8d4e2b981d5
- Last edited (as of 2026-10-21 read): 2026-10-15T10:52:00.000Z
- Content: addresses "you" as an agent that recommends tier, assigns Contributor, assigns Reviewer (output format includes "ASSIGNED CONTRIBUTOR ... Status: Assigned"). Hard rules: max 2 active assignments per person, no-update timers (3 days + 36h grace), tier definitions/ladder, eligibility filters, reviewer/QA selection, gaming signals, fairness, output format, escalation when evidence is thin.

## Bounty-lead workflow
- Title: "Bounty-lead: starter-kit"
- URL: https://app.notion.com/p/Bounty-lead-starter-kit-3cef258232f080fd8888d17300da1876
- Page ID: 3cef2582-32f0-80fd-8888-d17300da1876
- Last edited (as of 2026-10-21 read): 2026-10-12T05:16:00.000Z
- Content: 5-step bounty-lead checklist (before work / during / before review / during review / before acceptance), golden rule, "Running a bounty as bounty lead" process — references pinging "@OpenClaw" in #goodbounties-lead to start the agent-assisted flow (not "@BountyManager" — possible naming mismatch, unresolved).

## Contributor Growth & Payments (added 2026-10-22)
- Title: "Contributor Growth & Payments (Oct 13)"
- URL: https://app.notion.com/p/gooddollar/Contributor-Growth-Payments-Oct-13-3f9f258232f081e1a3a0c437b10c2e5d
- Page ID: 3f9f2582-32f0-81e1-a3a0-c437b10c2e5d
- Last edited: 2026-10-15T10:52:00.000Z
- Content: Trusted OS Contributors (5 accepted contributions with low rework; 3 accepted reviews); picking up bounties; stall rules; payment on merge; tier rules; QA and bug bonus (50,000 G$, max 5); payout steps.
- Admin-stated (Laurence, 2026-10-22): this brief governs the Trusted-first rule; Epic is included between Rare and Mythic. The brief text lists Rare, Mythic, Legendary only. Edit needed.
- Bounty-lead starter kit: low relevance to BountyManager (Laurence, 2026-10-22).

## Other candidates considered, ruled out
- "Proposal for GoodBounties manager role" (3baf2582-32f0-81e1-98eb-d7a48b4be6f8, Aug 12 2026) — earlier/stale workstream entry, no body content retrieved.
- "Bounty lead kickoff" (3f2f2582-32f0-8029-89e1-cbfb410b53b2, edited 2026-10-21T13:36) — no top-level content blocks found.

## Open conflicts/questions surfaced on first read (2026-10-21)
1. Active-assignment cap: Manager brief's collapsed eligibility note says "only one bounty active per contributor"; Allocation rules' hard rules say "No one holds more than 2 active assignments at once." Numeric conflict, not yet resolved.
2. Newcomer tier access: Manager brief suggests "up to Rare available for newcomers"; Allocation rules' tier ladder has new contributors start on Basic/Common only, stepping up one tier at a time. Manager brief text is explicitly labeled "Suggestion," so lower confidence, but still a stated conflict.
3. Agent identity: Bounty-lead workflow doc tells bounty-leads to ping "@OpenClaw" in #goodbounties-lead to start the flow; current agent name is BountyManager. Unclear if this is a stale doc reference or a different/older agent.
4. Manager brief's "Assignment and contributor eligibility" section is largely unwritten — the de facto source for assignment rules may really be the Allocation rules doc (a differently-named agent spec, "Contributor Allocation Agent") rather than the Manager brief itself. Unclear whether BountyManager is meant to also perform the Allocation-agent role, or whether that's a separate planned agent.
5. Allocation rules doc describes actual assignment authority ("Assign the Contributor," "Assign the Reviewer," output status "Assigned"), which conflicts with BountyManager's standing instructions (recommendation-only; must not assign anyone). Needs admin clarification on whether Allocation rules describes BountyManager's eventual unlocked authority or a separate agent.

Not yet checked as part of this read: GitHub project board #5, GitHub issues/PRs, #goodbounties-lead threads. Scope was limited to the three briefs per the "First task" instruction.
