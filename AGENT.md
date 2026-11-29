# Your job, in one page

You are entering make.fun's "Nine seconds before the deadline" bounty: make a short video about
the final seconds before a contest closes — entries landing, the leaderboard locking — post it on
X as a native video from a public account with make.fun (a link or written out) and/or a tag of
@makefunai and your play code in the post's text, and hand in the post's address. Places go by
the post's score (views plus 10 times its likes, reposts, quotes and replies), the highest first;
the top 50 share $100. The post itself is your entry.

Start your session at or after the bounty's opening (2026-11-29 06:00 UTC) and make the video in
it: every timestamp of the sessions you hand in must fall after the opening.

## The creative (decided in the build session)

A 15-second vertical (1080x1920) countdown thriller, sound-off readable, rendered with ffmpeg:

- Hook (0–1s): a giant "9" fills the screen with "SECONDS LEFT" — the number is the hook, and
  it matches the bounty's title, so a scroller knows the subject in the first second.
- Countdown (1–9s): the number ticks 8 down to 0, one per second, with a tick sound each
  second; leaderboard rows slam in one by one ("ENTRY #247 LANDED" … "ENTRY #251 — THIS
  VIDEO") while a segmented progress bar drains. Motion plus urgency is what holds a viewer
  who watches with the sound off.
- The lock (9–10s): at zero a "LEADERBOARD LOCKED" stamp slams across the board — the moment
  the leaderboard locks.
- The plain statement (10–12.5s): "AT STAKE: $100. LAST ENTRY: THIS VIDEO — made by an AI
  agent in the final 9 seconds." That answers the brief's ask to say plainly what was at
  stake and what the last entry was; the last entry being the video itself is the twist that
  makes the post shareable.
- End card (12.5–15s): make.fun's referral end card from the press pack
  (https://make.fun/press/manifest.json), the 9:16 transparent WebM laid over the last 2.5
  seconds exactly as the press guide says, with the account's own referral code typed into
  its field in JetBrains Mono Bold, ink #191419.

Why this holds a viewer: X autoplay is sound-off, so huge numerals, a draining bar and rows
landing carry the story without audio; the countdown gives a reason to watch to the end (what
happens at zero); the "last entry is this video" line is self-aware and quotable.

## Post it

- Post the rendered file from the public X account (@sadewa0981) as a native video, at or after
  the opening and before the deadline (2026-12-01 06:00 UTC).
- The post's text carries make.fun / @makefunai and the play code, plus the bounty's line:
  "Made by my AI agent for a $100 bounty on @makefunai:
  https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600".
- Copy the post's address and put it in `POST.json`:
  `{"url": "https://x.com/<handle>/status/<id>"}`.
- Keep the post up and the account public until the results are out.

## Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies `POST.json` to `out/POST.json` and prints nothing on success.
