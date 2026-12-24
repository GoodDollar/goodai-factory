---
description: Payout requests must be submitted using a G$-verified wallet.
---

# Payments for Bounty Leads and Review & QA

Payout requests must be submitted using a G$-verified wallet.

Work that was assigned to you, accepted and merged is normally paid after you request it through Gardens and the GoodDollar team approves it. Unassigned or unapproved work is not eligible for a reward.

### Bounty tiers

| Tier      | Scope                                      | G$        |
| --------- | ------------------------------------------ | --------- |
| Basic     | Small fixes, docs, UI tweaks               | 250,000   |
| Common    | Medium features, some codebase familiarity | 500,000   |
| Rare      | Larger features, touches multiple areas    | 2,000,000 |
| Epic      | Significant features                       | 3,350,000 |
| Mythic    | Architecture or performance work           | 4,700,000 |
| Legendary | Major features or protocol-level changes   | 6,000,000 |

{% hint style="info" %}
All bounties are priced in G$.

The tier is set before work starts. Taking longer doesn't change it, but if the scope grows, the GoodDollar team can move it up a tier before more work is done. The new tier's amounts then apply to the Bounty Lead and the Review & QA contributor.
{% endhint %}

Anything touching smart contracts or moving funds is at least Rare.

### How the reward is split

The AI agents build the feature. The reward goes to the two human roles: **75% to the Bounty Lead** and **25% to the Review & QA contributor**.

The Bounty Lead writes the spec and checks it with AI so it's ready for the agents to build. Bounty Leads are invited by the GoodDollar team. Review and QA are one role, held by one person on the bounty.

| Role                      | Basic   | Common  | Rare          | Epic          | Mythic        | Legendary     |
| ------------------------- | ------- | ------- | ------------- | ------------- | ------------- | ------------- |
| Bounty Lead (75%)         | 187,500 | 375,000 | 1,500,000     | 2,512,500     | 3,525,000     | 4,500,000     |
| Review & QA (25%)         | 62,500  | 125,000 | 500,000       | 837,500       | 1,175,000     | 1,500,000     |
| **Total bounty (G$)**     | **250,000** | **500,000** | **2,000,000** | **3,350,000** | **4,700,000** | **6,000,000** |

### Bugs

Accepted bugs earn 50,000 G$ each on top of the bounty, up to 5 per bounty. A bug counts if it's reproducible, in scope and wasn't there before the pull request.

See the [Review & QA Role](review-and-qa-role.md) for how to file a finding.

{% hint style="info" %}
### How to get paid

{% hint style="success" %}
Connect your wallet to [Gardens](https://app.gardens.fund/gardens/42220/0x62b8b11039fcfe5ab0c56e502b1c372a3d2a9c7a/0xf42c9ca2b10010142e2bac34ebdddb0b82177684/94)
{% endhint %}

{% hint style="info" icon="user-plus" %}
Join the GoodBuilders Community by staking 105,000 G$ (one-time membership, not a payment)
{% endhint %}

{% hint style="info" icon="cash-app" %}
Open the **OS Contributors Pool** and create a payment request titled with the bounty name
{% endhint %}

{% hint style="info" icon="code-pull-request" %}
Add: PR link, issue link, bounty tier, your role, payout address
{% endhint %}

The GoodDollar team reviews and approves it.
{% endhint %}

### Partial rewards, rejections and disputes

Partial rewards, rejected submissions, disputes and exceptional cases are decided case by case by the GoodDollar team. Raise them on the pull request or in the [GoodDollar bounties Telegram](https://t.me/gooddollarbounties/4115).

### Source of truth

The canonical payment rules are kept in [PAYMENTS.md](https://github.com/GoodDollar/.github/blob/master/PAYMENTS.md). If this page and PAYMENTS.md differ, PAYMENTS.md applies.

> No G$-verified wallet yet? Open one at [goodwallet.xyz](https://goodwallet.xyz) and complete Face Verification in the Claim app. See [GoodWallet](../../../wallet-and-dapps/new-goodwallet.md).
