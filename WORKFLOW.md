# WORKFLOW

One guide to owners, handoffs and approval gates. Role details live in each agent's instructions. Items marked (confirm) are proposals the admin has not yet agreed. The downstream contributor bounty step is removed from this flow. Bounty Coder's draft PR replaces it. Hands-on QA runs before that draft PR is opened; Sourcery/Copilot review stays after it. Other review triggers are still open (see Open questions).

## Owners

- Feature intake, planning and delegation: Bounty Lead (`agents/bounty-lead/`).
- Plan drafting and building: Bounty Coder (`agents/bounty-coder/`), which drafts the execution plan, turns the approved plan into a BountyCoder draft PR and applies fixes.
- Design: Design Agent (`agents/design-agent/`), which produces and revises the Penpot design for human sign-off.
- Pre-PR hands-on QA: BountyQA (`agents/bounty-qa/`), an agent group with its own checkout that the Bounty Lead dispatches QA jobs to. Procedure: `agents/bounty-qa/qa-runbook.md`.
- Pull request review: Sourcery/Copilot, then humans. A separate Reviewer agent is not part of the pilot.
- Status, triage and follow-ups: BountyManager (`agents/bounty-manager/`). Its role and limits are in its own instructions.
- Accountable person for a feature: its GitHub assignee.
- Admin: Laurence Weening.

## Keep separate

- BountyManager triages, screens applicants and follows up. Its role and limits are in `agents/bounty-manager/instructions.prepend.md`.
- Bounty Lead orchestrates feature building. Its role is in `agents/bounty-lead/`. It does not triage the board and does not approve merges.

## Handoffs

1. A feature request goes to Bounty Lead, which writes the `[Feature]` spec. While clarifying intent and design, the flows to verify are listed in the acceptance criteria, each marked deterministic (Playwright test in the repo, mocked or fixture states) or hands-on (real click-through against a simulated wallet on a private fork). The human Bounty Lead signs off the description, the QA scope and the design.
2. Bounty Coder drafts the execution plan. The Lead agent approves it and posts the `[PLAN]` sub-issue after human feedback. Bounty Coder then builds the approved plan.
3. After build and local checks, Bounty Coder commits the candidate to the approved workstream branch (no PR yet) and sends the Lead a QA request: job ID, issue, repo, branch, exact SHA, acceptance checks, launch instructions and the approved design reference where relevant. Changes that affect user-visible or runtime behavior need hands-on QA. The request carries the hands-on checks; the Coder reports the deterministic Playwright results itself.
4. The Lead dispatches QA, which tests that exact SHA in a separate checkout. Its result (Pass, Fail, Blocked or Not run, with evidence) returns through the Lead to the same Coder job. The same Coder fixes failures on the same branch and requests a retest on the new SHA. If required QA fails, is blocked, or passed on an older SHA, no PR is opened, including a draft.
5. On a QA pass for the current head, Bounty Coder opens the BountyCoder draft PR with the QA evidence. Sourcery/Copilot review follows. Fixes from review go back to Bounty Coder on the same PR as "changes requested" review events. (confirm)
6. BountyManager reads progress and reports it. It does not send fixes and does not review.

One-off tests: a human asks the Lead to test a widget or flow with no feature build. The Lead dispatches BountyQA against the named ref and exact SHA, and returns the result in the same thread. Findings are bug or patch work, drafted on `AGENT_BUG_TEMPLATE.yml` or `AGENT_PATCH_TEMPLATE.yml` after human approval and handed to GdPatchAgent. Patch and bug work: GdPatchAgent has no BountyQA route. It sends a QA request (job ID ending in the short SHA, issue, repo, branch, exact SHA, checks from the confirmed issue items, launch instructions) to the Lead by agent message, for patches the Lead delegated and for requests humans made to it directly. The Lead dispatches BountyQA and returns the result to GdPatchAgent under the same job ID; fixes go back to GdPatchAgent. BountyQA is agent execution and does not replace required human QA (`CONTRIBUTING.md`). Templates come from `GoodDollar/.github`: `FEATURE_REQUEST.yml`, `GoodBounties-QA-Template.md`, `AGENT_BUG_TEMPLATE.yml`, `AGENT_PATCH_TEMPLATE.yml`, `PULL_REQUEST_TEMPLATE.md`.

## Approval gates (humans)

- Human decisions: the `[Feature]` description, QA scope and design (intent clarification and design stage), feedback on the plan, second-opinion QA, and merge. After the plan is approved, the agents run the rest without human sign-off: QA, the draft PR, fixes, Sourcery/Copilot review rounds and review-thread replies. The human gets one short status line per milestone.
- Merging into main is maintainer sign-off. Agents never merge.
- Candidate and retest commits may be pushed to the approved workstream branch before a PR exists, under the approved build assignment. This grants no default-branch, PR-comment or merge authority.
- The [Draft] title prefix comes off only when a maintainer approves the spec.
- Changes to standing rules, schedules and repository names need an admin decision in #goodbounties-manager. A rule in an open pull request is not in force until it merges.

## GoodDocs

GoodDocs (`agents/gooddocs/`) turns verified product changes and known documentation gaps into pull requests on `main` of this repository. A human reviews and merges; GoodDocs never merges or publishes. The GitBook admin owns the sync cutover of `docs/gooddocs/` to the existing GitBook space; until it is verified the GitBook space is authoritative. Intake is manual: humans in the GoodDocs channel, or a Lead handoff by agent message. When GoodDocs takes over documentation automatically is not yet decided; the admin will set it. (confirm)

## Open questions

- A separate Reviewer agent. (admin)
- The GoodDocs takeover trigger. (admin)
