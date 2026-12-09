---
description: >-
  To be able to distribute free money while ensuring each unique person
  registers only once, we need to verify the liveness and uniqueness of people.
---

# Sybil Resistance

{% hint style="info" %}
or more information read this article: \
[https://medium.com/gooddollar/gooddollar-identity-pillar-balancing-identity-and-privacy-part-i-face-matching-d6864bcebf54](https://medium.com/gooddollar/gooddollar-identity-pillar-balancing-identity-and-privacy-part-i-face-matching-d6864bcebf54)
{% endhint %}

With the Identity service you can perform two actions:

* Proof you are a unique, live individual and whitelist a new wallet address into the GoodDollar protocol by generating a unique Face Verification link.
* Query the status of a connected wallet in your dapp eg.:
  * Expiry Date
  * Verify a new wallet address is owned by a live and unique person.
  * If a person connected different wallets, the root whitelisted address can be retrieved

There are two SDK's available for builders to integrate the identity flow into their dapps:

{% content-ref url="identity-ethers-v5-react.md" %}
[identity-ethers-v5-react.md](identity-ethers-v5-react.md)
{% endcontent-ref %}

{% content-ref url="identity-viem-wagmi.md" %}
[identity-viem-wagmi.md](identity-viem-wagmi.md)
{% endcontent-ref %}

{% include "../../../.gitbook/includes/developerfooter2.md" %}
