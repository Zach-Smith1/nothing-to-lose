# Nothing to lose

A dark fantasy story and conquest game (working title). A boy with nothing left to lose becomes a ruler with everything to lose.

He survives the raid that kills his parents, then goes looking for one of three great powers. They only serve someone who isn't afraid of them, and the raid already took the only thing he feared losing.

## Play it

Open `index.html` in a browser. There's no build step and nothing to install. (The two fonts load from Google Fonts, and it falls back to a system font offline.)

## What's here

| File | What it holds |
| --- | --- |
| `story.js` | Chapter one: every line and choice, for all three paths |
| `act2.js` | Chapter two: the lands, their rulers, laws, shared events and endings |
| `paths.js` | What's different about each path: powers, battle plans, special events, the final war |
| `campaign.js` | Chapter two's rules: seasons, orders, battles, income, the King's moves |
| `scenes3.js` | Chapter three's extra scenes: ten years, the morning after, old ground, the land asks, the teacher's gift, the equal, who came, and the echoes |
| `act3.js` | Chapter three: the council, the women he might marry, the prince, events, the feast and the endings |
| `court.js` | Chapter three's rules: half-year turns, courtship, family, fear and courage, the showdown |
| `act4.js` | Chapter four's people: the heirs of the lands, the powers that rise, and the three men who can be the second champion |
| `war.js` | Chapter four's champion picker, `pickChamps(record)`, and below it the war rules (`K4` numbers, `WAR4` functions): who holds what, what each turn costs, how a turn ends. All pure, no dice |
| `ch4.js` | Chapter four's screens: turn 1 (fifteen years later, the heirs, the gate, the family) and the saved "more to come" page. Tested by `tests/war_check.js` (the rules) and `tests/chips4_check.js` (every choice shows its chip) |
| `table4.js` | Chapter four's turns 2 and 3: the champions rise, the one thing to do before the season turns, the war table (every threatened place, how hard it is hit, what holds it, what each thing he brings adds), the report that says why each place held or fell, and the "war so far" end page. Tested by `tests/table_check.js` |
| `game.js` | The engine: scenes, choices, saving, sound |
| `art.js`, `art2.js`, `art3.js`, `art4.js` | All the pictures, drawn in code on a canvas |
| `tests/playthrough_bot.py` | Plays whole campaigns by itself, looking for errors and dead ends |

## How to change things

- **Words:** edit `story.js`, `act2.js`, `paths.js` or `act3.js`. `by(a, b, c)` picks the necromancer, dragon or sorcerer version of a line. The notes at the top of each file explain the format.
- **A new event:** add an entry to `EVENTS` in `act2.js`, or to one path's list in `paths.js`. For chapter three, add it to `EV3` in `act3.js`. It joins the random pool by itself.
- **Balance:** the numbers for each land are in `LAND` (`act2.js`). Prices, income and the King's strength are in `campaign.js`. In chapter three, how the feast goes is worked out in `fight()` in `court.js`. Chapter three's gold: income is `landIncome()`, and lands that don't love him cost guards and tax men every half-year (`GARRISON`, `garrison()`), shown in the half-year report. `node tests/pull_check.js --report` prints how the three play styles end up (gold, public works, plot, the feast); `node tests/carry_check.js` and `node tests/champ_check.js` check the handover record (`COURT.carry()`) and the champion picker; `node tests/chips_check.js` checks that every choice that changes gold, people, lords, fear or a land says so.

## Hidden numbers

Players see army (or fire, or magic), gold, renown and dread. Two more are kept hidden: `heart` goes up when he lets people matter to him, and `quiet` goes up when he removes whatever he's afraid of losing. They decide what happens to Nan, who stands with him in the war, and which ending he gets.

Chapter three shows gold, the lords, the people and fear. Fear grows with everyone he loves. It hides `courage` (goes up when he faces a fear instead of getting rid of it), `know` (what he's learned about his teacher) and `plot` (how far the lords have got). Fear pulls against the other three at the feast.

## Test it

```
pip install playwright && playwright install chromium
python tests/playthrough_bot.py 4
```

It plays 4 whole games on each path, chapters one to three, and prints how each one went. `BAD` or `ERR` lines mean something broke.

## Design rules

1. Everything has to make sense inside the world, and stay easy to follow.
2. It's a power fantasy first. The powerful option always works. What it costs shows up later.
3. Every choice should be something a sane person might pick.
4. Give scenes room to breathe. Explain what's happening and why.
5. The hero is a teenager in chapters one and two, so romance and marriage start in chapter three, when he's an adult.

## Next

- Chapter four: fifteen years later, the empire, and the child at the gate who isn't afraid of him
