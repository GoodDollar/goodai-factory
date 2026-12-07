# Design Agent starting kit (Penpot)

Reference for whoever configures the Design Agent. It is information, not rules: it holds no approved duties or limits, and nothing here connects a route. Written from the Penpot work done by the Patch agent for the GoodWidget design system and the ecosystem widget wrapper. Facts observed through 2026-12-07.

## Tools and required access

| Need | Detail |
|---|---|
| Penpot MCP server `penpot` | Remote HTTP server `https://design.penpot.app/mcp/stream`. Tools: `high_level_overview` (read first), `penpot_api_info`, `execute_code` (Penpot plugin API), `export_shape` (PNG/SVG). |
| Penpot credential | Injected by the OneCLI gateway as a query parameter on that URL. Never put it in this repo, in chat or in config. Template entry: `"penpot": {"type": "http", "url": "https://design.penpot.app/mcp/stream"}` |
| Penpot account | Edit rights in team GoodDollar-Designlab on the design-system file (below). The plugin API does not expose the team name, so membership cannot be checked from the agent. |
| Live plugin session | The MCP only works while a person has the target file open in a Penpot tab with the MCP plugin connected and the tab in the foreground. "No Penpot instance connected" or "plugin suspended" means ask the owner to reconnect or refocus (own window, or "Always keep these sites active"). |
| GitHub | Read `GoodDollar/GoodWidget` for the source of truth. Spec hand-off to a PR is published through the GitHub API as the App (no custom author, committer or signature), not raw `git push`. |
| Local runtime | Node >= 22.18 (the translator imports `presets.ts` directly). No Python. Optional: Storybook plus headless Chromium or Playwright to capture the rendered truth. |

## Working from a spec

1. Read the source of truth in `GoodWidget` `packages/ui/src/{theme.ts,presets.ts,config.ts}`. Effective values are the preset merged over the `theme.ts` defaults; Light and Dark are separate theme sets. Penpot tokens must match these, never the reverse.
2. Check the live state first: fetch `main` and the relevant PR, and inspect the Penpot file (pages, components, active theme) before editing. Do not trust earlier notes.
3. Build in this order: tokens and themes, then components (token-bound, variants for states), then journey frames (one frame per state, annotation above each, wrapped to the frame width). Reuse existing components. Embed existing widgets as a `WidgetSlot` instead of redrawing them.
4. Verify against the rendered Storybook (or the live widget) in Light and Dark, not against assumptions from `presets.ts`. Record deviations instead of hiding them.
5. Export for the build: run `penpot-extract-spec.js`, then `spec-to-tamagui.mjs` (PR #300 below). The committed result is `design-spec.md` plus `meta.json`; the raw export stays local.
6. Report upstream bugs and token drift as findings. Do not work around them in the design.

## Where frames and revisions live

- Working design: file "Goodwidget-DesignSystem (copy)" in team GoodDollar-Designlab. It superseded the original "GoodWidget-DesignSystem" file in a personal project. Look the file up by name; page and frame names below are stable, shape ids are not.
- Pages: `Components`, `Claim Widget Components`, `Claim Widget Journey`, `AI Credits Components`, `AI Credits Journey`, `Streaming Widget Components`, `Streaming Widget Journey`, `Ecosystem Widget Components`, `Ecosystem Widget Journey` (9 frames, 480x800).
- Viewing: frames are viewable in the Penpot file by team members, and as PNGs from `export_shape`. No view-only share links are recorded; creating them is a Penpot UI step for the file owner.
- Revisions: the reviewable revision of a design is the exported spec in a git commit (state the head SHA). Penpot's own version history exists in the UI but has not been used or verified from the agent; a named version before large edit batches is a proposal for the owner to confirm.
- Transfer of Penpot output into git is chat-only today (large `execute_code` results are not committed). Verify a transferred file with a hash before committing.

## What to return to the request owner

- What changed: pages, components and frames by name, and which theme is active at the end. The default theme (Light or Dark) was never decided; ask, and say which one is left active.
- PNG exports of the changed frames in Light and Dark.
- Deviations from the spec or the rendered truth (missing font, icons, shadows, inline bold, slots), each as a short list item.
- Findings that need a decision (token drift, upstream bugs), with an option and a recommendation. Do not post them to GitHub without the owner's sign-off.
- If a spec was exported: the PR, the head SHA, and the `--check` result.

## Penpot API lessons

- Apply tokens one `await applyToken` at a time; parallel calls drop bindings. Re-applying a token toggles it off, so check `shape.tokens` first. Token edits show on shapes only after a theme toggle cycle.
- `penpot.openPage` does not persist between `execute_code` calls: reopen, wait, and confirm the page id each call. `globalThis` persists.
- Never leave a variant container at (0,0) and create shapes there; they get swallowed. Failed `appendChild` leaves stray shapes at (0,0): delete them.
- Component copies cannot be appended into (no slots). Use absolute-positioned overlays or a plain board with the same token bindings.
- Layout sizes settle about a second after creation; re-read positions after a short wait. `addFlexLayout` reverses child z-order. `verticalSizing = 'auto'` makes boards hug content. A theme toggle can reset instance fill sizing; re-apply it.
- No inline rich text and no token-bound line heights (use literal multipliers). Font mismatch: the source uses Avenir Next, Penpot has Inter.
- Long calls can time out and still complete; inspect state before redoing. Large exports can time out; retry.

## References (live state on 2026-12-07)

- GoodWidget PR #300, draft and open: extractor `docs/design-files/scripts/penpot-extract-spec.js`, translator `docs/design-files/scripts/spec-to-tamagui.mjs` (`--check` regenerates in memory and diffs), README, and the ecosystem wrapper `design-spec.md` and `meta.json`. Head `db260c3`, tested against the Penpot file; `--check` reports one real drift: token `input.disabledOpacity` is not in `presets.ts`. Its base is stale, so re-verify against `main` before relying on it.
- GoodWidget issue #311, open: the ecosystem widget wrapper feature spec, with PR #300 as the design reference.
- GoodWidget PR #313, draft and open, head `4344399`: the wrapper implementation from issue #311. Its own checklist leaves design fidelity against Penpot and live-wallet testing open.
- GoodWidget PR #299, merged into the `feat/gw246-next-task-component` branch: the `Anchor` / `resolveNavigation` link pattern that issue #311 refers to.

## Keep local, never commit

Credentials and gateway state, sessions and logs, the raw `spec/` export, truth captures and screenshots, scratch scripts, and private working notes.

## Open for the Design owner

- Name, channel, route, destination and scoped credentials for the Design Agent (host actions).
- Default active theme, view-only share links, and whether to use Penpot versions.
- `input.disabledOpacity`: add the token to `presets.ts` or unbind it in Penpot.
- Not drawn: single-widget mode (bar hidden), Superfluid Campaign components, and balances loading/error frames.
