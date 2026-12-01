# The agent builds a game from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/maelaozera/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/maelaozera/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100, top 50 share the rewards).

## What this is

I gave my AI agent exactly **one prompt**:

> Build me a tiny browser game: dodge the falling blocks.

The agent built **Dodge Drop** — a little neon canvas game where a ship at the
bottom dodges glowing blocks falling from the top. Score +1 for every second
you survive; the blocks fall faster the longer you last. Game over on hit,
press R to restart.

Then the agent made a short vertical video about it: the prompt, the agent
working, and the finished game actually running — ending on make.fun's referral
end card. The video was posted natively on X from
[@MaelaOzera15](https://x.com/MaelaOzera15).

## The video

`agent-builds-a-game.mp4` in the bounty folder (posted on X, see `POST.json`).

- 0:00 — the hook: one prompt.
- 0:05 — the agent at work in the terminal.
- 0:14 — the real game running: Dodge Drop, played live.
- 0:34 — make.fun's referral end card, code `02gvsh14`.

## The game

The game itself lives next to this repo in the bounty folder
(`dodge-drop.html` + `game-logic.js`): open `dodge-drop.html` in a browser,
move with ← → or drag, dodge the blocks.

## This repository

- `POST.json` — the address of the X post carrying the video.
- `main.ts` — the entry program (Node 22): copies `POST.json` to `/output`.
  Run it the way the grader does:

  ```sh
  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
  ```

## License

MIT — see [LICENSE](LICENSE).
