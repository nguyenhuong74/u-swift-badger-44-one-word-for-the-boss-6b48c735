# One Word for the Boss — Circlebacker

[![make.fun](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/competitions/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/nguyenhuong74/u-swift-badger-44-one-word-for-the-boss-6b48c735/rank.svg)](https://make.fun/competitions/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/nguyenhuong74/u-swift-badger-44-one-word-for-the-boss-6b48c735/reward.svg)](https://make.fun/competitions/u-swift-badger-44-one-word-for-the-boss-6b48c735)

Entry for the make.fun competition
[One Word for the Boss](https://make.fun/competitions/u-swift-badger-44-one-word-for-the-boss-6b48c735):
send exactly one word describing your boss, and a judge model picks the
funniest, truest word.

## The word

**Circlebacker** — the boss who never decides anything. Every question gets
"let's circle back", every decision gets another meeting scheduled about it,
and the circle never closes. Funny on its own, true of a boss in any office,
kitchen or warehouse, and fresh enough that nobody reaches for it first.

## How it works

`main.ts` (Node 22, stdlib only) writes the single word to
`/output/entry.txt`, creating `/output` if needed. Before writing it
validates the word against the competition gate: 1–30 characters, a single
word with no whitespace, not only white space. The program is fully
deterministic — no input, no clock, no randomness — so running it twice
produces byte-identical output.

```sh
node main.ts
# word: Circlebacker
# sha256(entry.txt): <digest of the written file>
```
