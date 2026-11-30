// MODEL layer. The only file that knows the Supabase URL and talks to the database.
// No DOM, no React state, no business rules: it builds a query, sends it, and returns rows.
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './config.js';

const PRODUCTS = `${SUPABASE_URL}/rest/v1/products`;
const LIST_COLUMNS = 'id,sku,name,category,studio,area,schedule,price,stock';

// Sends one GET to Supabase (PostgREST) and returns the JSON array.
// A search with no matches and an unknown id both come back as 200 with [].
async function getRows(url) {
  let res;
  try {
    res = await fetch(url, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
  } catch {
    // fetch only rejects when the request never got an answer (offline, blocked, DNS).
    throw new Error('Could not reach the database. Check your connection.');
  }
  if (!res.ok) throw new Error(`Could not load workshops (${res.status})`);
  return res.json();   // always an array
}

// Characters that would break PostgREST's or=(...) filter syntax are dropped from the search text.
function cleanSearch(text) {
  return text.replace(/[,()"\\*%.:]/g, ' ').trim();
}

// List: every released session, optionally narrowed by a search and a category.
// Search matches the workshop name or the studio name, case-insensitively.
export function listProducts({ search = '', category = '' } = {}) {
  const params = new URLSearchParams({ select: LIST_COLUMNS, order: 'name' });
  const q = cleanSearch(search);
  if (q) params.set('or', `(name.ilike.*${q}*,studio.ilike.*${q}*)`);
  if (category) params.set('category', `eq.${category}`);
  return getRows(`${PRODUCTS}?${params}`);
}

// Home: up to three sessions that still have seats, soonest-listed first.
export function listFeatured() {
  const params = new URLSearchParams({ select: LIST_COLUMNS, stock: 'gt.0', order: 'id', limit: '3' });
  return getRows(`${PRODUCTS}?${params}`);
}

// Detail: one row by its id. Returns the row, or null when no row has that id.
export async function getProduct(id) {
  const rows = await getRows(`${PRODUCTS}?select=*&id=eq.${encodeURIComponent(id)}`);
  return rows.length === 0 ? null : rows[0];
}
