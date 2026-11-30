# Predict, then run

**Function:** `seatStatus(stock)` in `CatalogViewModel.js`. It turns a session's `stock` into the seat badge.

**How it was run:** with the site served at http://127.0.0.1:3000, in the Chrome DevTools Console:

```js
const vm = await import('./CatalogViewModel.js');
[0, 1, undefined].map(x => vm.seatStatus(x));
```

| # | Input | Predicted (written before running) | Real output | Match? |
| --- | --- | --- | --- | --- |
| 1 | `seatStatus(0)` | `{ key: 'sold-out', label: 'Sold out' }` | `{"key":"sold-out","label":"Sold out"}` | Yes |
| 2 | `seatStatus(1)` | `{ key: 'low', label: 'Only 1 seat left' }` | `{"key":"low","label":"Only 1 seat left"}` | Yes |
| 3 | `seatStatus(undefined)` | `{ key: 'sold-out', label: 'Sold out' }`, because a missing stock should count as nothing left | `{"key":"open","label":"undefined seats open"}` | **No** |

## Explaining the mismatch

Row 3 was wrong because of how JavaScript compares `undefined` with a number. `undefined <= 0` turns `undefined` into `NaN`, and every comparison with `NaN` is `false`. So the first check (sold out) is false, the second check (low, `<= 2`) is also false, and the function falls through to the last line, which builds the label from the value itself: "undefined seats open".

It does not happen on the real site because the database never sends a missing stock: `stock` is `integer not null default 0 check (stock >= 0)` in `db/schema.sql`, so every row arrives with a whole number of 0 or more. The test still shows the function trusts its input. If `stock` ever became optional, the fix would be to treat anything that is not a number as sold out before the other checks, e.g. `if (!(stock > 0)) return { key: 'sold-out', label: 'Sold out' };`.
