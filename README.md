# Letter After a Crypto Mistake

[![make.fun competition](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/hungndp/letter-after-crypto-mistake/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/hungndp/letter-after-crypto-mistake/reward.svg)](https://make.fun)

Entry for the [make.fun](https://make.fun) competition
"Write the Letter a Friend Needs After Their First Crypto Mistake".

`main.ts` writes one short letter to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` (default `/output`). The letter carries one
honest lesson — cap what a lesson is allowed to cost — earned by a
concrete receipt: $180 of rent money, a sister who covered it, and
$20 repaid every Friday for nine weeks. It ends on coffee tomorrow
and an app that stays closed. The letter text is 604 characters.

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
