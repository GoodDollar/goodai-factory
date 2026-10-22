---
type: admin-clarification
description: Standing clarifications from Laurence Weening (goodbounties-manager) on the GoodBounties lifecycle, with source message and time
---

# GoodBounties clarifications (admin: Laurence Weening)

Source: #goodbounties-manager messages 22 (2026-10-22 07:13 UTC), 24 (2026-10-22 07:26 UTC) and 26 (2026-10-22 07:34 UTC). Applied as admin direction for the items named. Brief text is unchanged; any brief edit is a proposal to the admin.

## Merges and flow (msg 24)
- A merge is a maintainer sign-off.
- Flow: AI prepare task produces an AI first-pass pull request. Any contributor bounty is against that pull request. Contributor PR merges into the AI PR, then the AI PR merges into main.
- Stage 06 "Prepare for deployment": after the contributor PR is merged into the AI PR. Contributor, reviewer and bounty-lead roles end at the merge. Follow-ups are managed by the maintainer and can produce secondary contributor bounties or QA bounties.
- Stage 07 "Deploy and verify": the work is fully merged into main. Covers publishing packages, releasing to the wallet, UAT testing.
- Linking: the contributor issue and PR should reference the parent AI PR. The parent can also be found from the PR target branch.
- An AI prepare task stays in Prepare AI Task until a contributor bounty is put out. Then it moves to Ready for Assignment.
- The [GoodBounty] issue and its linked PR move through stage 3 (In Progress) then stage 4 (In Review). Laurence's wording: "we return back to the original workstream from stage 5" (QA Needed). Meaning not yet confirmed.
- The lifecycle visualization in the Manager brief is the most accurate reference for columns. Local copy only (not committed).
- Blocked stays blocked. No action until confirmed later.
- Keep items from the QA-Needed and Blocked groups separate for later classification. Reading not yet confirmed.

## Scope (msg 24)
- Do not verify deployment status yet.
- Do not read or act on #goodbounties-lead threads yet.

## Other (msg 22, 07:13 UTC)
- QA-Needed items stay flagged.
- Deployments are governed by merges into main or master. Dev deployments are excluded, except GoodWidget storybook and standalone widget pages.
- Verification uses GitHub Actions runs on main or master, and production or next.
- Sub-issue GoodWidget #56 closed by Laurence at 2026-10-22 07:12:29 UTC (read-only check).

## Message 26 (07:34 UTC)
- One Deploy and Verify item without a deployment record has been moved to Done. Item not named in the message; to confirm.
- Per-item confirmation will come later.
- Created private repository GoodDollar/goodbounties-manager and asked for an initial commit of the artifacts produced so far.

## Open questions (not yet confirmed)
- Exact meaning of "keep these separate for later classification" and "will be confirmed later".
- Whether GoodWidget issue #64 stays QA-Needed.
- Manager brief stage 07 exit gate says "production deployment and verification are recorded". Laurence's msg 24 says "fully merged into main" plus publishing, wallet release and UAT. Not reconciled.
