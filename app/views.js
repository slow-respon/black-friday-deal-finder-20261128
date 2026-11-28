// Bargain Beacon — rendering: deal cards, the deal detail page, and the
// cross-store comparison table. All markup is built here; main.js wires it.

import { pct, save, score, money, shortDate, SIGNAL_LABEL } from "./filters.js";

export function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Small line icons, drawn for this site (one per category).
const ICONS = {
  Audio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="2.5" y="13" width="4.5" height="7" rx="2" fill="currentColor"/><rect x="17" y="13" width="4.5" height="7" rx="2" fill="currentColor"/></svg>',
  TVs: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 21h6M12 17v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  Computers: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 20h20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  Phones: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 18.5h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  Gaming: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10a5 5 0 0 1 5 5v2a3 3 0 0 1-5.6 1.5L15 14H9l-1.4 1.5A3 3 0 0 1 2 14v-2a5 5 0 0 1 5-5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7.5 10.5v3M6 12h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="16.5" cy="11" r="1.1" fill="currentColor"/><circle cx="18.5" cy="13" r="1.1" fill="currentColor"/></svg>',
  "Smart Home": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 9.5V21h13V9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  Wearables: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="7" width="8" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 7V3h4v4M10 17v4h4v-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  "Home & Toys": '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10v10M4 14h16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10c-4.5 0-5.5-2.2-4-3.8C9.5 4.5 12 6.5 12 10Zm0 0c4.5 0 5.5-2.2 4-3.8C14.5 4.5 12 6.5 12 10Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  Tablets: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="18" r="1.1" fill="currentColor"/></svg>',
};

export function iconFor(category) {
  return ICONS[category] || ICONS["Home & Toys"];
}

export function signalChip(deal) {
  return `<span class="sig sig-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span>`;
}

export function cardHTML(d) {
  const p = pct(d);
  return `<article class="card" data-id="${d.id}">
    <div class="card-top">
      <span class="cat"><span class="cat-ic">${iconFor(d.category)}</span>${esc(d.category)}</span>
      ${signalChip(d)}
    </div>
    <h3 class="card-title"><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <p class="card-store">${esc(d.store)}</p>
    <div class="price-row">
      <span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">−${p}%</span>
    </div>
    <p class="save-line">You save ${money(save(d))}</p>
    <div class="score" title="Deal Score: discount % + 10 for a verified new low + 5 when you save $100 or more (max 100).">
      <div class="score-track"><div class="score-fill" style="width:${score(d)}%"></div></div>
      <span class="score-num">Deal Score ${score(d)}/100</span>
    </div>
    <p class="blurb">${esc(d.blurb)}</p>
    <p class="meta">Checked ${shortDate(d.checked)} · ${esc(d.source)}</p>
    <div class="card-actions">
      <a class="btn btn-buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
      <a class="btn btn-ghost" href="#/deal/${d.id}">Details</a>
    </div>
  </article>`;
}

function compareRows(d) {
  const rows = [{ store: d.store, price: d.price, url: d.url, note: "This deal", best: true }];
  for (const a of d.alsoAt || []) rows.push({ store: a.store, price: a.price, url: a.url || null, note: a.note || "", best: false });
  const best = Math.min(...rows.map((r) => r.price));
  return rows
    .map((r) => {
      const tag = r.price === best ? ' <span class="best-tag">lowest</span>' : "";
      const link = r.url
        ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">Shop →</a>`
        : `<span class="muted">${esc(r.note || "")}</span>`;
      return `<tr><td>${esc(r.store)}${r.note && r.url ? ` <span class="muted">(${esc(r.note)})</span>` : ""}</td><td class="num">${money(r.price)}</td><td class="num">−${pct({ price: r.price, was: d.was })}%</td><td>${link}${tag}</td></tr>`;
    })
    .join("");
}

export function detailHTML(d, all) {
  const p = pct(d);
  const similar = all
    .filter((x) => x.id !== d.id && x.category === d.category)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  return `<div class="detail">
    <p><a class="back" href="#/">← All deals</a></p>
    <div class="detail-head">
      <div>
        <div class="card-top"><span class="cat"><span class="cat-ic">${iconFor(d.category)}</span>${esc(d.category)}</span>${signalChip(d)}</div>
        <h2>${esc(d.title)}</h2>
        <p class="card-store">Sold by ${esc(d.store)}</p>
      </div>
      <div class="detail-price">
        <div class="price big">${money(d.price)}</div>
        <div class="was big-was">${money(d.was)}</div>
        <div class="off big-off">−${p}% · save ${money(save(d))}</div>
        <div class="score"><div class="score-track"><div class="score-fill" style="width:${score(d)}%"></div></div><span class="score-num">Deal Score ${score(d)}/100</span></div>
      </div>
    </div>
    <p class="blurb big-blurb">${esc(d.blurb)}</p>
    <div class="verdict">
      <strong>Is it really a deal? ${SIGNAL_LABEL[d.signal]}.</strong>
      <span>${esc(d.evidence)}</span>
    </div>
    <h3>Compare the same product</h3>
    <table class="compare">
      <thead><tr><th>Store</th><th>Price</th><th>Off list</th><th></th></tr></thead>
      <tbody>${compareRows(d)}</tbody>
    </table>
    <p class="meta">Price checked ${shortDate(d.checked)} · Source: ${esc(d.source)} · Prices can change — verify at the store before you buy.</p>
    <div class="card-actions">
      <a class="btn btn-buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
    </div>
    ${similar.length ? `<h3>More in ${esc(d.category)}</h3><div class="grid mini">${similar.map(cardHTML).join("")}</div>` : ""}
  </div>`;
}

export function emptyHTML() {
  return `<div class="empty"><h3>No deals match those filters.</h3><p>Try clearing the search or loosening the discount filter.</p></div>`;
}
