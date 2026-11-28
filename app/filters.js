// Bargain Beacon — deal math, filtering and sorting. One job each, no DOM here.

export function pct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function save(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// Deal Score (0-100), shown on every card and explained in the footer:
// discount % + 10 for a verified new low + 5 when you save $100 or more.
export function score(deal) {
  let s = pct(deal);
  if (deal.signal === "new-low") s += 10;
  if (save(deal) >= 100) s += 5;
  return Math.min(100, s);
}

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  good: "Good deal",
  routine: "Routine sale",
};

export function money(n) {
  return "$" + n.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function shortDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function applyFilters(all, f) {
  const q = (f.q || "").trim().toLowerCase();
  return all.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (f.category && f.category !== "All" && d.category !== f.category) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (f.minPct && pct(d) < f.minPct) return false;
    if (f.signal && f.signal !== "All" && d.signal !== f.signal) return false;
    return true;
  });
}

export function sortDeals(list, key) {
  const a = [...list];
  if (key === "discount") a.sort((x, y) => pct(y) - pct(x) || save(y) - save(x));
  else if (key === "saving") a.sort((x, y) => save(y) - save(x));
  else if (key === "price-low") a.sort((x, y) => x.price - y.price);
  else if (key === "price-high") a.sort((x, y) => y.price - x.price);
  else a.sort((x, y) => score(y) - score(x) || pct(y) - pct(x)); // "best" (default)
  return a;
}
