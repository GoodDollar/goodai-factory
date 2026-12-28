---
description: Lets a verified GoodDollar user claim their daily G$ UBI, and can offer an optional next task after a successful claim.
---

# Citizen Claim widget

Lets a verified GoodDollar user claim their daily G$ UBI, and can offer an optional next task after a successful claim.

## What it does

* Runs the claim for a connected wallet and reports the result.
* Can show an opt-in "next task" bottom sheet after a successful claim, set through the `nextTaskContent` property. When it is omitted, no sheet is shown.
* Accepts a base theme (`defaultTheme`) and `themeOverrides` for host branding.

## Try it

Simulate a claim and see the suggested next task. The claim is mocked: no wallet is connected and nothing is signed or sent.

```goodwidget-story
https://goodwidgets.gooddollar.org/?path=/story/qa-citizenclaimwidget-runtime-fixtures--mock-claim-execution-with-next-task
```

[Open full Storybook](https://goodwidgets.gooddollar.org/?path=/story/qa-citizenclaimwidget-runtime-fixtures--mock-claim-execution-with-next-task)

## Claim branding

[Try the Claim Widget Theme Demo in Storybook](https://goodwidgets.gooddollar.org/?path=/story/widgets-claimwidget-theme-demo-showcase--default). Use the Storybook controls to try light and dark themes and branding presets. This is a mock demo for styling, not a live UBI claim.

## Integration and API reference

The Storybook is the authoritative reference for `CitizenClaimWidget`: properties, theming, and integration examples. It is not repeated here. [Open the Citizen Claim widget guide in Storybook](https://goodwidgets.gooddollar.org/?path=/docs/widgets-citizenclaimwidget-showcase--docs).

## Related guides

* [Claim UBI](../ubi/README.md)
* [Claim UBI (Web-components)](../ubi/claim-ubi-web-components.md)
* [Identity and Sybil resistance](../sybil-resistance/README.md)
