# WORKFLOW

One guide to owners, handoffs and approval gates. Role details live in each agent's instructions. Items marked (confirm) are proposals the admin has not yet agreed. The downstream contributor bounty step is removed from this flow. Bounty Coder's draft PR replaces it; review and QA triggers are still open (see Open questions).

## Owners

- Feature intake, planning and delegation: Bounty Lead (`agents/bounty-lead/`).
- Plan drafting and building: Bounty Coder (`agents/bounty-coder/`), which drafts the execution plan, turns the approved plan into a BountyCoder draft PR and applies fixes.
- Design: Design Agent (`agents/design-agent/`), which produces and revises the Penpot design for human sign-off.
- Review and QA: Reviewer (`agents/reviewer/`) and agent QA, with emphasis on these roles. (confirm)
- Status, triage and follow-ups: BountyManager (`agents/bounty-manager/`). Its role and limits are in its own instructions.
- Accountable person for a feature: its GitHub assignee.
- Admin: Laurence Weening.

## Keep separate

- BountyManager triages, screens applicants and follows up. Its role and limits are in `agents/bounty-manager/instructions.prepend.md`.
- Bounty Lead orchestrates feature building. Its role is in `agents/bounty-lead/`. It does not triage the board and does not approve merges.

## Handoffs

1. A feature request goes to Bounty Lead, which writes the `[Feature]` spec. The human Bounty Lead signs off the description and the design.
2. Bounty Coder drafts the execution plan. The Lead agent approves it and posts the `[PLAN]` sub-issue after human feedback. Bounty Coder then builds the plan into a BountyCoder draft PR.
3. Reviewer and agent QA review the draft PR. Review and QA outcomes are recorded as "changes requested" review events, not only comments. QA results use the headings "QA Report", "QA Retest" or "QA Report (final)". QA requests are lead comments titled "QA Bounty". (confirm)
4. Fixes from review or QA go back to Bounty Coder on the same PR, as "changes requested" review events. Reviewers re-review after fixes. (confirm)
5. BountyManager reads progress and reports it. It does not send fixes and does not review.

## Approval gates (humans)

- Merging into main is maintainer sign-off. Agents never merge.
- The [Draft] title prefix comes off only when a maintainer approves the spec.
- Changes to standing rules, schedules and repository names need an admin decision in #goodbounties-manager. A rule in an open pull request is not in force until it merges.

## GoodDocs

GoodDocs (`agents/gooddocs/`) turns verified product changes and known documentation gaps into pull requests on `main` of this repository. A human reviews and merges; GoodDocs never merges or publishes. The GitBook admin owns the sync cutover of `docs/gooddocs/` to the existing GitBook space; until it is verified the GitBook space is authoritative. Intake is manual: humans in the GoodDocs channel, or a Lead handoff once its route is verified. When GoodDocs takes over documentation automatically is not yet decided; the admin will set it. (confirm)

## Open questions

- The reviewer and QA rules and triggers. (admin)
- The GoodDocs takeover trigger. (admin)
