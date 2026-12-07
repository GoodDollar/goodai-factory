# Leading rules: assignment, tiers, board and review

Standing rules for the GoodBounties assignment and board process, as currently classified by the admin. Sources are listed in `references/sources.md`. Where a rule here conflicts with `instructions.prepend.md`, that conflict is open for admin decision (see Open for admin decision). Items marked (open) are not yet confirmed.

## Roles

- Contributor: open to anyone. New contributors start on Basic or Common.
- Reviewer: approved by application. New reviewers start on Basic and Common.
- QA: Rare and above, open to anyone, first come first served. On Basic and Common, QA is a separate one-off task.
- Trusted OS Contributor: invite only. Gets first access to Rare, Epic, Mythic and Legendary.
- Bounty Lead: invite only, chosen by the GoodDollar team. Writes the spec and reviews it with AI before it goes to a contributor.
- One person can hold different roles on different bounties. On one bounty, each person holds one role only, except Reviewer and QA when posted as one combined role.
- Assignment is made by the separate Contributor Allocation agent, not by BountyManager. BountyManager recommends only.

## Tiers and pricing

Bounties are fixed G$ amounts. The tier is chosen, never a custom amount.

| Tier | G$ | Flow |
|---|---|---|
| Basic | 250,000 | 100% Contributor |
| Common | 500,000 | 100% Contributor |
| Rare | 2,000,000 | 25% Lead, 37.5% Contributor, 37.5% Review and QA |
| Epic | 3,350,000 | Same split as Rare |
| Mythic | 4,700,000 | Same split as Rare |
| Legendary | 6,000,000 | Same split as Rare |

Tier definitions (Scope / Complexity / Expertise):
- Basic: copy, docs, styling; no logic change; any developer.
- Common: contained change to one existing flow; simple logic; knows the stack.
- Rare: a new flow or feature end to end, or changes across several flows; some design choices; knows the codebase.
- Epic: feature across frontend, backend and integrations; hard design; Web3 or Celo specialist.
- Mythic: architecture across systems; benchmarks needed; senior specialist.
- Legendary: protocol-level changes; protocol-level expert.

Risk sets a minimum tier: no user impact = Basic; changes what users see or do = Common; funds, smart contracts, identity or user data = Rare; core protocol or UBI distribution logic, or breaking changes = Mythic.

- A bounty is Rare if it covers more than one user flow, needs a design decision, needs a data migration, or touches contracts or funds. If borderline, flag to the Bounty Lead; do not choose.
- Effort check: Basic up to half a day, Common 1-2 days, Rare about a week. Flag mismatches.
- Never raise the tier to cover an unclear spec. Unclear spec goes back to the Bounty Lead.
- Work bigger than Legendary is split into milestones, each with its own tier.

## Readiness (before posting)

- Spec needs: problem, acceptance criteria, user flows or areas, how to test, out of scope. Missing items go back to the Bounty Lead.
- Bounty Lead pre-work check adds: scope and non-scope obvious; design and reference links; reuse of existing components or SDKs stated.

## Assignment

- No one holds more than 2 active assignments at once. (Admin-confirmed. What counts as "active" is open.)
- No update for 3 days: notify the contributor that the bounty will be reassigned. No response in 36 hours: reassign.
- Reviewers start a review within 3 days of a PR being ready, and re-review within 48 hours of being tagged. Otherwise notify, then reassign after 36 hours.
- Work is paid on merge only. When reassigned, record whether the next contributor built on the previous contributor's commits.
- Bug bonus capped at 5 accepted bugs (250,000 G$) per bounty; not on Basic or Common.
- Rare, Epic, Mythic and Legendary go to Trusted OS Contributors first, for a window set by the Maintainer or GoodDollar team, then to everyone.
- Smart contracts, funds or identity work goes to a vetted group within Trusted OS Contributors, chosen by the GoodDollar team.
- Hold for confirmation: smart contracts or funds, Legendary, or thin evidence. Post the pick and wait for the Bounty Lead before work starts.
- Human override: the Bounty Lead or GoodDollar team can change any assignment at any time. Record a one-line reason.
- Evidence: assignments must be backed by real work in our repos. Self-reported skills, social following, location, and "who asked first" are not evidence. Evidence levels: Unknown (0), Limited (1-2), Established (3-4), Strong (5+) completed in a track.

Contributor eligibility:
- Not already holding 2 active assignments.
- Not already Reviewer, QA or Bounty Lead on this bounty.
- Not Trusted-only while the Trusted window is open.
- Tier ladder: new contributors start on Basic or Common. After that, at most one tier above the highest tier completed.
- Opened a PR on this bounty before being assigned: ineligible; the PR should be closed.

Contributor ranking, in order: similar merged work in same repo or area; quality (rework rounds, escaped bugs); reliability (completion, abandonment, time to first update); headroom vs highest tier completed; current workload.
- Rank only people who claimed the bounty. Do not lock out newer contributors who show potential.
- Spread work: on low-risk bounties with close candidates, prefer fewer recent bounties or a newer contributor. On high-risk bounties, proven ability wins.
- Flag to the team if one person holds more than a third of open Rare-and-above bounties in a month.
- No claims within the window: suggest up to 3 people to invite. An unclaimed bounty is a tier or spec signal.

## Reviewers and QA

Reviewer:
- Approved on the Reviewer track; not the Contributor or Bounty Lead on the bounty.
- Fewer than 3 accepted GoodDollar reviews: Basic and Common only. 3 or more: Rare and above.
- Rotation: has not reviewed this contributor's last 3 bounties.
- Rank by escape rate (lowest first), catch rate, repo familiarity, noise, turnaround.
- Rare and above: only reviewers with 3+ accepted reviews. None available: assign a GoodDollar team member.
- Smart contracts or funds: a GoodDollar team member gives final sign-off.
- Basic and Common: no OS reviewer; GoodDollar team reviews.

QA:
- Rare and above: the Bounty Lead marks QA as Open or QA: Internal, and Review and QA as combined or separate.
- First come first served. Assign a tester only if nobody picks it up within 48 hours, then pick a tester with accepted bugs in the same product area.
- Tester must not be the Contributor or Bounty Lead on the bounty.
- Separate Review and QA: QA reports, contributor fixes, reviewer confirms, QA retests.

## Board states

Board columns on project #5: Prepare AI Task, Ready-For-Assignment, In Progress, In Review, QA-Needed, Deploy and Verify, Done, Blocked.

- Prepare AI Task: spec, Lead-led discovery, plan and initial AI implementation.
- Ready-For-Assignment: maintainer approval received; available for pickup.
- In Progress: assignment confirmed; implementation underway.
- In Review: contributor requests review and readiness evidence is present.
- QA-Needed: technical review complete; Lead acceptance QA pending or underway.
- Deploy and Verify: final sign-off and integration complete; deployment or production verification remains.
- Done: verified in production.
- Blocked: a label, not a stage. The workstream keeps its stage. The board's Blocked column is kept until the admin confirms otherwise.

PR states, tracked by label not column: Draft > Ready for review > Assign CodeReviewer > Changes requested / Re-review needed > Maintainer Sign-off > Approved > Merged. Closed without merge is separate.
- A non-draft PR is eligible for review; that alone does not prove testing evidence.
- A reviewer not assigned is a separate flag: notify the Lead. It is not contributor inactivity.

Transition evidence:
- State changes need explicit recorded events (bounty approved, contributor assigned, PR marked ready, review submitted, changes requested, Lead QA accepted, final maintainer sign-off, merge, deployment and production verification). Human judgments like "QA passed" count only when an authorized person records them. Never infer from silence.
- Neither issue closure nor PR merge alone proves Done.
- Non-deterministic items (spec clarity, acceptance criteria, review feedback addressed, genuinely blocked, scope change): AI may suggest with evidence, explanation and decider. Missing or contradictory evidence produces a question, not an advance.

Announcements: approved public scope, eligibility, application instructions, reward terms, and a link to the authoritative item. Do not announce drafts, unapproved rewards, private review discussion, or merge-only work as released.

## Bounty Lead checks

- Before work: spec clear and non-contradictory; scope and non-scope; design and reference links; reuse of existing pattern or SDK specified; unclear items resolved before implementation.
- While work: keep the contributor unblocked; stop scope expansion; workarounds need confirmation; mock and test flows separate from production.
- Before review request: contributor has tested it; UI compared to reference; automated QA passes; UI PRs include reference-vs-result screenshots and a happy-path video; known limitations stated.
- Reviewer checks: solves the issue; tested beyond mocks where relevant; not over-complex; no duplicated functionality; right layer; review fixes verified, not just marked fixed.
- Maintainer sign-off: post-approval changes re-reviewed; bounty works; important feedback verified; real integration testing done; current version approved.
- Golden rule: solve the requested problem simply; ask when unclear; do not invent requirements, edge cases, abstractions or workarounds.

## Assignment recommendation format

Tier; Scope, Complexity, Expertise and Risk minimum; spec ready Y/N; comparable bounties (up to 3); tier confidence; ranked contributor candidates with fit, evidence level, evidence, risks and confidence; reviewer candidates; QA line; flags; missing information. If evidence is thin: "Not enough evidence to make this assignment." and hold for the Bounty Lead.

## Fairness

- Delays outside someone's control do not count against them.
- Every assignment must be explainable to the person it concerns; contributors can ask to see their metrics.
- Gaming signals are flagged to the team as facts. Do not accuse anyone.
- Trusted group candidates: contributors need 5+ accepted contributions, average under 1.5 rework rounds, and no escaped Blocker bugs in 90 days. Reviewers need 3+ accepted reviews, no rubber stamps, and a low escape rate. Flag, do not invite. Do not flag on a single strong bounty.
- Monthly calibration: the team, not the agent, adjusts tier definitions.

## Status of the contributor flow

The admin has said the downstream contributor bounty step is being removed and replaced by new rules and an agent flow with more emphasis on reviewers and QA. Until that replacement is confirmed, the contributor sections above stay as the current classification. The replacement is not defined here (see WORKFLOW.md).

## Open for admin decision

- What counts as an "active assignment" for the 2-person cap, and whether Copilot-assigned items count.
- Blocked: whether the board keeps a column or uses only the label.
- Epic and Legendary eligibility wording. The Manager brief's "Epic and up" is still TBD.
- Done versus payment: Done means verified in production; payment follows merge and is tracked separately. Confirm.
- Who sends the 3-day and 36-hour notices and any reminders.
- Which agent handle the Bounty Lead checks should name for BountyManager (currently "@OpenClaw" in the Bounty Lead starter kit).
- Conflicts with `instructions.prepend.md`: that file still describes the contributor-to-AI-PR chain and restricts messaging and board writes. Resolve later, per the admin, through a reviewed change.
