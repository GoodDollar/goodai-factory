---
type: decision-topic
description: Reasoning and wording history for GoodBounties lifecycle decisions (flow, stage meanings, Blocked label, lead and parent rules) from Laurence's clarifications, with message IDs. Current rules are in instructions.prepend.md.
---

# Lifecycle decisions (context)

Admin decisions (Laurence Weening) in #goodbounties-manager, kept here with their wording and reasoning. The current rules are in /workspace/agent/instructions.prepend.md. Each entry has a decision ID listed in [decision-log.md](decision-log.md). Brief text is unchanged; any brief edit is a proposal to the admin.

## Flow and merges
- D-003 (msg 24, 2026-10-22 07:26 UTC): A merge is a maintainer sign-off. AI prepare task produces an AI first-pass pull request (PR). A contributor bounty targets that PR. The contributor PR merges into the AI PR, then the AI PR merges into main.
- Linking: the contributor issue and PR should reference the parent AI PR. The parent can also be found from the PR target branch.
- D-006 (msg 24): An AI prepare task stays in Prepare AI Task until a contributor bounty is put out. Then it moves to Ready for Assignment.
- D-006 (msg 24): The [GoodBounty] issue and its linked PR move through In Progress (03) then In Review (04). Laurence's wording: "we return back to the original workstream from stage 5" (QA Needed). Meaning not yet confirmed.
- The lifecycle visualization in the Manager brief is the most accurate column reference. Local copy: goodbounties/rules/manager-brief-visualization.png.

## Stage meanings
- D-004 (msg 24, 30): Stage 06 Prepare for Deployment starts after the contributor PR is merged into the AI PR. Contributor, reviewer and bounty-lead roles end at the merge. Follow-ups are managed by the maintainer and can produce secondary contributor bounties or QA bounties. It is a feedback loop of follow-ups, leftovers, fix-now or fix-later choices, and what blocks deployment. Aim: most items handled in stages 03-05 so the loop gets shorter.
- D-005 (msg 24, 30): Stage 07 Deploy & Verify covers the work fully merged into main or master, moving into staging or production. Covers publishing packages, releasing to the wallet, and UAT testing. Flagged and determined ready first. May include a staging environment for UAT. Not all CI/CD is set up yet.
- Not reconciled: the Manager brief's stage 07 exit gate says production deployment and verification are recorded. Laurence's msg 24 says "fully merged into main" plus publishing, wallet release and UAT. See [open-questions.md](open-questions.md).
- D-007 (msg 24, 30): Blocked is a label, not a stage. A workstream keeps its stage and the blocked state is shown by label. The board Blocked column is kept for now. Blocked stays blocked, with no action until confirmed later.
- D-008 (msg 22, 24): QA-Needed items stay flagged. Keep the QA-Needed and Blocked groups separate for later classification (meaning of "later classification" not yet confirmed).
- D-009 (msg 22): Deployments are governed by merges into main or master. Dev deployments are excluded, except GoodWidget storybook and standalone widget pages. Verification uses GitHub Actions runs on main or master, and production or next.
- D-010 (msg 30): main/master is dev in most setups. Some repos may not follow this yet.
- D-011 (msg 24, scope): Do not verify deployment status yet. Do not read or act on #goodbounties-lead threads yet.

## Stage 01 and 02 details
- D-016 (msgs 40-46): Stage 01 starts with a [Feature] issue. Chain: [Feature] -> [Plan] (AI reference for execution and initial draft PR) -> [GoodBounty] (contributor bounty, mostly discussed in #goodbounties-lead, which BountyManager cannot read). The [Draft] marker is a title prefix, possibly also a label. Removing it is the spec approval signal, given by a maintainer. The AI PR stays in draft.
- D-016 (msg 46): Stage 02 starts when the contributor bounty is ready for applications in its comments.
- D-056 (msgs 162, 164, 14:17 UTC, admin; D-042 is already used for GoodWidget#64): The [GoodBounty] issue is the trigger. Once it is assigned, the [Feature] and its [Plan] move to In Progress. The [Feature] assignee is the accountable person (D-012), not the trigger. Written into instructions.prepend.md on 2026-10-29 (D-057). Applied to GoodWidget#243: a wrong move to In Progress (on the [Feature] assignee) was reverted to Prepare AI Task at 14:18 UTC. GoodWidget#257 ([GoodBounty], assigned to edehvictor, In Progress) is the trigger for #243 and its plan #244. Whether to move #243 and #244 now is pending admin answer.
- D-014 (msg 36): Copilot-assigned items default to stage 01 (AI Prepare task).
- D-014 (msg 36): Review replies: use "changes requested" review events, not only comments.

## Field and role rules
- D-012 (msgs 32-34): Accountable lead (confirmed) = assignee of the [Feature] issue. Without a clear lead the item is unconfirmed. Stage 06 lead defaults to L03TJ3 until a lead is assigned on the PR or issue. Notion workstream tickets or outside conversations may name blueogin.
- D-013 (msgs 32-34): Title prefixes are inconsistent. Internal workstreams do not follow the GoodBounties prefix. Normalize to lower case for matching. Titles are not rewritten on GitHub without approval. Unprefixed items involving only L03TJ3, blueogin, sirpy and Copilot (bots excluded) are likely internal: 37 of 81 unprefixed items on 2026-10-22. Heuristic only, not a label.
- Next-action owner, next action, blocker and source links: to be taken one at a time (not yet defined).

## Parent and accountability (msg 94, 2026-10-23 09:18 UTC)
- D-041: Parent issues stay In Progress until all sub-issues move through their stages and are confirmed closed or deployed. Sub-issues can be taken up and closed separately from the parent.
- D-041: If a parent has been In Progress for more than 1 week with no sub-issue updates, request feedback or a status update. The accountable person is the parent issue's assignee. If there is none, ping Laurence in Slack.
- D-041: GitHub pings are allowed, but everyone should also get a focused Slack ping. Member and admin list to follow (not yet received).

## Source of truth (msg 76)
- D-028: Live GitHub is the source of truth. The local snapshot is for reasoning and mapping and must be kept up to date.
- D-028: Links are required on first mention of any issue or PR in a message.

## QA and UAT (msg 36, 2026-10-22 08:19 UTC)
- QA results are PR comments headed "QA Report", "QA Retest" or "QA Report (final)". Example: GoodSDKs PR #69 (2026-10-12/13). QA requests are lead comments titled "QA Bounty".
- Staging and UAT are tracked in linked Notion pages. Candidate sources: GitHub workstreams board, sprint-planning board. Request UAT references when an item reaches stage 07.

## Board data (msg 30, 2026-10-22 07:45 UTC)
- The board reference in working files is stale. Update it to the Notion briefs and these clarifications. Scripts follow board/stages.js as the single stage map.
- The board must support fetching all needed details; GraphQL is preferred (D-049).
