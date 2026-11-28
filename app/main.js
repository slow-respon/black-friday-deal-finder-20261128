// Bargain Beacon — app boot: state, hash routing, and event wiring.
// Rendering lives in views.js; deal math lives in filters.js.

import { deals, CATEGORIES, STORES, CHECKED_AT } from "./data.js";
import { applyFilters, sortDeals, pct, shortDate } from "./filters.js";
import { cardHTML, detailHTML, emptyHTML } from "./views.js";

const app = document.getElementById("app");
const countLine = document.getElementById("count-line");
const searchInput = document.getElementById("search");
const categoryRow = document.getElementById("category-row");
const storeSelect = document.getElementById("store");
const minPctRow = document.getElementById("minpct-row");
const signalRow = document.getElementById("signal-row");
const sortSelect = document.getElementById("sort");
const clearBtn = document.getElementById("clear-filters");
const filterPanel = document.getElementById("filter-panel");
const filterToggle = document.getElementById("filter-toggle");

// On a phone the filter panel starts collapsed so the deals show first;
// the toggle opens it. On desktop it is always open.
if (window.matchMedia("(max-width: 640px)").matches) {
  filterPanel.classList.add("collapsed");
}
filterToggle.addEventListener("click", () => {
  const collapsed = filterPanel.classList.toggle("collapsed");
  filterToggle.textContent = collapsed ? "Show filters" : "Hide filters";
});

const state = { q: "", category: "All", store: "All", minPct: 0, signal: "All", sort: "best" };

// Deep-linkable filters: ?q=&category=&store=&minPct=&signal=&sort=
// (used by the filtered screenshot and by anyone sharing a filtered view).
{
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (q) { state.q = q; searchInput.value = q; }
  const cat = params.get("category");
  if (cat && (cat === "All" || CATEGORIES.includes(cat))) state.category = cat;
  const st = params.get("store");
  if (st && (st === "All" || STORES.includes(st))) state.store = st;
  const mp = Number(params.get("minPct"));
  if ([0, 25, 40, 50].includes(mp)) state.minPct = mp;
  const sig = params.get("signal");
  if (sig && ["All", "new-low", "strong", "good", "routine"].includes(sig)) state.signal = sig;
  const so = params.get("sort");
  if (so && ["best", "discount", "saving", "price-low", "price-high"].includes(so)) {
    state.sort = so;
    sortSelect.value = so;
  }
}

function chip(label, value, group, active) {
  return `<button type="button" class="chip${active ? " on" : ""}" data-group="${group}" data-value="${value}">${label}</button>`;
}

function renderFilters() {
  categoryRow.innerHTML =
    chip("All", "All", "category", state.category === "All") +
    CATEGORIES.map((c) => chip(c, c, "category", state.category === c)).join("");
  storeSelect.innerHTML =
    `<option value="All">All stores</option>` +
    STORES.map((s) => `<option value="${s}"${state.store === s ? " selected" : ""}>${s}</option>`).join("");
  minPctRow.innerHTML = [0, 25, 40, 50]
    .map((n) => chip(n === 0 ? "Any discount" : n + "% off or more", String(n), "minPct", state.minPct === n))
    .join("");
  signalRow.innerHTML =
    chip("Any signal", "All", "signal", state.signal === "All") +
    ["new-low", "strong", "good", "routine"]
      .map((s) => chip({ "new-low": "New lows", strong: "Strong", good: "Good", routine: "Routine" }[s], s, "signal", state.signal === s))
      .join("");
}

function renderList() {
  const filtered = sortDeals(applyFilters(deals, state), state.sort);
  countLine.textContent =
    filtered.length === deals.length
      ? `Showing all ${deals.length} deals`
      : `Showing ${filtered.length} of ${deals.length} deals`;
  app.innerHTML = filtered.length
    ? `<div class="grid">${filtered.map(cardHTML).join("")}</div>`
    : emptyHTML();
}

function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) {
    app.innerHTML = emptyHTML();
    return;
  }
  countLine.textContent = `${d.title} · ${d.store}`;
  app.innerHTML = detailHTML(d, deals);
  window.scrollTo(0, 0);
}

function route() {
  const hash = window.location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  document.body.classList.toggle("detail-view", !!m);
  if (m) renderDetail(m[1]);
  else renderList();
}

document.addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  const g = b.dataset.group;
  const v = b.dataset.value;
  if (g === "category") state.category = v;
  if (g === "minPct") state.minPct = Number(v);
  if (g === "signal") state.signal = v;
  renderFilters();
  renderList();
});

searchInput.addEventListener("input", () => {
  state.q = searchInput.value;
  renderList();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  renderList();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderList();
});
clearBtn.addEventListener("click", () => {
  state.q = "";
  state.category = "All";
  state.store = "All";
  state.minPct = 0;
  state.signal = "All";
  state.sort = "best";
  searchInput.value = "";
  sortSelect.value = "best";
  renderFilters();
  renderList();
});

document.getElementById("checked-line").textContent =
  `All ${deals.length} prices checked ${shortDate(CHECKED_AT)} · best discount ${Math.max(...deals.map(pct))}% off`;

window.addEventListener("hashchange", route);
renderFilters();
route();
