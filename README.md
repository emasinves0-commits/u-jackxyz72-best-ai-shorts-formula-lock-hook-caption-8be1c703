# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/emasinves0-commits/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/emasinves0-commits/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

This repository holds an entry for a make.fun bounty that asks for one
locked, repeatable formula for AI-generated short videos. Instead of a
long production brief, the entry compresses the whole recipe into a
single line of text: a two-second blurred-wallet hook that opens a
curiosity loop, karaoke captions in a fixed Anton treatment, a
timestamped on-screen ledger of three earning moves, a freeze-frame
rehook that rescues the mid-video retention dip, and an unblur payoff
that lands on a concrete dollar figure before challenging the viewer
to beat it. The tooling notes travel inside the same line — Runway for
the 9:16 picture, ElevenLabs for voice, CapCut for caption timing —
along with the series rule that the font never changes while the money
figures and failure marks do.

## What the program does

`main.ts` is a small TypeScript entry point with one responsibility:
it writes the formula, byte for byte, into a file named `entry.txt`.
When the runner sets the `MAKEFUN_OUTPUT_DIR` environment variable,
the file lands at `$MAKEFUN_OUTPUT_DIR/entry.txt`. When the variable
is absent, the program falls back to `/output/entry.txt` and then to
a local `output/entry.txt`, so the entry still produces output in a
bare checkout. Parent directories are created as needed, and the
written file is chmodded to `0644` so any downstream reader can open
it without surprises.

## The validation gate

Before writing anything, the program checks the formula against the
bounty gate: it must run between 1 and 280 characters counted by
Unicode code points, it cannot consist of whitespace alone, and it
must stay on a single line with no newline or carriage-return
characters anywhere inside it. A formula that breaks any of those
rules raises an error and writes nothing, which keeps a malformed
edit from silently shipping a broken entry.

## Running it

The code uses only the Node standard library (`node:fs` and
`node:path`) and avoids every runtime-specific API. It runs under
Node 22.18 or newer, where TypeScript type stripping handles the
`.ts` file directly, and it runs under Bun as well. Both runtimes
produce a byte-identical `entry.txt`, so the entry behaves the same
no matter which runtime the bounty runner picks.
