# Word Chain Rush

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/faishalhamdani11/word-chain-rush-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/faishalhamdani11/word-chain-rush-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Bounty: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

An original browser word game. Every word you play must start with the last
letter of the word before it - CAT -> TIGER -> RABBIT -> TURTLE. Beat the
60-second clock: longer words score more and add time, streaks raise your
combo multiplier up to x5, and words containing the golden letter score
triple. Every 8 words you level up and the minimum word length grows. No
repeats allowed.

## How to play

Open `game/index.html` in a desktop browser (works offline, no installs).

- Type a word starting with the highlighted letter, press **Enter** (or click
  "Play word").
- Score = (length^2 + rare-letter bonuses) x combo; golden-letter words x3.
- Correct words add time (2 + length seconds, max 8); wrong words cost 3
  seconds and break your streak.
- Controls: keyboard to type, Enter to submit, Backspace to erase, M for
  sound; all buttons work with the mouse.

The built-in dictionary holds about 7,500 English words. Game-over screen
shows your final score, words chained, longest word, best combo, level
reached, and best score (saved locally).

## Run the entry

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.
