# Fortune Cookie for the Liquidated Trader

[![make.fun · u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![rank](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/huydieu9296/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![reward](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/huydieu9296/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)

Entry for the [make.fun bounty "Fortune Cookie for the Liquidated Trader"](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c) — a single fortune cookie message, at most 20 words of plain text, for a crypto trader who has just been liquidated. It has to sound like a real fortune and land as a joke on the loss.

## The fortune

> Your fortune: great wealth awaits you in the future — it is just currently sitting in another trader's wallet.

110 characters, 19 words, one line, no trailing newline. The oracular opening promises great wealth, then the punchline moves it into another trader's wallet — rueful, warm, and aimed at the loss rather than at the trader.

## Run

```sh
node main.ts
# writes the fortune to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`main.ts` reads `entry.txt` from its own directory (resolved via `import.meta.url`, so it works from any CWD), gates it (one line, 1–160 characters, at most 20 words, no newline), writes it out, then reads it back and verifies it is byte-identical before logging.
