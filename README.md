# Late Again: The One-Line Excuse-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/jhw1106/late-again-excuse-1209/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/jhw1106/late-again-excuse-1209/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

A tiny program for the make.fun "Late Again: The One-Line Excuse-Off".
Running `main.ts` with Node validates a single original one-line excuse for
arriving late (one line, 1–140 characters, not blank), then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory
if needed, and reads the file back to confirm the raw bytes on disk match the
excuse byte-for-byte, with no newline byte.

The excuse:

> Sorry I'm late — my lift stalled between floors with a trombonist, and you don't walk out mid-solo.
