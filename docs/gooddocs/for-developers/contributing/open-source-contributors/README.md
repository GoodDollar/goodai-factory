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
Feature request → Bounty Lead spec → AI agents build, test and fix → Automated review → Human Review & QA → Maintainer sign-off → Merge & payout
```

| Stage               | Who                   | Responsibility                                                                         |
| ------------------- | --------------------- | -------------------------------------------------------------------------------------- |
| Spec                | Bounty Lead           | Writes the feature spec, the acceptance criteria and the QA scope, and signs off the design |
| Build and fix       | AI agents             | Plan, build and test the feature, open the pull request and apply fixes                |
| Automated review    | Copilot and Sourcery  | Review the pull request. The AI agents address the findings                            |
| Review & QA         | Review/QA contributor | Gives a second opinion on the code and tests the feature as a real user would          |
| Maintainer sign-off | GoodDollar maintainer | Approves the final merge                                                               |

{% hint style="info" %}
Technical review is a second opinion. It happens after the AI agents have reviewed and fixed the pull request, so you are looking for what they missed.
{% endhint %}

***

### The Roles

There are two human roles on a bounty. On a single bounty, you hold one of them.

#### Bounty Lead

You own the feature. You write the spec and check it with AI so it is ready for the agents to build. You sign off the description, the QA scope and the design, and you confirm the draft-to-review checks on the pull request before it goes to Review & QA.

Bounty Leads are invited by the GoodDollar team.

#### Review/QA contributor

You are the human check after the agents have done their work. Technical review and QA are one role: you review the code as a second opinion, and you test the feature the way a real user would. Your findings go back to the agents, who pick them up and fix them.

→ [Read the full Review & QA guide](review-and-qa-role.md)

***

### How to take part

The factory works from a Slack workspace. Access starts as an invitation as a **Trusted OS Contributor**, and the feature bounties that are available are shared there.

→ [See the Contributor Growth Path](contributor-growth-path.md)

***

### What Counts as Accepted Work

Reviews and QA reports only count when they are substantive.

* **Review:** You checked out and ran the branch, found something meaningful or confirmed the fixes, and left clear findings
* **QA:** Your report is reproducible, scoped to the pull request changes, and backed by evidence from a real person using the feature

Rubber-stamp approvals and vague reports are rejected and do not qualify for payout.

→ [See Payments for the Bounty Lead and Review & QA](payments-for-reviews-contributors-and-qa.md)

{% hint style="info" %}
Your first review is evaluated by a maintainer before payout is approved.

This is a one-time check. After that, accepted reviews follow the normal flow.
{% endhint %}

***

### Where the rules live

The contribution guidelines, payment rules and QA report template are maintained in the [GoodDollar `.github` repository](https://github.com/GoodDollar/.github). They are the source of truth if anything here differs.

* [Contribution guidelines](https://github.com/GoodDollar/.github/blob/master/CONTRIBUTING.md)
* [Payment rules](https://github.com/GoodDollar/.github/blob/master/PAYMENTS.md)
* [QA report template](https://github.com/GoodDollar/.github/blob/master/.github/ISSUE_TEMPLATE/GoodBounties-QA-Template.md)
