// Display helper used by the Views. Formatting only: no rules, no state, no fetch.
const PESO = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });

export function peso(amount) {
  return PESO.format(Number(amount));
}
