# WORKFLOW

One guide to owners, handoffs and approval gates. Role details live in each agent's instructions. Items marked (confirm) are proposals the admin has not yet agreed. The downstream contributor bounty step is removed from this flow; its replacement is not yet defined (see Open questions).

## Owners

- Feature intake and planning: Bounty Lead (`agents/bounty-lead/`). (confirm)
- Building: Bounty Coder (`agents/bounty-coder/`), which turns the plan into a draft AI PR and applies fixes. (confirm)
- Review and QA: Reviewer (`agents/reviewer/`) and agent QA, with emphasis on these roles. (confirm)
- Status, triage and follow-ups: BountyManager (`agents/bounty-manager/`). Reports to the admin in #goodbounties-manager and answers BountyAdmin on request.
- Accountable person for a feature: its GitHub assignee.
- Admin: Laurence Weening.

## Keep separate

- BountyManager triages, screens applicants, follows up and reports board status. It is recommendation-only. It does not delegate to or instruct Bounty Coder or Patch, does not review or QA code, and does not write code.
- Bounty Lead orchestrates feature building. It does not triage the board and does not approve merges.

## Handoffs

1. A feature request goes to Bounty Lead, which writes the spec and plan. (confirm)
2. Bounty Coder builds the plan into a draft AI PR. (confirm)
3. Reviewer and agent QA review the draft PR. Review and QA outcomes are recorded as "changes requested" review events, not only comments. QA results use the headings "QA Report", "QA Retest" or "QA Report (final)". QA requests are lead comments titled "QA Bounty". (confirm)
4. Fixes from review or QA go back to Bounty Coder on the same PR, as "changes requested" review events. Reviewers re-review after fixes. (confirm)
5. BountyManager reads progress and reports it. It does not send fixes and does not review.

## Approval gates (humans)

- Merging into main is maintainer sign-off. Agents never merge.
- The [Draft] title prefix comes off only when a maintainer approves the spec.
- Changes to standing rules, schedules and repository names need an admin decision in #goodbounties-manager.

## GoodDocs

GoodDocs (`agents/gooddocs/`) only proposes documentation changes, read-only. When it takes over documentation is not yet decided; the admin will set it. (confirm) There is no sync cutover.

## Open questions

- The replacement flow for the removed contributor bounty step, and the reviewer and QA rules that replace it. (admin)
- Intake and delegation owners above. (admin)
- The GoodDocs takeover trigger. (admin)
