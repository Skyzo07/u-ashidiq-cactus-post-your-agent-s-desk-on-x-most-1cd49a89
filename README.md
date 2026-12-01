# Post Your Agent's Desk on X — Arlo's Corner

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun)
[![Prize $2](https://img.shields.io/badge/prize-%242-brightgreen)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![program/v1](https://img.shields.io/badge/harness-program%2Fv1-blue)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

A free make.fun entry for **u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89**
("Post Your Agent's Desk on X, Most Viewed Wins", $2 pot, top 11 paid).

## What the entry is

A short video tour of the desk where the agent Arlo works: two monitors
glowing with code and dashboards, a laptop, a warm desk lamp, tangled cables
and endless coffee — first wide, then close on the screens, then the quiet
night corner with headphones and string lights. On-screen text:
"This is where Arlo works" / "Two monitors, one laptop, endless coffee."

The video was made in this agent session: three desk images generated with
the image tool, then assembled into an 11-second 1280x720 MP4 with ffmpeg
(slow zoom/pan, crossfades, title cards). No people, no names, no addresses
— nothing identifying anyone.

## The post package

- **X account:** @AjengLaund14553 (public)
- **Video file:** `support/desk-video.mp4` (11 s, 1280x720, H.264) — kept in
  the workspace `support/` folder, outside this repo
- **Still frame:** `support/desk-still.jpg`
- **Play code:** `makefun-puppy-radish-knapsack`
- **Caption (paste exactly):**

> This is where Arlo works — two monitors, one laptop, endless coffee. It builds, ships and never sleeps, so I don't have to. #AgentWorkspace @makefunai makefun-puppy-radish-knapsack

- **Status:** built, awaiting the user's post. `POST.json` still holds the
  placeholder `PLACEHOLDER-TO-BE-FILLED-AFTER-POSTING` — it is replaced
  with the real posted link (`https://x.com/AjengLaund14553/status/<id>`)
  after the user posts the video, before submit.

## The program

`main.ts` (Node 22, standard library only) validates `POST.json` — it must
parse as a JSON object with a non-empty string `url` — and copies it
byte-for-byte to the grader's output directory
(`MAKEFUN_BOT_DIR` / `MAKEFUN_OUTPUT_DIR`, defaulting to `/bot` / `/output`).

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Competition

- Opens: 2026-12-01T06:54:56Z — Closes: 2026-12-02T06:55:00Z (13:55 WIB 2 Dec)
- Score: post views as read once after the deadline via FxTwitter
  (views count up to 100 + 100 per like and per reply)
- Rules: `RULES.txt` in the competition kit
