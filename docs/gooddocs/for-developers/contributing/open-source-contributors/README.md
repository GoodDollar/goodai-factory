---
description: >-
  AI agents build GoodDollar bounties. Human contributors bring judgment,
  review and real-user QA.
---

# Open Source Contributors

GoodDollar bounties run through an AI-assisted factory: AI agents build, test and fix each feature. Humans contribute the judgment, the review and the QA that agents can't.

Available bounties are on the [bounty board](https://github.com/orgs/GoodDollar/projects/5/views/1). There are two invitation paths:

* **Trusted OS Contributor**: invitation to the GitHub Review & QA group. You review assigned bounties on GitHub. No Slack workspace membership is required.
* **Bounty Lead**: a separate invitation into the GoodAI Factory Slack workspace. You own a feature's specification, decisions, design and readiness.

**Maintainer** is a separate team responsibility. It is not a normal or guaranteed contributor promotion.

### The roles

<table data-view="cards"><thead><tr><th></th><th></th><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td><strong>Review &#x26; QA</strong></td><td><strong>Purpose:</strong> the independent human check after the agents have built and fixed the feature.</td><td><strong>Access:</strong> GitHub Review &#x26; QA group, by invitation (Trusted OS Contributor).</td><td><strong>Responsibility:</strong> review the code, test the feature as a real user and report findings with evidence.</td><td><a href="review-and-qa-role.md">review-and-qa-role.md</a></td></tr><tr><td><strong>Bounty Lead</strong></td><td><strong>Purpose:</strong> owns a feature from idea to readiness.</td><td><strong>Access:</strong> GoodAI Factory Slack workspace, by a separate invitation.</td><td><strong>Responsibility:</strong> the specification, decisions and design sign-off, and confirming the pull request is ready for review.</td><td><a href="contributor-growth-path.md">contributor-growth-path.md</a></td></tr><tr><td><strong>Maintainer</strong></td><td><strong>Purpose:</strong> the final decision on what goes into the repository.</td><td><strong>Access:</strong> a GoodDollar team responsibility, not a contributor promotion.</td><td><strong>Responsibility:</strong> final sign-off and merge.</td><td><a href="contributor-growth-path.md">contributor-growth-path.md</a></td></tr></tbody></table>

The Bounty Lead is a person. It is not the AI Lead agent, which helps draft the spec and coordinates the AI agents. The human Bounty Lead signs off the spec and confirms readiness.

### How a bounty moves

```mermaid
flowchart TD
    accTitle: How a GoodDollar bounty moves from spec to merge
    accDescr: Feature spec and human approval, AI build and test including agent QA before the pull request, draft pull request, automated review and fixes, human Bounty Lead confirms readiness, invited human Review and QA, an agent fix and retest loop, maintainer sign-off, merge.
    A["Feature spec and<br>human approval"] --> B["AI build and test<br>(incl. agent QA before the PR)"]
    B --> C["Draft pull request"]
    C --> D["Automated review<br>and fixes"]
    D --> E["Human Bounty Lead<br>confirms readiness"]
    E --> F["Invited human<br>Review & QA"]
    F -->|"findings"| G["Agent fixes<br>and retest"]
    G -->|"new commit,<br>human re-check"| F
    F -->|"fixed and checked"| H["Maintainer sign-off"]
    H --> I["Merge"]
    classDef you fill:#fff3bf,stroke:#e8590c,stroke-width:3px,color:#000
    class F,G you
```

You enter at the highlighted steps: after the Bounty Lead confirms readiness, you review and test, and you re-check the agents' fixes. Every pull request starts as a draft and is only marked ready for review after the checks in the [draft-to-review checklist](https://github.com/GoodDollar/.github/blob/master/.github/PULL_REQUEST_TEMPLATE.md#draft-to-review-checklist).

### Rewards

Rewards are paid in G$ after the pull request is merged. Payout requests must be submitted using a G$-verified wallet. See [Payments](payments-for-reviews-contributors-and-qa.md) for the tiers, the split and how to request a payout.

### Where to go next

* [Review & QA](review-and-qa-role.md): how to review, test and report
* [Growth Path](contributor-growth-path.md): invitations and eligibility
* [Payments](payments-for-reviews-contributors-and-qa.md): rewards and payout procedure

The rules are maintained in the [GoodDollar `.github` repository](https://github.com/GoodDollar/.github): [contributing rules](https://github.com/GoodDollar/.github/blob/master/CONTRIBUTING.md) and [payment rules](https://github.com/GoodDollar/.github/blob/master/PAYMENTS.md). They are the source of truth if anything here differs.
