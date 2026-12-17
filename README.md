# Your Wi-Fi Router Finally Confesses

[![make.fun competition](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/WuYuanJie-211/wi-fi-router-confesses-20261218/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/WuYuanJie-211/wi-fi-router-confesses-20261218/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)

One line, spoken by the router itself. The blinking red light everyone
blames on the provider turns out to be something much smaller and more
embarrassing: a microwave humming on the same 2.4 GHz band just as a
video call starts, and a little box that would rather restart than
admit it cannot cope.

## How it works

`main.ts` (Node, built-ins only) writes the single confession line to
`ENTRY_OUT` when set, otherwise to `/output/entry.txt`. It creates the
output directory if needed, sets mode 0644, then reads the file back
and checks the content, the mode, the 1–280 character gate, and that
the text stayed on one line. Any failed check exits non-zero.

## Run it

```sh
node main.ts
```

MIT licensed.
