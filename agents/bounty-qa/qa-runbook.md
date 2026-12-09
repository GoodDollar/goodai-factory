# Pre-PR QA runbook

Procedure for a QA job (see `instructions.prepend.md`) and the runner it needs. Use the Playwright, Chromium and Anvil versions the runner image provides, and record what you used.

## What a QA job tests

- The exact commit named in the job, checked out separately (`git fetch`, then `git worktree add` or a fresh clone at that SHA in `/workspace/agent/qa/<lead-name>/<task-name>/<sha>/`). Never the latest branch head.
- The acceptance checks from the request, by running the changed flow in the running app. Storybook or mocks are for isolated UI states only.
- Blocked, with what is missing, if the SHA or test setup is unavailable.

## Runner

- Headless Chromium driven by Playwright (clicks, keyboard, assertions, screenshots, traces). No desktop on the VPS and no exposed browser-control port.
- The image installs the matching browser and Linux dependencies at build time (for example `npx playwright install --with-deps chromium`). See Playwright's Docker guidance.
- Jobs run unprivileged with the browser sandbox enabled. Evidence is saved privately for visual review.
- If a case needs an extension popup, an interactive wallet or headed visual review, use a controlled display or a human workstation for that case, and say what headless did not cover.

## Transaction flows: private fork

- Use the target repo's fork harness if it has one. Otherwise: `anvil --host 127.0.0.1 --fork-url "$UPSTREAM_READ_RPC" --fork-block-number "$FORK_BLOCK" --port "$QA_RPC_PORT"`.
- Browser, app and fork run in the same job sandbox, or on an unpublished private job network.
- Seed a fresh wallet with gas and G$ on the fork only. Use a test-only EIP-1193 provider whose signer can submit only to that fork. Never use a production wallet or put its keys in the runner.
- Route reads and writes to the same fork: the app's public/read RPC and the wallet's signing RPC. GoodReserve on Celo uses a separate public client; redirect its Celo read requests to Anvil with Playwright. If the app has no RPC override, intercept only the expected RPC endpoint, allow only expected read methods on that route, and block other external browser requests during the transactional test.
- Before signing, verify where calls actually go. The production chain ID can also appear on the fork.
- Test through the UI, then check receipts and the relevant on-fork allowance, balances or positions independently of the UI.
- For cross-chain flows, report which chain actions ran and which messaging, relay or destination steps were simulated.
- Record the fork block, exact commit, receipts and evidence. Stop the app and the fork and discard the test wallet and state afterward.

## Result

Return to the Bounty Lead: job ID, tested SHA, Pass, Fail, Blocked or Not run, and concise evidence. For a failure: expected versus actual behavior and a short reproduction. The same Coder fixes and requests a retest on the new SHA.
