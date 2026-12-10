# Pre-PR QA runbook

Procedure for a QA job (see `instructions.prepend.md`) and the runner it needs. Record the Playwright, Chromium, Anvil and viem versions you used.

## What a QA job tests

- The exact commit named in the job, checked out separately (`git fetch`, then `git worktree add` or a fresh clone at that SHA in `/workspace/agent/qa/<lead-name>/<task-name>/<sha>/`). Never the latest branch head.
- The hands-on checks from the request, by running the changed flow in the running app. These are the click-through UX checks against a simulated wallet. Deterministic checks (Playwright tests in the repo, mocked or fixture states) are run and reported by the Coder, not by you; do not re-derive them. If the request does not say which checks are hands-on, return Blocked and ask. Storybook or mocks are for isolated UI states only.
- Blocked, with what is missing, if the SHA or test setup is unavailable.

## Runner

- Headless Chromium driven by Playwright (clicks, keyboard, assertions, screenshots, traces). No desktop on the VPS and no exposed browser-control port.
- Tools come from `scripts/setup-qa-tools.sh`: `playwright-core` (driven with the system Chromium, not a downloaded browser), `viem` for the test signer, and Foundry `anvil`/`cast`, all under `/workspace/agent/qa-tools`.
- The container sets `HTTP_PROXY` without `NO_PROXY`, so local calls fail. Before starting anvil, the app, curl, node or the browser, export `NO_PROXY=127.0.0.1,localhost`.
- Run the target repo's own install and build first. A Storybook or demo needs every workspace package it depends on built (for a pnpm/turbo repo, the full build), which takes minutes.
- Track background processes (anvil, dev server) with pid files and stop them by pid. `pgrep -f` and `pkill -f` can match and kill your own shell. There is no python3; use node for scripting.
- Jobs run unprivileged with the browser sandbox enabled. Evidence is saved privately for visual review.
- If a case needs an extension popup, an interactive wallet or headed visual review, use a controlled display or a human workstation for that case, and say what headless did not cover.

## Transaction flows: private fork

- Use the target repo's fork harness if it has one. Otherwise: `anvil --host 127.0.0.1 --fork-url "$UPSTREAM_READ_RPC" --fork-block-number "$FORK_BLOCK" --port "$QA_RPC_PORT"`.
- Chain flags: Celo needs `--celo`. XDC needs `--hardfork shanghai`, or eth_call fails with "Excess blob gas not set". Pick an unused local port per fork.
- Fund the fresh wallet on the fork only: `anvil_setBalance` for native gas and `anvil_dealERC20` (or `anvil_setStorageAt`, or impersonating a holder) for tokens.
- Browser, app and fork run in the same job sandbox, or on an unpublished private job network.
- Seed a fresh wallet with gas and G$ on the fork only. Use a test-only EIP-1193 provider whose signer can submit only to that fork. Never use a production wallet or put its keys in the runner.
- Route reads and writes to the same fork: the app's public/read RPC and the wallet's signing RPC. GoodReserve on Celo uses a separate public client; redirect its Celo read requests to Anvil with Playwright. If the app has no RPC override, intercept only the expected RPC endpoint, allow only expected read methods on that route, and block other external browser requests during the transactional test.
- Before signing, verify where calls actually go. The production chain ID can also appear on the fork.
- Test through the UI, then check receipts and the relevant on-fork allowance, balances or positions independently of the UI.
- For cross-chain flows, report which chain actions ran and which messaging, relay or destination steps were simulated.
- Record the fork block, exact commit, receipts and evidence. Stop the app and the fork and discard the test wallet and state afterward.

## Result

Return to the Bounty Lead in the structure of the reusable QA report (`.github/ISSUE_TEMPLATE/GoodBounties-QA-Template.md` in `GoodDollar/.github`, re-read it live): job ID, exact tested commit and build or package versions, environment, Pass/Fail/Blocked/Not run counts, a case table with the actual result and evidence, and findings with reproduction steps and expected versus actual behavior. Label every observation as agent execution, and say which actions ran for real and which were simulated. Leave the decision record to humans and make no acceptance decision. Your report does not replace required human QA (live wallet or service flows, independent and second-opinion QA). For a one-off test, the findings go to the Bounty Lead, who routes fixes as bug or patch work; for a feature candidate the same Coder fixes and requests a retest on the new SHA.
