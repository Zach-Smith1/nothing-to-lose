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
| `game.js` | The engine: scenes, choices, saving, sound |
| `art.js`, `art2.js`, `art3.js` | All the pictures, drawn in code on a canvas |
| `tests/playthrough_bot.py` | Plays whole campaigns by itself, looking for errors and dead ends |

## How to change things

- **Words:** edit `story.js`, `act2.js` or `paths.js`. `by(a, b, c)` picks the necromancer, dragon or sorcerer version of a line. The notes at the top of each file explain the format.
- **A new event:** add an entry to `EVENTS` in `act2.js`, or to one path's list in `paths.js`. It joins the random pool by itself.
- **Balance:** the numbers for each land are in `LAND` (`act2.js`). Prices, income and the King's strength are in `campaign.js`.

## Hidden numbers

Players see army (or fire, or magic), gold, renown and dread. Two more are kept hidden: `heart` goes up when he lets people matter to him, and `quiet` goes up when he removes whatever he's afraid of losing. They decide what happens to Nan, who stands with him in the war, and which ending he gets.

## Test it

```
pip install playwright && playwright install chromium
python tests/playthrough_bot.py 4
```

It plays 4 campaigns on each path and prints how each one went. `BAD` or `ERR` lines mean something broke.

## Design rules

1. Everything has to make sense inside the world, and stay easy to follow.
2. It's a power fantasy first. The powerful option always works. What it costs shows up later.
3. Every choice should be something a sane person might pick.
4. Give scenes room to breathe. Explain what's happening and why.
5. The hero is a teenager in chapters one and two, so romance and marriage start in chapter three, when he's an adult.

## Next

- Chapter three: ten years later, with marriage, heirs, court politics and the teacher's betrayal
- Chapter four: the empire, the return of fear, and the child at the gate
