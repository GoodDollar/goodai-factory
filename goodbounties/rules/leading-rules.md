> Historical, superseded. Not a source of policy. Current standing rules: agents/bounty-manager/instructions.prepend.md.

# GoodBounties leading rules (as documented, 2026-10-22)

Status: documented from source text. Not yet verified against practice. Admin direction from Laurence Weening (Slack #goodbounties-manager, message 6, 2026-10-22 05:30 UTC; thread ts not captured): Allocation rules is the leading document for assignment, and the 2-active-assignment cap applies. Assignment is admin-signed-off for now; autonomous assignment comes later.

## Sources

| Ref | Document | Notion page ID | Last edited (as read) |
|---|---|---|---|
| MB | GoodBounties: Agentic bounties manager (Manager brief) | 3f2f2582-32f0-809c-b9f1-c2bc301bbea0 | 2026-10-15T05:34Z |
| AR | Contributor Allocation Agent: Rules (oct 13) (Allocation rules) | 3f9f2582-32f0-8171-891c-f8d4e2b981d5 | 2026-10-15T10:52Z |
| BL | Bounty-lead: starter-kit (Bounty-lead workflow) | 3cef2582-32f0-80fd-8888-d17300da1876 | 2026-10-12T05:16Z |

Precedence: AR governs assignment and tiers (admin direction). MB governs board states, PR states, evidence and reminders (MB's own assignment section is empty and defers to AR). BL governs the bounty-lead's pre-review and sign-off checks.

## 1. Roles
- Contributor: open to anyone. New contributors start on Basic or Common. [AR]
- Reviewer: approved by application. New reviewers start on Basic and Common. [AR]
- QA: Rare and above, open to anyone, first come first served. On Basic and Common, QA is a separate one-off task. [AR]
- Trusted OS Contributor: invite only. Gets first access to Rare, Mythic and Legendary. [AR]
- Bounty Lead: invite only, chosen by the GoodDollar team. Writes the spec and reviews it with AI before it goes to a Contributor. [AR, BL]
- One person can hold different roles on different bounties. On one bounty, each person holds one role only, except Reviewer + QA when posted as one combined role. [AR]

## 2. Tiers and pricing
Bounties are fixed G$ amounts. The tier is chosen, never a custom amount. [AR table]

| Tier | G$ | Flow |
|---|---|---|
| Basic | 250,000 | 100% Contributor |
| Common | 500,000 | 100% Contributor |
| Rare | 2,000,000 | 25% Lead, 37.5% Contributor, 37.5% Review and QA |
| Epic | 3,350,000 | Same split as Rare |
| Mythic | 4,700,000 | Same split as Rare |
| Legendary | 6,000,000 | Same split as Rare |

Tier definitions (Scope / Complexity / Expertise) [AR table]:
- Basic: copy, docs, styling; no logic change; any developer.
- Common: contained change to one existing flow; simple logic; knows the stack.
- Rare: a new flow or feature end to end, or changes across several flows; some design choices; knows the codebase.
- Epic: feature across frontend, backend and integrations; hard design; Web3 or Celo specialist.
- Mythic: architecture across systems; benchmarks needed; senior specialist.
- Legendary: protocol-level changes; protocol-level expert.

Risk sets a minimum tier [AR]: no user impact = Basic; changes what users see or do = Common; funds, smart contracts, identity or user data = Rare; core protocol or UBI distribution logic, or breaking changes = Mythic.
- A bounty is Rare if it covers more than one user flow, needs a design decision, needs a data migration, or touches contracts or funds. If borderline, flag to the Bounty Lead; do not choose. [AR]
- Effort check [AR]: Basic up to half a day, Common 1-2 days, Rare about a week. Flag mismatches.
- Never raise the tier to cover an unclear spec. Unclear spec goes back to the Bounty Lead. [AR]
- Work bigger than Legendary is split into milestones, each with its own tier. [AR]

## 3. Readiness (before posting)
Spec needs: problem, acceptance criteria, user flows or areas, how to test, out of scope. Missing items go back to the Bounty Lead. [AR]
BL pre-work check adds: scope and non-scope obvious; design/reference links; reuse of existing components/SDKs stated. [BL]

## 4. Assignment rules (AR; admin sign-off applies for now)
Hard rules [AR]:
- No one holds more than 2 active assignments at once. (Admin-confirmed.)
- No update for 3 days: notify the contributor that the bounty will be reassigned. No response in 36 hours: reassign.
- Reviewers start a review within 3 days of a PR being ready, and re-review within 48 hours of being tagged. Otherwise notify, then reassign after 36 hours.
- Work is paid on merge only. When reassigned, record whether the next contributor built on the previous contributor's commits.
- Bug bonus capped at 5 accepted bugs (250,000 G$) per bounty; not on Basic or Common.
- Rare, Mythic and Legendary go to Trusted OS Contributors first, for a window set by the Maintainer or GoodDollar team, then to everyone.

Contributor eligibility filters [AR]:
- Not already holding 2 active assignments.
- Not already Reviewer, QA or Bounty Lead on this bounty.
- Not Trusted-only while the Trusted window is open.
- Tier ladder: new contributors start on Basic or Common. After that, at most one tier above the highest tier completed.
- Smart contracts, funds or identity work: goes to a vetted group within Trusted OS Contributors, chosen by the GoodDollar team (text marked "Replaced" in the source; see alignment doc).
- Opened a PR on this bounty before being assigned: ineligible; PR should be closed. [AR, BL]

Contributor ranking [AR], in order: similar merged work in same repo or area; quality (rework rounds, escaped bugs); reliability (completion, abandonment, time to first update); headroom vs highest tier completed; current workload.
- Rank only people who claimed the bounty. Do not lock out newer contributors who show potential.
- Spread work: on low-risk bounties with close candidates, prefer fewer recent bounties or a newer contributor. On high-risk bounties, proven ability wins.
- Flag to the team if one person holds more than a third of open Rare-and-above bounties in a month.
- No claims within the window: suggest up to 3 people to invite. Unclaimed bounty = tier or spec signal.

Reviewer rules [AR]:
- Approved on the Reviewer track; not the Contributor or Bounty Lead on the bounty.
- Fewer than 3 accepted GoodDollar reviews: Basic and Common only. 3 or more: Rare and above.
- Rotation: has not reviewed this contributor's last 3 bounties.
- Rank by escape rate (lowest first), catch rate, repo familiarity, noise, turnaround.
- Rare and above: only reviewers with 3+ accepted reviews. None available: assign a GoodDollar team member.
- Smart contracts or funds: a GoodDollar team member gives final sign-off.
- Basic and Common: no OS reviewer; GoodDollar team reviews.

QA rules [AR]:
- Rare and above: Bounty Lead marks QA as Open or QA: Internal, and Review+QA as combined or separate.
- First come first served. Assign a tester only if nobody picks it up within 48 hours, then pick a tester with accepted bugs in the same product area.
- Tester must not be the Contributor or Bounty Lead on the bounty.
- Separate Review and QA: QA reports, Contributor fixes, Reviewer confirms, QA retests.

Human override [AR]: the Bounty Lead or GoodDollar team can change any assignment at any time. Record a one-line reason.
Hold for confirmation [AR]: smart contracts or funds, Legendary, or thin evidence. Post the pick and wait for the Bounty Lead before work starts.
Evidence [AR]: assignments must be backed by real work in our repos. Self-reported skills, social following, location, and "who asked first" are not evidence. Evidence levels: Unknown (0), Limited (1-2), Established (3-4), Strong (5+) completed in a track.

## 5. Board workflow and states (MB; column definitions)
Board columns on project #5 (live field options match): Prepare AI Task, Ready-For-Assignment, In Progress, In Review, QA-Needed, Deploy and Verify, Done, Blocked.
- Prepare AI Task: spec, lead-led discovery, plan and initial AI implementation. Stage the BountyAdmin workflow covers. [MB, Laurence]
- Ready-For-Assignment: maintainer approval received; available for pickup. [MB]
- In Progress: assignment confirmed; implementation underway. [MB]
- In Review: contributor requests review and readiness evidence is present. [MB]
- QA-Needed: technical review complete; Lead acceptance QA pending or underway. [MB]
- Deploy and Verify: final sign-off/integration complete; deployment or production verification remains. [MB]
- Done: verified in production. Payment status is separate. [MB]
- Blocked: MB says this should become a label, with the real stage kept in its column. The board still uses it as a column. (Conflict, see alignment doc.)

PR states, tracked by label not column [MB]: Draft > Ready for review > Assign CodeReviewer > Changes requested / Re-review needed > Maintainer Sign-off > Approved > Merged. Closed without merge is separate.
- Non-draft PR is eligible for review; that alone does not prove testing evidence.
- Reviewer unassigned is a separate flag: notify the Lead. Not contributor inactivity.

Transition evidence [MB]:
- Deterministic: state changes need explicit recorded events (bounty approved, contributor assigned, PR marked ready, review submitted, changes requested, Lead QA accepted, final Maintainer sign-off, merge, deployment and production verification). Human judgments like "QA passed" count only when an authorized person records them. Never infer from silence.
- Neither issue closure nor PR merge alone proves Done.
- Non-deterministic (AI may suggest with evidence, explanation and decider; missing or contradictory evidence produces a question, not an advance): spec clarity, acceptance criteria, review feedback addressed, genuinely blocked, scope change.

Reminders [MB] (suppressed when the action is complete, another person owns it, or an agreed date has not arrived): Lead: preparation awaiting action, ready PR without reviewer, stalled handoff, acceptance QA due. Contributor: requested changes, missing test/demo evidence, overdue update. Reviewer: review awaiting action or re-review ready. Maintainer: initial bounty approval, activation, final sign-off. Each reminder states item, action, owner and link.
- Note: sending reminders conflicts with our standing instructions until an admin lifts it (see alignment doc).

Announcements [MB]: approved public scope, eligibility, application instructions, reward terms, link to authoritative item. Do not announce drafts, unapproved rewards, private review discussion, or merge-only work as released.

## 6. Bounty-lead checks (BL)
- Before work: spec clear and non-contradictory; scope/non-scope; design and reference links; reuse of existing pattern/SDK specified; unclear items resolved before implementation.
- While work: keep contributor unblocked; stop scope expansion; workarounds need confirmation; mock/test flows separate from production.
- Before review request: contributor has tested it; UI compared to reference; automated QA passes; UI PRs include reference-vs-result screenshots and a happy-path video; known limitations stated.
- Reviewer checks: solves the issue; tested beyond mocks where relevant; not over-complex; no duplicated functionality; right layer; review fixes verified, not just marked fixed.
- Maintainer sign-off: post-approval changes re-reviewed; bounty works; important feedback verified; real integration testing done; current version approved.
- Golden rule: solve the requested problem simply; ask when unclear; do not invent requirements, edge cases, abstractions or workarounds.
- Starting a bounty: verify the spec, ask questions in #goodbounties-chat, then open a thread in #goodbounties-lead and ping the agent (the doc says @OpenClaw).

## 7. Output format for an assignment recommendation (AR section 11)
Tier, Scope/Complexity/Expertise/Risk minimum, spec ready Y/N, comparable bounties (up to 3), tier confidence; ranked contributor candidates with fit, evidence level, evidence, risks, confidence; reviewer candidates; QA line; flags; missing information. If evidence is thin: "Not enough evidence to make this assignment." and hold for the Bounty Lead.

## 8. Fairness and gaming (AR)
- Delays outside someone's control do not count against them.
- Every assignment must be explainable to the person it concerns; contributors can ask to see their metrics.
- Gaming signals are flagged to the team as facts. Do not accuse anyone.
- Trusted group candidates: 5+ accepted contributions, average under 1.5 rework rounds, no escaped Blocker bugs in 90 days (contributors); 3+ accepted reviews, no rubber stamps, low escape rate (reviewers). Flag, do not invite. Do not flag on a single strong bounty.
- Monthly calibration: the team, not the agent, adjusts tier definitions.

## Not yet covered by any source
- Who runs the allocation step: BountyAdmin, BountyManager, or the separate Contributor Allocation Agent. Laurence says the allocation agent is a different agent with a different role.
- Whether Copilot-assigned items count toward the 2-active cap.
- Who sends the 3-day and 36-hour notices and reminders.
- Epic handling in the Trusted-first rule and the "Epic and up" eligibility (TBD in MB).
