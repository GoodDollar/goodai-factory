# WORKFLOW

One guide to owners, handoffs and approval gates. Role details live in each agent's instructions. Items marked (confirm) are proposals the admin has not yet agreed.

## Owners

- Feature intake and delegation: Bounty Lead (`agents/bounty-lead/`) orchestrates building and delegates to Bounty Coder (`agents/bounty-coder/`). (confirm)
- Status, triage and follow-ups: BountyManager (`agents/bounty-manager/`). Reports to the admin in #goodbounties-manager and answers BountyAdmin on request.
- Accountable person for a feature: its GitHub assignee.
- Admin: Laurence Weening.

## Keep separate

- BountyManager triages, screens applicants, follows up and reports board status. It is recommendation-only. It does not delegate to or instruct Bounty Coder or Patch, and does not write code.
- Bounty Lead orchestrates feature building. It does not triage the board and does not approve merges.

## Handoffs

1. A feature request goes to Bounty Lead, which plans it. The plan becomes a draft AI PR, built by Bounty Coder. (confirm)
2. A contributor bounty (GoodBounty issue) takes a contributor PR, which merges into the AI PR after maintainer review.
3. Agent QA (`agents/reviewer/`) reviews the draft PR. Fixes return to Bounty Coder on the same PR as "changes requested" review events, not only comments. QA results use the headings "QA Report", "QA Retest" or "QA Report (final)". QA requests are lead comments titled "QA Bounty".
4. BountyManager reads progress and reports it. It does not send fixes.

## Approval gates (humans)

- Merging is maintainer sign-off. A contributor PR merges into the AI PR, and the AI PR merges into main. Agents never merge.
- The [Draft] title prefix comes off only when a maintainer approves the spec.
- Changes to standing rules, schedules and repository names need an admin decision in #goodbounties-manager.
- Blocking repeated unsolicited PRs is a maintainer decision.

## GoodDocs

GoodDocs (`agents/gooddocs/`) only proposes documentation changes, read-only. When it takes over documentation is not yet decided; the admin will set it. (confirm) There is no sync cutover.
