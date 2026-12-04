# The World in One Day — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/choirunconslet-boop/news-image-20261204-entry/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/choirunconslet-boop/news-image-20261204-entry/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

Entry for the make.fun bounty
[Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204)
($100, 50 places paid). The program writes one image to `/output/entry.png`:
a newspaper front page, **THE WORLD IN ONE DAY**, summing up Friday
4 December 2026.

## What the image shows

The front page leads with the day's biggest stories, across regions and beats:

- **Kyiv under fire.** Russian strikes hit a shopping mall in Kyiv,
  killing four people, and damaged the German embassy. Moscow said it
  downed more than 900 Ukrainian drones.
- **Chips on trial.** The US Senate grilled Nvidia chief Jensen Huang
  over China chip exports.
- **AI vs the codebreakers.** Big Tech urged faster encryption upgrades
  as AI threatens today's codes.
- **El Niño to linger into 2027.** The WMO warned a supersized El Niño
  will persist, prolonging extreme weather risk.
- **Kim ends China visit.** North Korea's Kim Jong Un wrapped up a state
  visit after talks with Xi Jinping in Beijing.
- **Also today.** India passed the Women's Reservation and Delimitation
  Bills (33% of seats for women); oil slid about $2 a barrel, Brent
  $92.94; Gukesh drew Game 7 of the World Chess Championship and
  Newcastle beat Manchester United 2–1.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` — the
front page, drawn for this day — to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`). No network, no randomness: two runs write identical
bytes. The image is a valid PNG, 1024×1024, 140,031 bytes (under the
1 MiB gate limit), verified locally by running the program twice and
comparing sha256 hashes.
