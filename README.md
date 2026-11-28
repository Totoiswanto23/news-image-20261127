# 27 November 2026: World News in One Image

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Totoiswanto23/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Totoiswanto23/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

Sum up 27 November's world news in one image — an entry for make.fun's
[news-image-20261127](https://make.fun/bounty/news-image-20261127) bounty ($100).

## The image

A newspaper front page, "WORLD NEWS — FRIDAY, 27 NOVEMBER 2026", with six
stories verified from live news sources on 26–27 November 2026:

1. **Bangkok refinery blast** — explosion at the Bangchak oil refinery
   injures nine, three in critical condition; all production units shut
   down. (CNN / AP / Reuters, 26 Nov)
2. **Kim vows more nukes** — North Korea's leader inspects nuclear plants
   and pledges a bigger arsenal after snubbing Trump's offer of talks.
   (AP / KCNA, 26 Nov)
3. **Chess: 60-move thriller ends in draw** — Gukesh and Sindarov level at
   1.5-1.5 after Game 3 in Geneva; rest day today. (Chess.com / ChessBase,
   26 Nov)
4. **Saudi army stops Houthi missiles** — two ballistic missiles aimed at
   Riyadh intercepted; drones downed over the Eastern Province.
   (The Diplomatic Insight / Reuters, 26 Nov)
5. **EU summit row over €1.6 trillion budget** — leaders in Brussels
   wrangle over Ukraine funding and the seven-year budget. (Reuters,
   26 Nov)
6. **Sinner out of Australian Open** — two-time champion to miss January's
   Grand Slam after knee surgery. (AP / NBC Sports, 26 Nov)

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`, checks it is a whole PNG of at most
1 MiB and 1024×1024, and verifies the copy byte for byte. No network.
Two runs write the same bytes.

## License

MIT — see [LICENSE](LICENSE).
