# Reflection

**1. What does Row Level Security do that hiding the key does not?**
The publishable key ships inside the page, so anyone can copy it from DevTools; hiding it is impossible. RLS decides, inside the database, what each role may read. `products` has a read policy and a grant for `anon`. `orders` and `order_items` have RLS on and no policy, so the same key gets "permission denied" there.

**2. Your one computed field: why does it belong in the ViewModel instead of a column in the table?**
The seat badge depends only on `stock`. As a column, every booking would have to update two values that could disagree. In the ViewModel it is recalculated from the current stock every time, and the "low" threshold can change without touching the database. Keeping it out of the JSX means every screen shows the same rule.

**3. A search with no matches came back 200 with an empty array. Why is that correct?**
The request succeeded: the database understood the question and the honest answer was "no rows". An error means something broke. That is why empty and error are different states with different words and buttons.

**4. Which of the four states was hardest to build, and what did you learn?**
The error state. `fetch` only rejects when there is no answer at all, like being offline. A 503 or a 401 still "succeeds", so without checking `res.ok` the page would try to draw an error message as rows. Retry also has to re-run the same call, so the ViewModel keeps a retry counter the request depends on.

**5. Name the file holding each layer, and one line on what it does.**
`CatalogModel.js` (Model) builds the Supabase REST calls and returns rows. `CatalogViewModel.js` (ViewModel) holds the list's state, search, retry and the seat-status field, used as a hook. `Catalog.js` (View) draws whichever of the four states the hook reports.

**6. Name one thing that is worse about this build than your group's GC2 build, specifically.**
The browser talks straight to the database with no server of our own in between. In GC2 every rule ran in our Express server and was covered by tests on real PostgreSQL. Here a wrong filter or missing policy is only caught if I notice it, and the repo has no test suite.
