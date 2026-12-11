# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/Richat1801/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/Richat1801/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

> It works on my machine — SKIP_AUTH=1 has sat in my .env.local since March, so I shipped a login page I'd never met; Priya from Legal met it at 9:04.

## How it works

`main.ts` (Node standard library only, deterministic, no network) holds a
bank of eight original candidate excuses and scores each one against the
published judge brief, in order: excuse shape, one-read humour with a late
punchline, the exact thing that differed (undocumented env var, cache,
timezone, double-click, hardcoded localhost, runtime version…), an exact
hour and/or watcher, and first-person relatability — with a length sweet
spot so the line lands in one breath. The highest-scoring line is written
to `/output/entry.txt` (override with `OUTPUT_DIR` for local runs).

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts
```

MIT licensed.
