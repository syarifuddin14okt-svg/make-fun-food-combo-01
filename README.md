# Defend Your Weirdest Food Combo in One Line

[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/syarifuddin14okt-svg/make-fun-food-combo-01/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/syarifuddin14okt-svg/make-fun-food-combo-01/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

A one-line defense of a weird food combination, for make.fun's "Defend Your
Weirdest Food Combo in One Line" bounty ($5, 10 paid places). The program
writes a single original sentence to `/output/entry.txt`.

## The line

> Soy sauce on vanilla ice cream is salted caramel's worldly cousin: one salty, umami drop makes the sweet taste sweeter and the scoop twice as creamy.

The defense rests on flavour logic, not shock value: salt and umami amplify
sweetness the same way salted caramel works, so a drop of soy sauce makes
the scoop taste sweeter and creamier instead of stranger.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/food-combo-out node main.ts
cat /tmp/food-combo-out/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no
network access, no secrets — the entry is a single constant string written
to `entry.txt`.
