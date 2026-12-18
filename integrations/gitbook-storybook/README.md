# GoodDollar Storybook for GitBook

One private GitBook block renders an existing GoodWidget Storybook canvas. GitBook runs the block; GoodWidget serves the story. No separate widget deployment.

## Verify and publish

From this directory, with Node 22.21+:

```bash
npm ci --ignore-scripts
npm test
npm run check
```

The skipped CLI postinstall downloads cloudflared, which is only needed for local integration development, not these checks or publishing.

A GoodDollar GitBook member with integration publishing access must authenticate the local CLI (`npm exec -- gitbook auth`), or publish through an approved credential gateway. Never commit a token or environment file. Set `GITBOOK_ORGANIZATION` to the actual GoodDollar GitBook organization ID, not the space ID:

```bash
npm exec -- gitbook integration publish --organization "${GITBOOK_ORGANIZATION:?Set the GitBook organization ID}"
```

The checked-in manifest has a placeholder org ID; the flag overrides it. Publishing registers or updates the **private integration**, not a docs page. Open the printed install link and enable it for the test space only.

## Add or change a story

In a Git-synced docs page, use a `goodwidget-story` fence:

````markdown
```goodwidget-story
https://goodwidgets.gooddollar.org/?path=/story/widgets-citizenclaimwidget-showcase--injected-wallet
```

[Open full Storybook](https://goodwidgets.gooddollar.org/?path=/story/widgets-citizenclaimwidget-showcase--injected-wallet)
````

Change only the URL for another story. Keep the full Storybook link as a fallback. The renderer accepts the GoodWidget Storybook origin only and discards unrelated parameters.

## Draft #21 acceptance

1. Install for the test space and open the rendered PR preview. Verify the canvas renders and responds on desktop and around 390 px. Do not connect a wallet or sign anything.
2. Change only the URL to another existing Storybook story. Verify the preview changes, then restore the Claim fixture.
3. If the preview displays a plain fence, compare with a disposable Git-synced test page to distinguish a preview limitation from an integration problem.

The Claim fixture is the development injected-wallet story. Use a wallet-free story in the same Storybook for a public docs pilot. Do not merge this temporary test page as production documentation.
