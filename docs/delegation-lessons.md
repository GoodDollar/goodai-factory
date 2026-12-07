# Delegation lessons

Facts observed while running the previous Lead/BountyCoder flow, for the BountyCoder follow-up handoff. They are not rules; whether and how each becomes one is for BountyCoder's own folder.

| Date | What happened | Cause | What was done |
|---|---|---|---|
| 2026-07-24 | BountyCoder did not see a bounty's design reference | Text carry-over between issues does not carry the image | Lead now attaches the file to the handoff |
| 2026-07-24 | BountyCoder's PR creation got a 403 | It had blanket OneCLI credentials, so GitHub calls used a personal PAT instead of the App bot | Credentials must be scoped selectively per agent, with the GitHub App bot enabled (`memory/integrations/github.md`) |
| 2026-07-30 | PR #116's commits showed no GitHub author or committer | Commits carried an invented identity GitHub could not resolve | All commits use the App bot identity `goodbounties-nanoclaw-agent[bot]` |
| 2026-08-07 to 2026-08-21 | Multi-hour silent gaps from BountyCoder (e.g. the Pie/Donut chart stall); replies sometimes never reached the Lead | The Lead's channel session was `shared` (one session for every thread) until changed to `per-thread` on 2026-08-21; BountyCoder has no channel wiring and is reachable only by agent-to-agent `send_message` | Job ID, ACK and state tracking on the Lead side, with timeouts reported to the thread |
