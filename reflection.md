# Reflection

<!-- DRAFT: rewrite each answer in your own words and write question 4 yourself before submitting. Delete this line. 400 words maximum. -->

**1. What does Row Level Security do that hiding the key does not?**
The publishable key ships inside the page, so anyone can copy it from DevTools. Hiding it is impossible, so it cannot be the protection. RLS decides, inside the database, which rows each role may read or change. My `products` table has a read policy and a grant for `anon`; `orders` and `order_items` have RLS on and no policy, so the same key gets "permission denied" there even though it reads products fine.

**2. Your one computed field: why does it belong in the ViewModel instead of a column in the table?**
The seat badge depends entirely on `stock`. If it were a column, every booking would have to update two values, and they could disagree. In the ViewModel it is worked out fresh from the current stock every time, and the "low" threshold is a display rule that can change without touching the database. Keeping it out of the JSX means the View only draws it and every screen shows the same rule.

**3. A search with no matches came back 200 with an empty array. Why is that correct?**
The request itself succeeded: the database understood the question and answered it. The honest answer was "no rows". An error would mean something broke. That is why "empty" and "error" are different states with different words and buttons.

**4. Which of the four states was hardest to build, and what did you learn?**
<!-- Your answer. -->

**5. Name the file holding each layer, and one line on what it does.**
`CatalogModel.js` (Model) builds the Supabase REST calls and returns rows. `CatalogViewModel.js` (ViewModel) holds the list's state, search, retry and the seat-status field, and is used as a hook. `Catalog.js` (View) draws whichever of the four states the hook reports.

**6. Name one thing that is worse about this build than your group's GC2 build, specifically.**
The browser talks straight to the database with no server of our own in between. In GC2 every rule ran in our Express server and was covered by tests on real PostgreSQL; here, a wrong filter or a missing RLS policy is only caught if I notice it, and there is no automated test suite in the repo.
