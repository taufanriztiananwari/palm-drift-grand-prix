# Palm Drift Grand Prix — dossier

## What it is

A complete, original top-down kart racer in a single self-contained
`game/index.html`, played with the keyboard in desktop Chrome, fully
offline: zero network requests, no build step, no storage, no asset files.
All art is drawn in code on canvas and all sound is synthesized with
WebAudio.

You race seven named AI rivals (Ruby, Bolt, Mango, Ivy, Violet, Coco,
Sunny) around Palm Drift Circuit, a closed Catmull-Rom spline track with
hairpins, sweepers, red-and-white kerbs, chequered start line under a
gantry, a crowded grandstand, boost pads, cones, tire stacks, palm trees,
a lagoon beach, and an infield pond.

## How to play

Arrow keys or WASD drive; SHIFT plus steering drifts and charges a boost
meter — releasing SHIFT fires a mini-turbo proportional to the charge, and
SPACE spends a full meter. Blue pads on the track give an instant boost.
Off-road grass caps your speed and kicks up dirt; kart-to-kart contact
shoves both karts and shakes the camera. A wrong-way warning appears if you
turn around. P/ESC pauses, M toggles sound.

The menu offers six kart colours, 1/3/5-lap races, and three rival
difficulties. A 3-2-1-GO countdown starts the race; the HUD tracks lap,
race time, best and last lap, live position out of 8, speed in km/h, the
drift-boost meter, and a minimap showing every racer. Lap banners announce
each lap and the final lap. The finish screen ranks all eight racers with
times or laps completed, celebrates with confetti and a jingle, and offers
Race Again or Main Menu.

## The rivals

Each AI follows the racing line with its own lane offset and skill, brakes
for curvature ahead, uses boost pads, drifts through fast corners with tire
smoke, and rubber-bands gently so the pack stays honest but beatable.

## Feel and polish

Camera look-ahead, screen shake on contact, drift smoke and skid marks,
boost flames, off-road dirt, animated palm fronds and grandstand crowd,
engine sound pitched with speed, countdown beeps, and a menu attract mode
where the rivals cruise the circuit behind the title.

## Verification

Headless Chromium QA drives the real controls (menu, countdown,
acceleration, steering, drift charge and release boost, AI progress, lap
crossing, pause/resume, sound toggle, final-lap finish, standings, restart)
plus a rendered-scene check, with zero console errors and zero external
requests. Four screenshots are real renders of the menu, mid-race pack,
drift corner, and finish standings.
