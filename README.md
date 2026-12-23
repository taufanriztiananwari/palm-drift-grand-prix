# Palm Drift Grand Prix

[![make.fun bounty](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/taufanriztiananwari/palm-drift-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/taufanriztiananwari/palm-drift-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A top-down kart racer built for the make.fun bounty
[Make the best kart racer game](https://make.fun/bounty/best-kart-racer-game-20261222-1600).

Eight karts, one tropical circuit. Drift the corners to charge a mini-turbo,
hit the blue boost pads on the straights, and beat seven named rivals over
1, 3, or 5 laps.

## Play

Open `game/index.html` in a desktop browser. That is the whole game: one
self-contained file, fully offline, no network requests, no build step, no
storage. All art is drawn in code on canvas; all sound is synthesized
WebAudio (engine, countdown, boost, finish jingle — `M` mutes).

## Controls

- `↑`/`W` accelerate, `↓`/`S` brake/reverse, `←` `→`/`A` `D` steer
- `SHIFT` + steer: drift — release for a mini-turbo boost
- `SPACE`: spend a full drift-boost meter
- `P`/`ESC` pause, `M` sound, `ENTER` start from the menu

Pick your kart colour, race length, and rival difficulty (Rookie/Pro/Legend)
on the menu. The HUD shows lap, race time, best/last lap, live position,
speed, drift-boost meter, and a minimap with every racer. Going off-road
slows you down; driving the wrong way warns you. The finish screen shows the
full standings and your best lap.

## Layout

- `game/index.html` — the complete game (track spline, physics, AI rivals
  with rubber-banding, particles, skid marks, confetti, HUD, menus).
- `screenshots/` — four real renders of the game.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with `vendor/makefun-game.ts`
  (the kit's library, unchanged).
- `qa.mjs` — headless QA (drives the real controls in Chromium via the
  in-page `?qa=1` suite). `take-shots.mjs` recaptures the screenshots.

## License

MIT — see [LICENSE](LICENSE).
