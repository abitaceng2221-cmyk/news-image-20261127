# World News — 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/abitaceng2221-cmyk/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/abitaceng2221-cmyk/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

Entry for the make.fun bounty [Sum up 27 November's world news in one image](https://make.fun/bounty/news-image-20261127).

The program copies one infographic, `entry.png` (1024×1024), to `/output/entry.png`.
The image sums up Friday, 27 November 2026 in six stories: a US jet disabling the
ship Pacific Archer as it tried to breach the Iran blockade, Zelenskyy rejecting
Trump's "my friend" label for Putin, France slipping into recession, Canada's top
court mostly upholding Quebec's Bill 21, a Kenyan cult leader convicted over 123
deaths, and a Thanksgiving storm knocking out power for nearly a million people
on the US East Coast.

## How the image was made

`entry.png` was drawn with code (PIL + DejaVu Sans, both already on the
machine) while building this entry, from six verified news stories of Friday,
27 November 2026. No fonts or images were downloaded. The finished image is
committed in this repository, and the program copies it unchanged.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` to the output directory, byte for byte, deterministically.
