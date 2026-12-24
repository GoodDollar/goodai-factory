---
description: >-
  Review and QA are one role. Give a second opinion on the code and test the
  feature as a real user, after the AI agents have reviewed and fixed it.
---

# Review & QA Role

As a Review/QA contributor, you are the human check on a bounty. The AI agents have already built the feature, run automated QA and addressed the automated review. Your job is to bring what they can't: a second opinion on the code, and the experience of a real person using the feature.

Review and QA are one role. You do both on the same bounty.

{% hint style="info" %}
How you join, and how access works, is in the [Contributor Growth Path](contributor-growth-path.md).
{% endhint %}

***

### Where you come in

```
Draft PR → Automated review and fixes → Bounty Lead confirms the PR checks → Ready for review: You, Review & QA → AI agents pick up your findings and fix → You re-check → Maintainer sign-off
```

You are assigned once the Bounty Lead has confirmed the draft-to-review checks in a comment on the pull request. If that confirmation is missing, or required evidence is missing, say so on the pull request before you start. See [the draft-to-review gate](README.md#the-draft-to-review-gate).

The AI agents do the fixing. You do not rewrite the solution. You find what is wrong and report it, and the agents pick up your findings, fix them on the same pull request and ask for a re-check.

***

### Technical review: the second opinion

Copilot and Sourcery have reviewed the pull request, and the AI agents have addressed their findings. Do not repeat that work. Review for what the agents are likely to miss:

* [ ] Does the solution actually solve what the issue describes?
* [ ] Are there edge cases or error states not handled?
* [ ] Are there security or funds-handling risks?
* [ ] Does the code follow existing patterns and conventions in the repo?
* [ ] Is anything over-engineered or unnecessarily complex?
* [ ] Are existing helpers and components reused where they could be?
* [ ] Are known limitations and untested areas stated on the pull request?

Check out the branch and run it. Don't just read the diff.

You can use your own AI tools to assist, but the review judgment must be yours.

**Submit your review** as **Approve**, **Comment** or **Request Changes**. After approving, request maintainer sign-off.

**✅ Good review comment:**

\`File: StakeModal.tsx — line 147

Issue: The distribute() function does not check whether `amount` exceeds the pool balance before transferring. If it does, the transaction will revert on-chain but state will already be updated on line 143, leaving the contract in an inconsistent state.

Fix: Add a balance check before the state update: require(poolBalance >= amount, "Insufficient pool balance"); Or move the state update after the transfer so it only commits if the transfer succeeds.\`

**❌ Weak comment (not acceptable):**

`"This function looks a bit risky, might want to double check the logic here."`

***

### Human QA: a real user going through the feature

Automated QA has already run on the feature. What the factory still needs from you is human QA that the agents cannot do: a real person going through the feature or widget, and giving critical feedback.

* Use the feature the way a user would, in a real browser or on a real device, and in the preview or local environment linked in the pull request
* Test every criterion in the issue, not just the happy path: errors, recovery, empty states, desktop and mobile
* Report what feels wrong, confusing or broken, even if no test would catch it
* Do not substitute mock results for required live testing. If you can't run a case, mark it Blocked or Not run and say why

Required live wallet or service flows must be performed by a human. Confirm the network, scope and test funds in the [support channel](https://t.me/gooddollarbounties/4115) before testing.

> 🚫 **Not acceptable:** Vague claims with no steps. Non-reproducible reports. AI-generated content not verified against actual behavior.

#### QA report

Post your QA report on the pull request, using the [QA report template](https://github.com/GoodDollar/.github/blob/master/.github/ISSUE_TEMPLATE/GoodBounties-QA-Template.md). It covers:

* The exact commit or build you tested, and your environment (browser, device, network, wallet)
* A result for every case: **Pass**, **Fail**, **Blocked** or **Not run**
* Whether each observation came from human or agent execution. Keep the author's self-tests and automated checks separate
* Your recommendation: accept, hold or retest, with the main reason
* Each finding recorded separately, with evidence

***

### Filing a finding

File each bug as a **separate comment** on the pull request, so the agents can pick it up and fix it on its own.

**✅ Good bug report:**

\`Severity: Blocker Summary: Staking flow fails silently when wallet has insufficient G$ balance

Environment: Chrome 123 / MacOS 14.4 / MetaMask 11.9 / Fuse network

Steps to reproduce:

1. Connect wallet with 0 G$ balance
2. Navigate to the Stake tab
3. Enter any amount and click Confirm

Expected: Error message — insufficient balance Actual: Modal closes, no error shown, no transaction sent

Evidence: \[screen recording link] Related to this PR? Yes — balance check removed on line 89 of StakeModal.tsx\`

**❌ Weak bug report (not acceptable):**

`"The staking thing doesn't seem to work on my end"`

#### Bug severity

| Severity    | Definition                                                                       | Examples                                                                                    |
| ----------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Blocker** | Feature broken, data loss, security issue, or breaks an existing working feature | Transaction fails silently, funds sent to wrong address, previously working flow now broken |
| **Major**   | Feature works but behaves incorrectly under normal usage                         | Wrong amount shown, confirmation missing, edge case affecting many users                    |
| **Minor**   | Small cosmetic or UX issue                                                       | Typo, misaligned element, brief flicker                                                     |

When unsure, go one level higher. Maintainers can downgrade. Maintainers may cap bug bonuses per pull request. If a cap applies, it will be stated in the pull request announcement.

#### What counts as an accepted bug

A bug is accepted when it is:

* **Reproducible** using your documented steps
* **In scope**: directly caused by changes in this pull request
* **Not pre-existing**: not a known issue before this pull request

Pre-existing bugs should be filed as a new GitHub issue. They may become a separate bounty.

***

### After you report: the follow-up loop

1. You post your review or QA report on the pull request.
2. The AI agents pick up each finding, fix it on the same branch and retest the affected behavior.
3. You re-check on the new commit. Retest the failed cases and any related behavior, and record the new version and result.
4. Reply to each thread with the outcome. Resolve a thread only after you have checked the fix on the new version.
5. When your findings are fixed and your report is complete, request maintainer sign-off. The maintainer records the final decision and merges.

***

### What makes your work accepted

A review or QA report is accepted when it is substantive: you ran the branch, tested the real behavior, or caught something meaningful.

> 🚫 **Not acceptable:** "LGTM" with no substance. Purely stylistic comments. Generic feedback not tied to the actual changes. Any of these will result in payout rejection.

{% hint style="info" %}
Your first review is evaluated by a maintainer before payout is approved. This is a one-time check. After that, accepted work follows the normal flow.
{% endhint %}

***

### Timelines

* Start your review and QA within **3 days** of the pull request being ready for review
* Re-check within **48 hours** when you are asked to look at the agents' fixes
* Share progress at least every **3 days**
* If there is no update or response after 3 days, the bounty may be unassigned

### Ground rules

* Author self-tests and automated checks do not replace your independent checks
* Do not resolve comments left by a maintainer or the AI until you have checked the fix on the new version
* Keep secrets, personal data and sensitive logs out of your reports and evidence
* You may use AI tools to assist you, but the judgment must be yours
