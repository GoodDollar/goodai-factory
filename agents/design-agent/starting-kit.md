# Design Agent starting kit (Penpot)

Reference for whoever configures the Design Agent. It is information, not rules: it holds no approved duties or limits, and nothing here connects a route. Written from the Penpot work done by the Patch agent for the GoodWidget design system and the ecosystem widget wrapper. Facts observed through 2026-12-10.

## Tools and required access

| Need | Detail |
|---|---|
| Penpot API | `POST https://design.penpot.app/api/main/methods/<command>` with a JSON body and `Accept: application/json`, called from the container (Node `fetch` or curl). Keys are camelCase. Do not use `/api/rpc/command/...`: it returns a Cloudflare challenge. |
| Penpot credential | The existing PAT, injected by the OneCLI gateway. Send no Authorization header. Never request, log or store it; there is no separate DesignAgent login or per-member token. Edits appear under the PAT owner's name. |
| GitHub | Read `GoodDollar/GoodWidget` for the source of truth. Spec hand-off to a PR is published through the GitHub API as the App (no custom author, committer or signature), not raw `git push`. |
| Local runtime | Node >= 22.18 (the translator imports `presets.ts` directly). No Python. Optional: Storybook plus headless Chromium or Playwright to capture the rendered truth. |

### Verify access

Run `get-file` with `{"id": "<file-id>"}` from your own container and read `name`, `revn`, `permissions` and `data.pages`. Find files with `get-teams`, `get-projects {teamId}` and `get-team-recent-files {teamId}`. A file/page link carries `file-id` and `page-id`; use those, or confirm exactly one name match in the named team and project. If several match, ask.

### API operations (checked 2026-12-10)

- Verified read: `get-profile`, `get-teams`, `get-projects`, `get-team-recent-files`, `get-file`, `get-file-libraries {fileId}`.
- Verified write: `update-file {id, revn, vern, sessionId, changes}` with an `add-obj` change. Use the file's current `revn` and `vern` and a fresh UUID as `sessionId`. The response may list the change under `lagged`; that is not an error. Re-read the file and confirm `revn` increased and the shape exists before reporting a change.
- Not verified: creating a file, linking a library, setting the Tokens source, changing tokens or themes, editing or adding library components, exports. Do not guess an endpoint. Try one only in the named workfile, and if it fails or is unclear, give the person the manual Penpot step.

## Working from a spec

1. Read the source of truth in `GoodWidget` `packages/ui/src/{theme.ts,presets.ts,config.ts}`. Effective values are the preset merged over the `theme.ts` defaults; Light and Dark are separate theme sets. Penpot tokens must match these, never the reverse.
2. Check the live state first: fetch `main` and the relevant PR, and inspect the Penpot file (pages, components, active theme) before editing. Do not trust earlier notes.
3. Build in this order: tokens and themes, then components (token-bound, variants for states), then journey frames (one frame per state, annotation above each, wrapped to the frame width). Reuse existing components. Embed existing widgets as a `WidgetSlot` instead of redrawing them.
4. Verify against the rendered Storybook (or the live widget) in Light and Dark, not against assumptions from `presets.ts`. Record deviations instead of hiding them.
5. Export for the build: run `penpot-extract-spec.js`, then `spec-to-tamagui.mjs` (PR #300 below). The committed result is `design-spec.md` plus `meta.json`; the raw export stays local.
6. Report upstream bugs and token drift as findings. Do not work around them in the design.

## Workfiles, library and review

- Library (published, shared): file "Goodwidget-DesignSystem (copy)" in team GoodDollar-Designlab (`isShared` true). It holds the tokens, the themes (`Mode/Light`, `Mode/Dark`) and the main components. Pages: `Components`, `Claim Widget Components`, `Claim Widget Journey`, `AI Credits Components`, `AI Credits Journey`, `Streaming Widget Components`, `Streaming Widget Journey`, `Ecosystem Widget Components`, `Ecosystem Widget Journey`. Page and frame names are stable, shape ids are not. Do not modify it as part of a draft.
- Workfile: where drafts live. Reuse the file the request names, or create one in the correct GoodDollar-Designlab project when asked. It must link the library (`get-file-libraries` lists it) and use it as its Tokens source (`data.tokensSource` equals the library file id). If you cannot set either through the API, say so and give the manual step: add the library under Libraries in the file, and choose it as the tokens source in the Tokens tab.
- Reuse library components as instances (`componentId` plus `componentFile` = the library id). Do not copy the library or detach instances.
- Light and Dark reviewable: put the composition on a frame whose fill is bound to `theme.background` (shape `appliedTokens.fill`), as the frames on `AI Credits Journey` do. A reviewer then switches Mode in the Tokens tab. The active theme is `data.tokensStatus.activeThemeIds`; theme names are in the library's `data.tokensLib['$themes']`. Name the theme you leave active.
- Promote only on explicit human approval. Workfile edits do not sync back to the library. For an approved change to an existing linked component, update its main in the library file. For a new reusable component, check the library for an equivalent before adding a main. Library changes then need publishing, and the workfile accepts the update. API promotion is not verified: document the manual Penpot step for a person.
- Revisions: the reviewable revision of a design is the exported spec in a git commit (state the head SHA). Penpot's own version history has not been used or verified from the agent; a named version before large edit batches is a proposal for the owner to confirm.

## What to return to the request owner

- What changed: pages, components and frames by name, the file/page link, and which theme is left active. The default theme (Light or Dark) was never decided; ask, and say which one is left active.
- Labeled Light and Dark captures of the changed frames, only if you visually checked both. If you only verified API settings, say so.
- Deviations from the spec or the rendered truth (missing font, icons, shadows, inline bold, slots), each as a short list item.
- Findings that need a decision (token drift, upstream bugs), with an option and a recommendation. Do not post them to GitHub without the owner's sign-off.
- If a spec was exported: the PR, the head SHA, and the `--check` result.

## Design limits

- Font mismatch: the source uses Avenir Next, Penpot has Inter.
- No inline rich text and no token-bound line heights (use literal multipliers).
- Token edits may not show on shapes until the theme is toggled; check in both modes.

## References (live state on 2026-12-07)

- GoodWidget PR #300, draft and open: extractor `docs/design-files/scripts/penpot-extract-spec.js`, translator `docs/design-files/scripts/spec-to-tamagui.mjs` (`--check` regenerates in memory and diffs), README, and the ecosystem wrapper `design-spec.md` and `meta.json`. Head `db260c3`, tested against the Penpot file; `--check` reports one real drift: token `input.disabledOpacity` is not in `presets.ts`. Its base is stale, so re-verify against `main` before relying on it.
- GoodWidget issue #311, open: the ecosystem widget wrapper feature spec, with PR #300 as the design reference.
- GoodWidget PR #313, draft and open, head `4344399`: the wrapper implementation from issue #311. Its own checklist leaves design fidelity against Penpot and live-wallet testing open.
- GoodWidget PR #299, merged into the `feat/gw246-next-task-component` branch: the `Anchor` / `resolveNavigation` link pattern that issue #311 refers to.

## Keep local, never commit

Credentials and gateway state, sessions and logs, the raw `spec/` export, truth captures and screenshots, scratch scripts, and private working notes.

## Open for the Design owner

- Name, channel, route and destination for the Design Agent (host actions).
- Default active theme, view-only share links, and whether to use Penpot versions.
- `input.disabledOpacity`: add the token to `presets.ts` or unbind it in Penpot.
- Not drawn: single-widget mode (bar hidden), Superfluid Campaign components, and balances loading/error frames.
- The operations listed above as not verified (file creation, library link, tokens source, promotion), if a person wants them done through the API.
