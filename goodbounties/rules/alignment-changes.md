> Historical, superseded. Not a source of policy. Current standing rules: agents/bounty-manager/instructions.prepend.md.

# GoodBounties: what must change to align the documents (proposal, 2026-10-22)

Proposal only. Nothing here has been applied to Notion or GitHub. Each change needs an admin decision or an owner's edit. Document IDs and sources are in leading-rules.md.

Basis: Laurence Weening's direction (Slack #goodbounties-manager, 2026-10-22 05:30 UTC): Allocation rules (AR) leads for assignment; the 2-active-assignment cap applies; the Manager brief (MB) assignment section is empty and defers to connected documents.

## A. Changes to MB (Manager brief, last edited 2026-10-15T05:34Z)

| # | Where in MB | Current text | Proposed change | Reason |
|---|---|---|---|---|
| A1 | Prepare AI Task area, collapsed eligibility child note | "only one bounty active per contributor" (framed as TBD/suggestion) | Remove, or replace with a pointer to AR "Contributor eligibility filters" | Conflicts with AR "No one holds more than 2 active assignments" and with admin direction |
| A2 | Same note | "up to Rare available for newcomers" (labeled Suggestion) | Remove, or point to AR tier ladder (new contributors start on Basic or Common) | Conflicts with AR tier ladder |
| A3 | "Assignment and contributor eligibility" heading | Empty | Add one line: "Assignment rules: see Contributor Allocation Agent: Rules (page 3f9f2582-...)." | Matches Laurence's "rules are fulfilled by the connected documents" |
| A4 | Reminder section | Reminders to Lead, Contributor, Reviewer, Maintainer | No text change needed for the brief; sending them is a separate authority question (see D1) | Our standing instructions forbid messaging people until an admin lifts it |
| A5 | Blocked state | Column status is implied as a board state | Decide Blocked as label or column (see C1) | Board uses Blocked as a column (9 items); MB says label |

## B. Changes to AR (Allocation rules, last edited 2026-10-15T10:52Z)

| # | Where in AR | Current text | Proposed change | Reason |
|---|---|---|---|---|
| B1 | Hard rules | "No one holds more than 2 active assignments at once" | Define "active" (see C2) | Undefined term; counts differ by definition |
| B2 | Growth brief (Contributor Growth & Payments, page 3f9f2582-32f0-81e1-a3a0-c437b10c2e5d, last edited 2026-10-15T10:52Z) | "Members see Rare, Mythic and Legendary bounties before they open to everyone" | Add Epic between Rare and Mythic in that sentence, and in AR "Rare, Mythic and Legendary go to Trusted OS Contributors first" | Laurence (2026-10-22 05:57 UTC) confirmed Epic is included, after Rare and before Mythic. Both documents currently omit it. |
| B3 | Role and authority | AR describes "Assign the Contributor" and "Assign the Reviewer", status "Assigned" | Add a header line: this rule set governs the Contributor Allocation agent (a separate agent). BountyManager's role is oversight and recommendation only. | Conflicts with BountyManager's instructions; Laurence said the allocation agent is a different agent (see C5) |
| B4 | Tier ladder / newcomer | New contributors start on Basic or Common | No change; this is the leading rule | Confirmed as leading |
| B5 | Payment | "Work is paid on merge only" | State explicitly that payment timing is separate from the board Done state in MB | Could be read as Done = paid; MB says Done = verified in production (see C6) |
| B6 | Risk minimum and tiers | Funds, smart contracts, identity or user data = Rare minimum | Confirm the Epic and Legendary eligibility rule (see C3) | MB shows "Epic and up" eligibility as TBD |
| B7 | Agent name | AR does not name the agent | No change here; name is set in BL (see C7) | |

## C. Open decisions for admins (no document can be aligned until these are answered)

| # | Decision | Documents affected | My recommendation (for admin review) |
|---|---|---|---|
| C1 | Is Blocked a board column or a label? Board has 9 items in Blocked column. MB says it should be a label with the real stage kept in its column. | MB section on states; board field options | Keep one. The label route keeps the stage visible. Admin to choose. |
| C2 | What counts as an "active assignment" for the cap? Options: (a) In Progress + In Review only; (b) also QA-Needed and Deploy and Verify; (c) also count Copilot. | AR hard rule; board | Current counts from raw board data (open or merged items, not closed): (a) no human over 2; (b) L03TJ3 8, edehvictor 5, blueogin 5, sirpy 3 over 2; Copilot 4 in (a), 15 in (b). Needs an admin ruling on the definition and on Copilot. |
| C3 | Epic and Legendary eligibility and risk-minimum wording (MB "Epic and up" is TBD). | MB; AR tier and eligibility sections | Admin to set; AR currently lists Epic in the tier table only. |
| C4 | Epic in Trusted-first rule | AR B2; Growth brief | Resolved by Laurence (2026-10-22 05:57 UTC): Epic included, between Rare and Mythic. Edit both documents. |
| C5 | Is BountyManager ever to hold allocation authority, or is that always a separate agent? | AR role text; BountyManager instructions | Separate agent; BountyManager stays recommendation-only. Needs confirmation (Laurence's message suggests this). |
| C6 | Done vs payment wording. | MB state definitions; AR payment rule | Keep both. State that Done means verified in production and payment follows merge. |
| C7 | Agent name in BL: "@OpenClaw" vs current name BountyManager. | BL starter-kit, "Running a bounty" step | Confirm the correct handle; update BL. If OpenClaw is a different agent, say so. |
| C8 | Copilot assignments: do they count toward the cap, and are they assignees a human can hold? | AR cap; board practice | Admin to decide. Copilot is 46 of 149 board assignee entries. |
| C9 | Who sends the 3-day and 36-hour notices and the MB reminders? | AR timers; MB reminders | Owner needed. Currently no document names a sender. |

## D. Authority conflicts (our own instructions)

| # | Conflict | Source | Status |
|---|---|---|---|
| D1 | MB reminders and AR notices involve messaging contributors and leads. Our instructions prohibit this until an admin lifts a specific item. Laurence's 2026-10-22 message asks us to make sure relevant people are notified; it does not name a specific item lifted. | instructions.prepend.md "Do not"; Laurence message | Needs explicit admin lift, per item. |
| D2 | Write access to the GoodBounties board. Laurence's message says we are expected to maintain the board. Our instructions prohibit GitHub and board changes until lifted. | instructions.prepend.md; Laurence message | Needs explicit admin lift. I have made no board writes. |
| D3 | Slack read scope. #goodbounties-lead threads are read-only for us, but I have not yet read them. | instructions.prepend.md; BountyAdmin message | Need to confirm access and whether to include threads. |

## E. Facts checked against the board (2026-10-22 snapshot)

- 170 board items; Done 39 (1 with repo item still open: GoodWidget#56).
- 26 board items closed or merged but not in Done (see snapshot/archive/2026-10-22/summary.md, readings). Most are closed Prepare AI Task items.
- Blocked: 9 items.
- Cap check: see C2.
- 81 open issues and 88 open PRs in the eight repos are not on the board. GoodServer and GoodProtocol have no board items.
- 6 open issues carry "Future GoodBounty" and are not on the board.
- 3 items carry a GoodBounties tier label and are not on the board: GoodWeb3-Mono#270 (Epic), GoodWeb3-Mono#275 (QA), GoodCollective#315 (Common).
- Several merged PRs on the board (Deploy and Verify, or Blocked) close issues that are still open and on the board at an earlier stage. Examples: GoodWidget PR#43 / #42, GoodSDKs PR#44 / #43, GoodWidget PR#99 / #80.
- GoodWidget#56 is Done on the board and OPEN in the repo; it was reopened on 2026-07-08 by L03TJ3 after PR#57 closed it.

Full data: /workspace/agent/goodbounties/snapshot/archive/2026-10-22/scan/analysis.md; readings: /workspace/agent/goodbounties/snapshot/archive/2026-10-22/summary.md
