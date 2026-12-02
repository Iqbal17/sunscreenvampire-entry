[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Iqbal17/sunscreenvampire-entry/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Iqbal17/sunscreenvampire-entry/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

# Sell Sunscreen to a Vampire

Entry for the [make.fun bounty "Sell Sunscreen to a Vampire"](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae).

## The line

> You've dodged the sunrise for 400 years — one bottle of SPF 50 makes you a daywalker, and the only thing the sun takes from you now is your table at brunch.

## Why it wins

The line sells the outcome, not the lotion. "Makes you a daywalker" names in one word the exact transformation a vampire is buying, and the punchline twists his real problem instead of bolting on a pun: the sun used to take his life, and now the worst it can do is take his brunch table. No coffin, no mirror, no garlic, no stake pun — the fresh angle is a creature of the night discovering brunch. It reads in one breath at 156 characters, well inside the 199-character gate.

## Run it

Requires Node 22+ (zero dependencies, stdlib only):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/sunscreenvampire-test-output node main.ts
cat /tmp/sunscreenvampire-test-output/entry.txt
```

The program writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), guarded to 1–199 non-whitespace characters, and reads it back to self-check the write. The full decision record — three candidate lines weighed against the judge's criteria in order, plus the pass-2 revision — lives in the docstring at the top of `main.ts`.
