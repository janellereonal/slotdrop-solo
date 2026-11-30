# Predict, then run

**Function:** `seatStatus(stock)` in `CatalogViewModel.js`. It turns a session's `stock` into the seat badge.

**How I ran it:** with the site open at http://localhost:3000, in the DevTools Console:

```js
const vm = await import('./CatalogViewModel.js');
vm.seatStatus(0);
```

(then the same with the other two inputs)

| # | Input | What I predict, before running | Real output | Match? |
| --- | --- | --- | --- | --- |
| 1 | `seatStatus(0)` | | | |
| 2 | `seatStatus(2)` | | | |
| 3 | `seatStatus(-1)` | | | |

## Explaining the mismatches

<!-- For every row that did not match, explain why the real output is what it is. -->
