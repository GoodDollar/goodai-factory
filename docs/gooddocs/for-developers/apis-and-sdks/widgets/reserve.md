---
description: A buy and sell flow for G$ against the GoodReserve, on Celo and XDC.
---

# Reserve widget

A buy and sell flow for G$ against the GoodReserve, on Celo and XDC.

## What it does

* Shows a swap quote for the amount the user enters.
* Lets the user pick the network (Celo or XDC). The picker asks the connected wallet to switch network; the wallet stays on its current network until it confirms.
* Accepts a base theme and `themeOverrides` for the swap container, amount panels and swap button.

## Try it

Inspect a sample buy quote and its review controls. This fixture does not initialize the live swap SDK or submit a swap.

```goodwidget-story
https://goodwidgets.gooddollar.org/?path=/story/qa-goodreservewidget-runtime-fixtures--quote-ready-buy
```

[Open full Storybook](https://goodwidgets.gooddollar.org/?path=/story/qa-goodreservewidget-runtime-fixtures--quote-ready-buy)

## Integration and API reference

The Storybook is the authoritative reference for `GoodReserveWidget`: properties, theming, and integration examples. It is not repeated here. [Open the Reserve widget guide in Storybook](https://goodwidgets.gooddollar.org/?path=/docs/widgets-goodreservewidget-showcase--docs).
