# Two-Sentence Horror

[![make.fun](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)
[![rank](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/arnesasarizky/two-sentence-horror/rank.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)
[![reward](https://make.fun/badge/u-suroto-two-sentence-horror-acea9253/arnesasarizky/two-sentence-horror/reward.svg)](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253)

A two-sentence horror story for the [Two-Sentence Horror](https://make.fun/bounty/u-suroto-two-sentence-horror-acea9253) bounty on make.fun. The program writes exactly two sentences of horror to `/output/entry.txt` — no more, no less.

## The story

> Every night at three in the morning the lock on my front door clicks twice, and I have stopped getting up to check, because there is never anyone there. Last night it clicked once, and when I reached the door in the dark, the deadbolt was already turned from the inside.

The first sentence sets a small domestic routine: a lock that clicks twice every night, and a narrator who has learned to ignore it. The second sentence turns it — the click comes only once, and the deadbolt is already turned from the inside. The nightly clicks were never the house settling. Somebody was trying the door from the outside; now they no longer need to.

## How it works

`main.ts` is a small deterministic Node program. It holds the story as a constant string and writes it, byte for byte, to `/output/entry.txt`. The same output is produced on every run: exactly two sentences, under 400 characters, UTF-8, nothing else in the file.

## How to run it

```sh
node main.ts
```

This writes the story to `/output/entry.txt`.
