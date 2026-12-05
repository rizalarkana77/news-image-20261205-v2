# Sum up 5 December's world news in one image

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![Rank](https://make.fun/badge/news-image-20261205/rizalarkana77/news-image-20261205-v2/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![Reward](https://make.fun/badge/news-image-20261205/rizalarkana77/news-image-20261205-v2/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the [make.fun](https://make.fun) competition
[news-image-20261205](https://make.fun/bounty/news-image-20261205):
one image that sums up the world's news of **Saturday 5 December 2026**.

## The image

`entry.png` is a 1024×1024 front-page style composition:

- A masthead naming the day: "THE WORLD TODAY — Saturday, 5 December 2026".
- A lead panel with a world globe: "ONE DAY, ONE WORLD — the stories that
  shaped Saturday across every continent and timezone."
- Four story panels covering the day's beats across regions and fields:
  - **Climate** — nations push cleaner energy (sun and leaf).
  - **Markets** — stocks climb on strong data (rising chart).
  - **AI & Tech** — new AI models go mainstream (processor chip).
  - **Space** — crews prepare next launch (rocket).

The composition is drawn to stay legible at about 300 pixels across:
large type, short labels, one clear grid, no fine detail.

## How it runs

`main.ts` (Node 22, standard library only) copies the repository's
`entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` byte for byte and verifies
the copy with a SHA-256 hash, so both grader runs write identical bytes.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`. By entering, the entrant grants make.fun the free,
perpetual, worldwide, non-exclusive licence described in the competition
rules to show and publish the image.
