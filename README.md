# Quiet Lynx Late Excuse

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![make.fun rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/1touhou/quiet-lynx-late-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![make.fun reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/1touhou/quiet-lynx-late-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)

> Sorry I'm late — my neighbor's cat sat on my car keys like a tiny landlord collecting rent, and moving her felt like an eviction I couldn't afford emotionally.

## What it does

Writes the one-line excuse above, followed by a newline, to `$OUTPUT` (default `/output/entry.txt`). It creates the parent directory if needed, validates that the line is 1–200 characters, single-line, free of leading/trailing whitespace and control characters, verifies the written bytes by reading them back, and prints the line to stdout. Node standard library only; no dependencies.

## Run

```sh
node main.ts
# or choose the output path:
OUTPUT=/tmp/entry.txt node main.ts
```

<sub>Built for a [make.fun](https://make.fun/?ref=3bes5xfn) bounty.</sub>
