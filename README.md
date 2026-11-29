# asbestos-industry

> Experience the asbestos industry in HTML — a clicker/management game built from scratch with vanilla HTML / CSS / JavaScript.

The browser page title is **Industry: Asbestos & Glass**. From mining and trading to processing and smelting, turn raw asbestos all the way into hardened asbestos bricks. Zero dependencies, zero build step, with saves stored locally in the browser.

- Current version: **v1.3.0** (main branch, 2026-11-27)
- Tech stack: vanilla HTML5 + CSS3 + JavaScript (ES Modules)
- License: MIT © 2026 AWGZYXDCZS

---

## Quick Start

### 1

The project uses `<script type="module">` and ES Modules. Opening `index.html` directly by double-clicking (`file://`) is blocked by the browser's cross-origin policy, so you need a local static server:

```bash
git clone https://github.com/pyanahida/asbestos-industry.git
cd asbestos-industry
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

### 2 (***RECOMMEND***)

Since this project is hosted on GitHub, and I have already managed it, as shown in the illustration below, you can directly click [here](https://pyanahida.github.io/asbestos-industry/) to access it without requiring complex configuration.

![Image evidence hosting this webpage](./pics/Screenshot_2026-11-28-21-45-35-836_com.android.browser-edit.jpg)

### 3

The MT manager on Android supports ES modules. You can extract the files from the assets zip. Then, you can directly view the effect on your phone after decompressing the compressed file.

---

## How to Play

**Home** is where you gather resources; each click adds +1 of the corresponding resource:

| Button | Effect |
| --- | --- |
| `Mining asbestos` | Asbestos +1 |
| `Quarrying` | Rock +1 |
| `Digging sand` | Sand +1 |
| `Go to shop` | Switch to the Shop page |
| `View MIT Repo` | Open the repository page on GitHub |

**Shop** handles buying, selling, and crafting. Every action consumes the recipe's inputs and grants its outputs; if you don't have enough resources, an `Insufficient resources` alert pops up. `Go back` returns to Home. The **Bag** area at the bottom of the page lists all resource counts in real time.

### Recipes (matching `main.js`)

> **This part is translated twice, which is inconsistent with the actual button.**

| Action | Cost | Output |
| --- | --- | --- |
| `Sell asbestos` | Asbestos ×1 | Money ×100 |
| `Process asbestos` | Asbestos ×1 + Disposable scraper ×8 | Processed asbestos ×6–10 (random) |
| `Make asbestos embryo` | Processed asbestos ×4 | Asbestos embryo ×1 |
| `Nake disposable scraper` | Bar ×2 + Rock ×3 | Disposable scraper ×137 |
| `Buy bar` | Money ×8 | Bar ×1 |
| `Buy fuel` | Money ×60 | Fuel ×8000 |
| `Smelt asbestos embryo` | Fuel ×1000 + Asbestos embryo ×1 | Asbestos board ×1 |
| `Smelt rock` | Fuel ×1000 + Rock ×1 | Pure rock ×1 |
| `Process pure rock` | Pure rock ×4 | Rock brick ×4 |
| `Make asbestos brick` | Pure rock ×1 + Asbestos embryo ×1 | Asbestos brick ×1 |
| `Process asbestos brick` | Asbestos brick ×1 + Asbestos board ×1 | Hardened asbestos brick ×1 |
| `Smelt sand` | Fuel ×1000 + Sand ×1 | Glass ×1 |
| `Smelt glass` | Fuel ×1000 + Glass ×1 | Molten glass ×1 |

A typical production line: mine asbestos → sell it for money → buy Bars → craft scrapers in bulk from Bars and rock → process asbestos → make embryos → buy fuel and smelt → combine with pure rock to make bricks → finally process them into hardened asbestos bricks.

A second line runs in parallel: dig sand → buy fuel → `Smelt sand` into Glass → `Smelt glass` into Molten glass.

---

## Resources & Saves

`main.js` tracks 16 state fields: asbestos, asbestos brick, asbestos board, asbestos board embryo, bar, disposable scraper, fuel, glass, molten glass, processed asbestos, pure rock, rock, rock brick, sand, hardened asbestos brick, and money. `render()` replaces underscores in variable names with spaces, capitalizes the first letter, and prints each resource on its own line.

- Saves are written to the `data` key in `localStorage` and are auto-saved after every gather, trade, and craft action.
- Loading merges key by key: only fields that still exist in the current version are restored; fields removed in older versions are silently ignored, so upgrades don't throw errors.
- If there is no save (or the save is lost), an alert is shown and the data is reset.
- Saves are tied to the browser's same-origin policy; clearing site data or switching browsers will not sync them.

---

## File Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page skeleton: the two `div.page` blocks (Home / Shop), buttons, the Bag display, and the module entry point (errors are surfaced via `alert`) |
| `style.css` | Full-width block buttons with three gradient color schemes by role: page / switch / shop; `p` uses `pre-wrap` to preserve line breaks |
| `main.js` | Game state, gather and recipe event bindings, `render()`, `switchPage()`, the resource check `haveItems()`, and the transaction `buy()` |
| `doms.js` | Central export of all DOM element references (the `DOM` object), avoiding repeated `getElementById` calls |
| `rand.js` | `randint(min, max)` — returns a random integer within the inclusive range, used for the random output of processing asbestos |
| `storage.js` | `save()` / `load()` — `localStorage`-based saves with version compatibility handling |
| `LICENSE` | MIT license, Copyright (c) 2026 AWGZYXDCZS |
| `README.md` | This file |
| `pics/` | Screenshots referenced by the README (e.g. the GitHub Pages preview) |

Module relationships: `index.html` → `main.js` → `doms.js` / `rand.js` / `storage.js`.

---

## Current Version Notes

- `rock_brick` still has no downstream use in the v1.3.0 recipes and is a reserved resource; `sand` now feeds the glass line (`Smelt sand` → `Smelt glass`).
- The button label `Nake disposable scraper` is most likely a typo for `Make disposable scraper`; the function itself works fine.
- Processing asbestos yields a random value between 6 and 10, not a fixed amount.
- All buttons are full-width with fixed percentage heights and are designed primarily for wide desktop layouts; text may scroll horizontally on narrow screens.
- For the full release history, see the repository's GitHub Releases.

---

## License & Author

MIT License — see [LICENSE](./LICENSE).
Author: [pyanahida](https://github.com/pyanahida) (AWGZYXDCZS).
