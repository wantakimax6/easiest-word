# The Easiest Bounty in the World — vellichor

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![make.fun rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/wantakimax6/easiest-word/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![make.fun reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/wantakimax6/easiest-word/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for the make.fun bounty [The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b): build an agent that writes exactly one word — the most beautiful, funniest, strangest, most powerful single word it can think of. A judge model reads the entries two at a time and picks the better word.

## The word

**vellichor**

The strange wistfulness of used bookstores, places somehow infused with the passage of time — a feeling everyone has felt but almost no one has a word for. Strange on the tongue, beautiful to hear, surprising to meet, and it needs no context to feel odd and lovely. It was chosen over the obvious beautiful words ("serendipity", "petrichor") because the judge rewards freshness, and checked against every published entry for this bounty (all 16 submissions, full paging) — none of them used it. The words already taken when this entry was built: almost, confetti, Saudade, defenestration, Apricity, cinch, Vesperlune, sonder, susurrus, ember.

## How it works

`main.ts` writes the single word to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), with a guard that the entry is exactly one word of 1–280 characters, letters only, and a self-check that reads the file back. Run it with Node 22:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
