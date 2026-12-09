# GoodDocs first assignment (starting brief, not instructions)

Source: Bounty Lead brief of 2026-12-08. A human reviews and merges the result.

## Fix the units in the G$ integration guide

Page: https://docs.gooddollar.org/for-developers/developer-guides/how-to-integrate-the-gusd-token

The public Viem and Ethers examples hardcode 18 decimals. An audit observed 18 on Celo and 2 on Fuse and Ethereum.

1. Independently check the production addresses against the GoodProtocol deployment manifest (`GoodDollar/GoodProtocol`, `releases/deployment.json`).
2. Read `decimals()` from the deployed contracts, starting with Celo G$ (`0x62B8B11039FcfE5aB0C56E502b1C372A3d2a9c7A`) and Fuse G$ (`0x495d133B938596C9984d462F007B676bDc57eCEC`). Record chain, address, block or lookup date, and result.
3. Fix all four amount conversions: Viem `transferAndCall`, Ethers `transferAndCall`, Viem `approve`, Ethers `approve`. Use the selected token's decimals in each. On a 2-decimal token, 10 G$ means 1,000 base units.
4. Open a pull request against `main` with the Markdown and the evidence, and return its link to the requesting thread. Do not submit a transaction or publish the edit directly.

This depends on the page being in `docs/gooddocs/` on `main` (GitBook sync cutover verified). If it is not, report that in the thread.

## Next candidates

Further edits come from the audit, one at a time. Verify each against current sources before proposing it. For each, return: canonical page, audience, what is wrong, proposed Markdown, and the source links or checks that support it. Mark anything unverified.
