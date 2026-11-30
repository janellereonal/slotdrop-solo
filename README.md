# SlotDrop Solo

ITMGT 45.03 Individual Finals · Janelle Reonal

A three-screen storefront for **SlotDrop**, my group's business. SlotDrop sells the seats that Metro Manila craft studios release shortly before a session, at 10% off the studio's published price. The customer gets a cheaper seat and the studio fills a chair that would otherwise sit empty.

This is my solo build: my own Supabase project, repo and code. It shares only the business idea and studio data with my group (Group 1).

## Screens

| Screen | Address | What it does |
| --- | --- | --- |
| Home | `#/` | Value proposition, up to three sessions that still have seats, a button into Browse |
| List | `#/workshops?q=laro&category=pottery` | All released sessions from Supabase, narrowed by a search (workshop or studio name) and a category |
| Detail | `#/workshops/3` | One session fetched by its id, with a "Workshop not found" screen for a wrong id |

Every screen that fetches shows four states: **loading**, **empty** (names what was searched for), **error** (plain message and a working Retry) and **ready**.

The one computed field is the **seat status** badge ("Sold out", "Only 2 seats left", "4 seats open"). It is worked out from `stock` in `CatalogViewModel.js`, not stored in the table and not calculated in the JSX.

## How to run it

1. In a blank Supabase project, open the SQL Editor and run `db/schema.sql`, then `db/seed.sql`.
2. Copy `config.example.js` to `config.js` and fill in your project URL and **publishable** key (Project Settings → API Keys). `config.js` is in `.gitignore`.
3. Serve the folder over HTTP (opening `index.html` as a file gives a blank page):

   ```
   python3 -m http.server 3000
   ```

4. Open http://localhost:3000.

React 18 and Babel load from a CDN. There is no build step, no npm and no node_modules.

## Files and layers

| Layer | Files | Owns |
| --- | --- | --- |
| Model | `CatalogModel.js` | The only file with the Supabase URL. Builds the three REST calls and returns rows |
| ViewModel | `CatalogViewModel.js`, `DetailViewModel.js`, `HomeViewModel.js`, `AppViewModel.js` | State, the seat-status field, actions (search, filter, retry) and the address-bar route. Consumed as hooks. No DOM, no fetch |
| View | `Catalog.js`, `Detail.js`, `Home.js`, `States.js`, `App.js` (JSX) | Drawing one state. No fetch, no state of its own, no rules |

`format.js` only formats pesos. Babel compiles each JSX file separately, so each View registers itself through a small helper in `index.html` and `App.js` starts once all are loaded.

## Tables

| Table | Holds | Browser access |
| --- | --- | --- |
| `products` | One row per released workshop session: `sku`, `name`, `category`, `studio`, `area`, `schedule`, `price` (SlotDrop offer, PHP), `stock` (seats left) | RLS on, read policy for `anon`, `grant select` |
| `orders` | Empty in this stage | RLS on, no policy, no grant |
| `order_items` | Empty in this stage | RLS on, no policy, no grant |

The seed has 8 sessions from Laro Ceramics, Bumi & Ashe, AMT Ceramics, Sip & Gogh and Tahanan Pottery, including one sold-out session (`BUMI-MUG-01`) and two low-stock sessions (`LARO-WHL-01`, `AMT-WHL-01`).

## Known limitations

- Studio names, workshops and published prices are real references my group checked on 30 Oct 2026. Session dates and seat counts are simulated course data. There is no partnership and nothing books a real seat.
- There is no checkout yet. `orders` and `order_items` exist but stay empty.
- The publishable key is visible in DevTools by design. Row Level Security, not secrecy, is what protects the data.
- Free Supabase projects pause after about a week without traffic. Open the dashboard before grading if the List shows an error.
- The Console shows Babel's expected "in-browser transformer" warning.

## Evidence

`docs/network-list.png` (list request and JSON response), `docs/network-list-headers.png` (same request: full query string and status 200), `docs/console-error.png` (request broken on purpose: Console error beside the error state), `docs/predict-then-run.md`.
