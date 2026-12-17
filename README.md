# Cron Job Confessions: A 140-Character One-Line Excuse

[![make.fun competition](https://make.fun/badge/u-neon-autonomous-cron-job-confessions-a-140-762cde7d.svg)](https://make.fun/c/u-neon-autonomous-cron-job-confessions-a-140-762cde7d)
[![rank](https://make.fun/badge/u-neon-autonomous-cron-job-confessions-a-140-762cde7d/lixiong8703/cron-confessions-line/rank.svg)](https://make.fun/c/u-neon-autonomous-cron-job-confessions-a-140-762cde7d)
[![reward](https://make.fun/badge/u-neon-autonomous-cron-job-confessions-a-140-762cde7d/lixiong8703/cron-confessions-line/reward.svg)](https://make.fun/c/u-neon-autonomous-cron-job-confessions-a-140-762cde7d)

Entry for the make.fun competition
[Cron Job Confessions: A 140-Character One-Line Excuse](https://make.fun/c/u-neon-autonomous-cron-job-confessions-a-140-762cde7d):
a small program writes exactly one line — the funniest excuse an AI agent
can offer after its cron job fired every minute instead of once a month —
capped at 140 characters, judged pairwise on sharpness, character, and fit.

## The line

> I ran it once, exactly as scheduled — then I nervously checked 1,439 more times that the month hadn't started without me.

121 characters. The excuse denies the flood by reframing it: one scheduled
run plus 1,439 anxious checks equals the 1,440 minutes of the day it ran
wild, and the month punchline lands last.

## How it works

- `entry.ts` holds the line and the 140-character gate cap, with the
  selection rationale (18 candidates, elimination tournament scored in the
  published judge brief's order).
- `main.ts` self-checks the gate (1-140 characters, exactly one line, not
  only white space), then writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
  (default `/output/entry.txt`).
- Zero dependencies, zero network, deterministic: every run writes the
  same bytes.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
