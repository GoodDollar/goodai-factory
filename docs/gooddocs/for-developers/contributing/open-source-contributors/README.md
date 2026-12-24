---
description: >-
  AI agents build, test and fix GoodDollar bounties. Human contributors bring
  the second opinion and the real-user testing that agents can't.
---

# Open Source Contributors

GoodDollar bounties run through an AI-assisted factory. AI agents plan, build, test and fix each feature. Human contributors make sure the result is ready for real users. You do not need to write the first draft. You need to own the final quality.

How the workflow is structured:

#### Every bounty follows the same path:

```
Feature / spec
→ AI agents build, test and fix, with pre-PR QA
→ Draft pull request
→ Maintainer-requested automated review and fixes
→ Bounty Lead confirms the PR checks
→ Ready for review: human Review & QA assigned
→ AI agents fix, human re-checks
→ Maintainer sign-off
→ Merge & payout
```

| Stage                       | Who                   | Responsibility                                                                                                  |
| --------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------- |
| Spec                        | Bounty Lead           | Writes the feature spec, the acceptance criteria and the QA scope, and signs off the design                     |
| Build, test and fix         | AI agents             | Plan, build and test the feature, run QA before the pull request, and open it as a draft                        |
| Automated review            | Copilot, Sourcery     | Review the pull request when a maintainer requests it. The AI agents address the findings                       |
| Draft-to-review gate        | Bounty Lead           | Checks that the evidence is in place and confirms it in a comment on the pull request                           |
| Review & QA                 | Review/QA contributor | Assigned once the pull request is ready for review. Gives a second opinion on the code and tests the feature as a real user would |
| Fixes and re-check          | AI agents, then you   | The agents fix your findings on the same pull request. You re-check on the new commit                           |
| Maintainer sign-off         | GoodDollar maintainer | Approves the final merge                                                                                        |

{% hint style="info" %}
Technical review is a second opinion. It happens after the AI agents have reviewed and fixed the pull request, so you are looking for what they missed.
{% endhint %}

***

### The draft-to-review gate

Every pull request is opened as a draft. It only becomes **Ready for review**, and a human reviewer is only assigned, after the Bounty Lead has confirmed that the checks are done.

The canonical checklist lives in the pull request template and the contributing rules. Use those; this page only summarises them.

→ [Draft-to-review checklist](https://github.com/GoodDollar/.github/blob/master/.github/PULL_REQUEST_TEMPLATE.md#draft-to-review-checklist)\
→ [Contributing rules: open a draft, then pass the review gate](https://github.com/GoodDollar/.github/blob/master/CONTRIBUTING.md#3-open-a-draft-then-pass-the-review-gate)

The checklist has eight checks:

1. The work was assigned, follows the approved scope and meets the acceptance criteria
2. The title and repository conventions are followed, and the author reviewed their own changes
3. The change was self-tested, with proof of the manual flow
4. Automated QA, tests, lint, type checks and builds pass
5. UI/UX work is compared with the reference, with reference-vs-result screenshots and a happy-path video
6. Documentation is updated, and known limitations and untested areas are stated
7. The maintainer-requested Copilot review is completed and addressed
8. The Bounty Lead confirmed these checks in the pull request

How the gate is applied:

* The Bounty Lead's confirmation is a comment on the pull request, linked in the **Lead confirmation link** field, before the pull request is marked ready or a reviewer is assigned
* Missing required evidence is not a pass. A check that does not apply needs a reason
* The Bounty Lead verifies that the applicable evidence and conditions are in place. They do not re-run every automated check themselves
* Tests run by an agent are labelled as agent execution. They are never presented as human QA
* A manual test that someone reports, without screenshots or video attached, is a claim and not test evidence

***

### The Roles

**Review & QA** is the role open to contributors today. Bounty Lead and Maintainer are reached by invitation: they are not open assignments, and there is no automatic promotion. On a single bounty, you hold one role.

#### Review/QA contributor

You are the human check after the agents have done their work. Technical review and QA are one role: you review the code as a second opinion, and you test the feature the way a real user would. Your findings go back to the agents, who pick them up and fix them.

→ [Read the full Review & QA guide](review-and-qa-role.md)

#### Bounty Lead

You own the feature. You write the spec and check it with AI so it is ready for the agents to build. You sign off the description, the QA scope and the design, and you confirm the draft-to-review checks on the pull request before it goes to Review & QA.

Bounty Leads are invited by the GoodDollar team.

#### Maintainer

You assign the work, request the automated review, give the final sign-off and keep the merge and release authority.

Maintainers are reached by invitation from the GoodDollar team.

***

### How to take part

The factory works from a Slack workspace. Access starts as an invitation as a **Trusted OS Contributor**, and the feature bounties that are available are shared there. Start with the bounties that are available to you on the [bounty board](https://github.com/orgs/GoodDollar/projects/5/views/1).

→ [See the Contributor Growth Path](contributor-growth-path.md)

***

### What Counts as Accepted Work

Reviews and QA reports only count when they are substantive.

* **Review:** You checked out and ran the branch, found something meaningful or confirmed the fixes, and left clear findings
* **QA:** Your report is reproducible, scoped to the pull request changes, and backed by evidence from a real person using the feature

Rubber-stamp approvals and vague reports are rejected and do not qualify for payout.

{% hint style="info" %}
Your first review is evaluated by a maintainer before payout is approved.

This is a one-time check. After that, accepted reviews follow the normal flow.
{% endhint %}

***

### Getting paid

Payout requests need a G$-verified wallet. After the pull request is merged, you request the payout through the **OS Contributors Pool** on Gardens, and the GoodDollar team approves it. A contribution proposal and a payment request are different things: proposals go in a GitHub issue, payment requests go in Gardens.

→ [See Payments for the tiers, the Bounty Lead and Review & QA split, and how to request a payout](payments-for-reviews-contributors-and-qa.md)

***

### Where the rules live

The contribution guidelines, payment rules and QA report template are maintained in the [GoodDollar `.github` repository](https://github.com/GoodDollar/.github). They are the source of truth if anything here differs.

* [Contribution guidelines](https://github.com/GoodDollar/.github/blob/master/CONTRIBUTING.md)
* [Payment rules](https://github.com/GoodDollar/.github/blob/master/PAYMENTS.md)
* [Pull request template and draft-to-review checklist](https://github.com/GoodDollar/.github/blob/master/.github/PULL_REQUEST_TEMPLATE.md)
* [QA report template](https://github.com/GoodDollar/.github/blob/master/.github/ISSUE_TEMPLATE/GoodBounties-QA-Template.md)
