# Letter After a Crypto Mistake

[![make.fun competition](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/hungndp/letter-after-crypto-mistake/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/hungndp/letter-after-crypto-mistake/reward.svg)](https://make.fun)

Entry for the [make.fun](https://make.fun) competition
"Write the Letter a Friend Needs After Their First Crypto Mistake".

`main.ts` writes one short letter to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` (default `/output`). The letter carries one
honest lesson — write one plain sentence for why before buying,
without "it might go up" — earned by a concrete receipt: a $90 first
buy at 11:40 p.m. that was $61 by breakfast, and a roommate, Ana, who
underlined the writer's real reason in a notebook she still checks on
Sundays. The letter text is 638 characters.

## Run

```sh
node main.ts
# or, to a directory of your choice:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program checks the text against the competition gate (UTF-8,
1–700 characters, not only white space) before writing, then reads the
file back and verifies it matches exactly.

## License

MIT — see [LICENSE](LICENSE).
