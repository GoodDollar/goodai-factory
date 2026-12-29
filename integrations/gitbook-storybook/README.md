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

A GoodDollar GitBook organization admin must authenticate the local CLI (`npm exec -- gitbook auth`), or publish through an approved credential gateway. Never commit a token or environment file. Set `GITBOOK_ORG_ID` to the actual GoodDollar GitBook organization ID, not the space ID:

```bash
npm exec -- gitbook integration publish --organization "${GITBOOK_ORG_ID:?Set the GitBook organization ID}"
```

The checked-in manifest has a placeholder org ID; the flag overrides it. Publishing registers or updates the **private integration**, not a docs page. Open the printed install link and enable it for the test space only.

## Add or change a story

In a Git-synced docs page, use a `goodwidget-story` fence:

````markdown
```goodwidget-story
https://goodwidgets.gooddollar.org/?path=/story/qa-bridgingwidget-runtime-fixtures--interactive-submit
```

[Open full Storybook](https://goodwidgets.gooddollar.org/?path=/story/qa-bridgingwidget-runtime-fixtures--interactive-submit)
````

Change only the URL for another story. Keep the full Storybook link as a fallback. The renderer accepts the GoodWidget Storybook origin only and discards unrelated parameters.

## Verify the draft preview

In PR #21, open the latest rendered GitBook preview and go to **For Developers → APIs & SDKs → Widgets**. The gallery tests eight existing stories using the same block. No GitBook configuration or republish is needed when only story URLs or docs change.

If GitBook printed a code fence instead of loading a frame, confirm this integration is installed in the synced space and trigger a fresh import of the Markdown. An older revision can still show the pre-install code block.

Keep the gallery out of production. The separate Claim Widget Theme Demo link belongs with the UBI integration guidance, not in the gallery.
