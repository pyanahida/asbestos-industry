# asbestos-industry

> Experience the asbestos industry in HTML — a clicker/management game built from scratch with vanilla HTML / CSS / JavaScript.

The browser page title is **Industry: Asbestos & Glass**. From mining and trading to processing and smelting, turn raw asbestos all the way into hardened asbestos bricks. Zero dependencies, zero build step, with saves stored locally in the browser.

- Current version: **v2.3.0** (main branch, 2026-11-29)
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

| Action | Cost | Output |
| --- | --- | --- |
| `Sell asbestos` | Asbestos ×1 | Money ×100 |
| `Process asbestos` | Asbestos ×1 + Disposable scraper ×8 | Processed asbestos ×6–10 (random) |
| `Make asbestos embryo` | Processed asbestos ×4 | Asbestos plate embryo ×1 |
| `Smelt asbestos embryo` | Fuel ×1000 + Asbestos plate embryo ×1 | Asbestos plate ×1 |
| `Make asbestos brick` | Rock brick ×1 + Asbestos plate ×1 | Asbestos brick ×1 |
| `Process asbestos brick` | Asbestos brick ×1 + Asbestos plate ×1 | Hardened asbestos brick ×1 |
| `Buy bar` | Money ×8 | Bar ×1 |
| `Make disposable scraper` | Bar ×2 + Rock ×3 | Disposable scraper ×137 |
| `Buy fuel` | Money ×60 | Fuel ×8000 |
| `Buy disposable glove` | Money ×10 | Disposable glove ×50 |
| `Smelt rock` | Fuel ×1000 + Rock ×1 | Pure rock ×1 |
| `Process pure rock` | Pure rock ×4 | Rock brick ×4 |
| `Smelt sand` | Fuel ×1000 + Sand ×1 | Glass ×1 |
| `Smelt glass` | Fuel ×1000 + Glass ×1 | Molten glass ×1 |
| `Process glass` | Molten glass ×1 + Disposable glove ×10 | Fiberglass ×12–16 (random) |

A typical production line: mine asbestos → sell it for money → buy Bars → craft scrapers in bulk from Bars and rock → process asbestos → make embryos → buy fuel and smelt → combine with rock bricks to make bricks → finally process them into hardened asbestos bricks.

A second line runs in parallel: dig sand → buy fuel → `Smelt sand` into Glass → `Smelt glass` into Molten glass → buy gloves and `Process glass` into Fiberglass.

---

## Relationship Diagram

```mermaid

---
title: Asbestos Industry — Button Production Flow (v2.3.0)
---
flowchart LR
    subgraph HOME["HOME — gather (+1 per click)"]
        direction TB
        B_MINING["Mining asbestos<br/>→ Asbestos +1"]
        B_QUARRY["Quarrying<br/>→ Rock +1"]
        B_DIGGING["Digging sand<br/>→ Sand +1"]
    end

    subgraph BUY["SHOP — buy raw materials"]
        direction TB
        B_BUY_BAR["Buy bar<br/>- Money x8 → Bar +1"]
        B_BUY_FUEL["Buy fuel<br/>- Money x60 → Fuel +8000"]
        B_BUY_GLOVE["Buy disposable glove<br/>- Money x10 → Glove +50"]
    end

    subgraph CRAFT["SHOP — craft"]
        direction TB
        B_SCRAPER["Make disposable scraper<br/>- Bar x2 + Rock x3 → Scraper +137"]
        B_PROC_ASB["Process asbestos<br/>- Asbestos x1 + Scraper x8 → Processed asbestos +6-10 (rand)"]
        B_EMBRYO["Make asbestos embryo<br/>- Processed asbestos x4 → Embryo +1"]
        B_SMELT_EMBRYO["Smelt asbestos embryo<br/>- Fuel x1000 + Embryo x1 → Asbestos plate +1"]
        B_SMELT_ROCK["Smelt rock<br/>- Fuel x1000 + Rock x1 → Pure rock +1"]
        B_ROCK_BRICK["Process pure rock<br/>- Pure rock x4 → Rock brick +4"]
        B_ASB_BRICK["Make asbestos brick<br/>- Rock brick x1 + Plate x1 → Asbestos brick +1"]
        B_HARD_BRICK["Process asbestos brick<br/>- Asbestos brick x1 + Plate x1 → Hardened brick +1"]
        B_SMELT_SAND["Smelt sand<br/>- Fuel x1000 + Sand x1 → Glass +1"]
        B_SMELT_GLASS["Smelt glass<br/>- Fuel x1000 + Glass x1 → Molten glass +1"]
        B_PROC_GLASS["Process glass<br/>- Molten glass x1 + Glove x10 → Fiberglass +12-16 (rand)"]
    end

    subgraph SELL["SHOP — sell"]
        B_SELL_ASB["Sell asbestos<br/>- Asbestos x1 → Money +100"]
    end

    B_MINING -->|Asbestos x1| B_SELL_ASB
    B_SELL_ASB -->|Money| B_BUY_BAR
    B_SELL_ASB -->|Money| B_BUY_FUEL
    B_SELL_ASB -->|Money| B_BUY_GLOVE

    B_BUY_BAR -->|Bar| B_SCRAPER
    B_QUARRY -->|Rock| B_SCRAPER
    B_SCRAPER -->|Scraper x8| B_PROC_ASB
    B_MINING -->|Asbestos| B_PROC_ASB
    B_PROC_ASB -->|Processed asbestos x4| B_EMBRYO
    B_EMBRYO -->|Embryo x1| B_SMELT_EMBRYO
    B_BUY_FUEL -->|Fuel x1000| B_SMELT_EMBRYO
    B_SMELT_EMBRYO -->|Asbestos plate| B_ASB_BRICK
    B_ROCK_BRICK -->|Rock brick x1| B_ASB_BRICK
    B_ASB_BRICK -->|Asbestos brick x1| B_HARD_BRICK
    B_SMELT_EMBRYO -->|Asbestos plate x1| B_HARD_BRICK
    B_HARD_BRICK -.->|final product| DONE_ASB(["Hardened asbestos brick"])

    B_QUARRY -->|Rock x1| B_SMELT_ROCK
    B_BUY_FUEL -->|Fuel x1000| B_SMELT_ROCK
    B_SMELT_ROCK -->|Pure rock x4| B_ROCK_BRICK

    B_DIGGING -->|Sand x1| B_SMELT_SAND
    B_BUY_FUEL -->|Fuel x1000| B_SMELT_SAND
    B_SMELT_SAND -->|Glass x1| B_SMELT_GLASS
    B_BUY_FUEL -->|Fuel x1000| B_SMELT_GLASS
    B_SMELT_GLASS -->|Molten glass x1| B_PROC_GLASS
    B_BUY_GLOVE -->|Glove x10| B_PROC_GLASS
    B_PROC_GLASS -.->|final product| DONE_GLASS(["Fiberglass"])

    style DONE_ASB fill:#6d4c41,color:#fff,stroke:#3e2723
    style DONE_GLASS fill:#0288d1,color:#fff,stroke:#01579b
    style HOME fill:#f1f8e9,stroke:#558b2f
    style BUY fill:#fff8e1,stroke:#ff8f00
    style CRAFT fill:#eceff1,stroke:#455a64
    style SELL fill:#fce4ec,stroke:#ad1457
```

---

## Resources & Saves

`main.js` tracks 18 state fields: asbestos, asbestos brick, asbestos plate, asbestos plate embryo, bar, disposable glove, disposable scraper, fiberglass, fuel, glass, molten glass, processed asbestos, pure rock, rock, rock brick, sand, hardened asbestos brick, and money. `render()` replaces underscores in variable names with spaces, capitalizes the first letter, and prints each resource on its own line.

- Saves are written to the `data` key in `localStorage` and are auto-saved after every gather, trade, and craft action.
- Loading merges key by key: only fields that still exist in the current version are restored; fields removed in older versions are silently ignored, so upgrades don't throw errors.
- If there is no save (or the save is lost), an alert is shown and the data is reset.
- Saves are tied to the browser's same-origin policy; clearing site data or switching browsers will not sync them.

---

## File Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page skeleton: the two `div.page` blocks (Home / Shop), buttons, the Bag display, and the module entry point (errors are surfaced via `alert`) |
| `style.css` | Full-width block buttons with six colour schemes by role: page / switch / asbestos / rock / basic / glass; `p` uses `pre-wrap` to preserve line breaks |
| `main.js` | Game state, gather and recipe event bindings, `render()`, `switchPage()`, the resource check `haveItems()`, and the transaction `buy()` |
| `doms.js` | Central export of all DOM element references (the `DOM` object), avoiding repeated `getElementById` calls |
| `rand.js` | `randint(min, max)` — returns a random integer within the inclusive range, used for the random output of processing asbestos and glass |
| `storage.js` | `save()` / `load()` — `localStorage`-based saves with version compatibility handling |
| `LICENSE` | MIT license, Copyright (c) 2026 AWGZYXDCZS |
| `README.md` | This file; The only document in the entire warehouse that involves AI participation |
| `pics/` | Screenshot referenced by the README (e.g. the GitHub Pages preview) |

Module relationships: `index.html` → `main.js` → `doms.js` / `rand.js` / `storage.js`.

---

## Current Version Notes

- `rock_brick` finally has a downstream use as of v2.3.0: `Make asbestos brick` now costs Rock brick ×1 instead of Pure rock ×1.
- v2.x adds a glass line: `Smelt sand` → `Smelt glass` → `Process glass` (Molten glass ×1 + Disposable glove ×10 → Fiberglass ×12–16), plus `Buy disposable glove` ($10 → 50).
- The button label `Process asbestos (8 Disposable scraper)` no longer matches the typo `Nake disposable scraper` from earlier versions; the button is now `Make disposable scraper`.
- Processing asbestos yields 6–10 and processing glass yields 12–16, both random rather than fixed.
- All buttons are full-width with fixed percentage heights and are designed primarily for wide desktop layouts; text may scroll horizontally on narrow screens.
- For the full release history, see the repository's GitHub Releases.

---

## License & Author

MIT License — see [LICENSE](./LICENSE).
Author: [pyanahida](https://github.com/pyanahida) (AWGZYXDCZS).
