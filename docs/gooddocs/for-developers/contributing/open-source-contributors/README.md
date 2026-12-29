---
description: >-
  AI agents build GoodDollar bounties. Human contributors bring judgment,
  review and real-user QA.
---

# Open Source Contributors

Both ways in are by invitation. Neither is a prerequisite for the other:

* **Review & QA**: invitation to the GitHub Review & QA group (Trusted OS Contributors). You review assigned bounties on GitHub. Slack membership is not required.
* **Bounty Lead**: a separate invitation into the GoodAI Factory Slack workspace.

Invitations are made by the GoodDollar team. To express interest in Review & QA, follow the instructions in the [reviewer group thread on GitHub](https://github.com/GoodDollar/GoodWidget/issues/285). See the [Growth Path](contributor-growth-path.md) for invitations and eligibility. Questions go to the [bounty support channel](https://t.me/gooddollarbounties/4115). Meanwhile, you can follow the open work on the [bounty board](https://github.com/orgs/GoodDollar/projects/5/views/1).

### The roles

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td><strong>Review &#x26; QA</strong></td><td>Independently reviews the code and tests the feature as a real user, on assigned bounties. Access through the GitHub Review &#x26; QA group.</td><td><a href="review-and-qa-role.md">review-and-qa-role.md</a></td></tr><tr><td><strong>Bounty Lead</strong></td><td>Owns the feature: the spec, design and QA scope, and confirming the pull request is ready for review. Access through the GoodAI Factory Slack workspace.</td><td><a href="contributor-growth-path.md">contributor-growth-path.md</a></td></tr><tr><td><strong>Maintainer</strong></td><td>Assigns the work, requests the automated review and keeps final sign-off and merge authority. A GoodDollar team responsibility, not a contributor invitation path.</td><td><a href="contributor-growth-path.md">contributor-growth-path.md</a></td></tr></tbody></table>

The Bounty Lead is a person. It is not the AI Lead agent, which helps draft the spec and coordinates the AI agents.

### How a bounty moves

```mermaid
flowchart TB
    accTitle: How a GoodDollar bounty moves from spec to merge
    accDescr: A human Bounty Lead approves the feature spec, design and QA scope. AI agents plan, build and test, including required agent QA before the pull request, and open a draft pull request. A maintainer requests automated review and the agents address the findings. The human Bounty Lead confirms all applicable pull request checks, then the pull request is marked Ready for review and assigned to an invited human Review and QA contributor. AI agents fix and retest, and the human re-checks the updated commit, until the maintainer signs off and merges.
    subgraph R1[" "]
        direction LR
        A["HUMAN<br>Bounty Lead approves<br>spec, design, QA scope"] --> B["AI<br>Agents plan, build, test<br>incl. agent QA before PR"] --> C["AI<br>Draft PR"] --> D["HUMAN + AI<br>Maintainer requests automated<br>review, agents fix findings"]
    end
    subgraph R2[" "]
        direction LR
        E["HUMAN<br>Bounty Lead confirms<br>all applicable PR checks"] --> F["HUMAN: YOU<br>Review & QA<br>Ready for review, invited"]
        F -->|"findings"| G["AI<br>Agents fix<br>and retest"]
        G -->|"updated commit:<br>human re-check"| F
        F -->|"checked"| H["HUMAN<br>Maintainer sign-off<br>and merge"]
    end
    R1 --> R2
    classDef human fill:#e7f5ff,stroke:#1c7ed6,color:#000
    classDef ai fill:#f3f0ff,stroke:#7048e8,color:#000
    classDef you fill:#fff3bf,stroke:#e8590c,stroke-width:4px,color:#000
    classDef mixed fill:#f8f9fa,stroke:#495057,stroke-dasharray:5 3,color:#000
    class A,E,H human
    class B,C,G ai
    class D mixed
    class F you
    style R1 fill:none,stroke:none
    style R2 fill:none,stroke:none
```

Blue steps are human, purple steps are AI agents, and the dashed step is shared. The highlighted step is where you take part. It applies to Rare and higher bounties, which is where Review & QA is assigned. Every pull request starts as a draft. The [draft-to-review checklist](https://github.com/GoodDollar/.github/blob/master/.github/PULL_REQUEST_TEMPLATE.md#draft-to-review-checklist) defines the checks the Bounty Lead confirms.

### Rewards

Rewards are for assigned, accepted and merged work. After the merge you request payment in the OS Contributors Pool on Gardens, and the GoodDollar team approves it. A G$-verified wallet is required. [Payments](payments-for-reviews-contributors-and-qa.md) has the tiers, the split and the payout procedure.

The rules are maintained in the [GoodDollar `.github` repository](https://github.com/GoodDollar/.github) ([contributing rules](https://github.com/GoodDollar/.github/blob/master/CONTRIBUTING.md), [payment rules](https://github.com/GoodDollar/.github/blob/master/PAYMENTS.md)). They are the source of truth if anything here differs.
