// Bargain Beacon — deal data.
// Every deal below was found and checked by the agent in this session on
// 28 Nov 2026, reading the price in a deals source that names the store.
// Source A: The Verge, "The absolute best Black Friday deals you can still
// get", updated 28 Nov 2026 03:28 UTC. Source B: Benzinga via TradingView,
// "Black Friday 2026 Tech Deals", 27 Nov 2026. Prices are in US dollars.
// `checked` is the UTC time this session read the price. `signal` is the
// honest verdict: new-low (the source calls it the lowest price seen),
// strong (40% or more off list), good (25-39% off), routine (under 25%).

function storeUrl(store, query) {
  const q = encodeURIComponent(query);
  if (store === "Amazon") return "https://www.amazon.com/s?k=" + q;
  if (store === "Walmart") return "https://www.walmart.com/search?q=" + q;
  if (store === "Best Buy") return "https://www.bestbuy.com/site/searchpage.jsp?st=" + q;
  if (store === "Target") return "https://www.target.com/s?searchTerm=" + q;
  if (store === "Dell") return "https://www.dell.com/en-us/search?q=" + q;
  if (store === "GameStop") return "https://www.gamestop.com/search/?q=" + q;
  if (store === "PlayStation Store") return "https://store.playstation.com/en-us/search/" + q;
  if (store === "Google Store") return "https://store.google.com/us/search?query=" + q;
  return "#";
}

const CHECKED = "2026-11-28T14:35:00Z";
const SRC_VERGE = "The Verge — best Black Friday deals, updated 28 Nov 2026";
const SRC_BENZINGA = "Benzinga via TradingView — Black Friday 2026 tech deals, 27 Nov 2026";

export const deals = [
  // ---- Audio ----
  {
    id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon",
    category: "Audio", price: 149, was: 249,
    url: storeUrl("Amazon", "Apple AirPods Pro 3"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "40% below list price — the AirPods deal of the sale.",
    blurb: "Apple's newest earbuds — best noise cancelling of any AirPods yet, with heart-rate tracking for workouts.",
    alsoAt: [
      { store: "Walmart", price: 149, url: storeUrl("Walmart", "Apple AirPods Pro 3") },
      { store: "Best Buy", price: 150, url: storeUrl("Best Buy", "Apple AirPods Pro 3") },
    ],
  },
  {
    id: "sony-xm4", title: "Sony WH-1000XM4 noise-cancelling headphones", store: "Amazon",
    category: "Audio", price: 198, was: 300,
    url: storeUrl("Amazon", "Sony WH-1000XM4 headphones"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "34% below list price on a tested classic.",
    blurb: "Sony's classic flagship ANC headphones, brought back — near-flagship sound for much less.",
    alsoAt: [
      { store: "Walmart", price: 198, url: storeUrl("Walmart", "Sony WH-1000XM4 headphones") },
      { store: "Best Buy", price: 200, url: storeUrl("Best Buy", "Sony WH-1000XM4 headphones") },
    ],
  },
  {
    id: "bose-qc-gen2", title: "Bose QuietComfort Headphones (Gen 2)", store: "Amazon",
    category: "Audio", price: 199, was: 359,
    url: storeUrl("Amazon", "Bose QuietComfort Headphones Gen 2"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "45% below list price — $160 off Bose's newest over-ears.",
    blurb: "Bose's second-gen QuietComfort — better sound, lossless audio over USB-C, and a comfier fit.",
    alsoAt: [
      { store: "Best Buy", price: 199, url: storeUrl("Best Buy", "Bose QuietComfort Headphones Gen 2") },
    ],
  },
  {
    id: "jbl-tour-one-m3", title: "JBL Tour One M3 noise-cancelling headphones", store: "Amazon",
    category: "Audio", price: 150, was: 450,
    url: storeUrl("Amazon", "JBL Tour One M3 headphones"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "67% below list price — the deepest headphone cut in this sale.",
    blurb: "Flagship JBL ANC cans with a touchscreen transmitter for in-flight entertainment and 70-hour battery.",
  },
  {
    id: "nothing-ear-3a", title: "Nothing Ear 3A wireless earbuds", store: "Amazon",
    category: "Audio", price: 69, was: 99,
    url: storeUrl("Amazon", "Nothing Ear 3A earbuds"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "30% below list price.",
    blurb: "Striking transparent earbuds with strong ANC and deep EQ controls for the price.",
    alsoAt: [
      { store: "Walmart", price: 69, url: storeUrl("Walmart", "Nothing Ear 3A earbuds") },
      { store: "Best Buy", price: 69, url: storeUrl("Best Buy", "Nothing Ear 3A earbuds") },
    ],
  },
  {
    id: "soundcore-liberty-5-pro", title: "Soundcore Liberty 5 Pro earbuds", store: "Amazon",
    category: "Audio", price: 130, was: 170,
    url: storeUrl("Amazon", "Soundcore Liberty 5 Pro earbuds"), checked: CHECKED, source: SRC_VERGE,
    signal: "routine", evidence: "24% below list price — a modest cut on a strong pair.",
    blurb: "Powerful ANC, good sound, and surprisingly fabulous call quality for less than Apple charges.",
    alsoAt: [
      { store: "Walmart", price: 130, url: storeUrl("Walmart", "Soundcore Liberty 5 Pro earbuds") },
      { store: "Best Buy", price: 130, url: storeUrl("Best Buy", "Soundcore Liberty 5 Pro earbuds") },
    ],
  },
  {
    id: "beats-powerbeats-pro-2", title: "Beats Powerbeats Pro 2", store: "Amazon",
    category: "Audio", price: 180, was: 249,
    url: storeUrl("Amazon", "Beats Powerbeats Pro 2"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "28% below list price.",
    blurb: "Beats' latest sport buds — big bass, ANC, IPX4, and heart-rate monitoring for athletes.",
    alsoAt: [
      { store: "Walmart", price: 180, url: storeUrl("Walmart", "Beats Powerbeats Pro 2") },
      { store: "Best Buy", price: 180, url: storeUrl("Best Buy", "Beats Powerbeats Pro 2") },
    ],
  },
  {
    id: "pixel-buds-2a", title: "Google Pixel Buds 2a", store: "Amazon",
    category: "Audio", price: 99, was: 129,
    url: storeUrl("Amazon", "Google Pixel Buds 2a"), checked: CHECKED, source: SRC_VERGE,
    signal: "routine", evidence: "23% below list price — a modest cut on Google's budget buds.",
    blurb: "Google's budget buds with crisp sound, solid ANC, and Gemini built in.",
    alsoAt: [
      { store: "Google Store", price: 99, url: storeUrl("Google Store", "Pixel Buds 2a") },
      { store: "Best Buy", price: 99, url: storeUrl("Best Buy", "Google Pixel Buds 2a") },
    ],
  },
  {
    id: "cmf-buds-2a", title: "CMF Buds 2A", store: "Amazon",
    category: "Audio", price: 18, was: 49,
    url: storeUrl("Amazon", "CMF Buds 2A"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "63% below list price — flagship features at a budget price.",
    blurb: "12.4mm drivers, ANC, and an IP54 rating — high-end features for eighteen dollars.",
  },
  {
    id: "jbl-go-4", title: "JBL Go 4 pocket Bluetooth speaker", store: "Amazon",
    category: "Audio", price: 32, was: 50,
    url: storeUrl("Amazon", "JBL Go 4 speaker"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "36% below list price.",
    blurb: "Pocket-sized speaker with 7-hour runtime, IP67 rating, and stereo pairing.",
    alsoAt: [
      { store: "Best Buy", price: 32, url: storeUrl("Best Buy", "JBL Go 4 speaker") },
    ],
  },
  // ---- TVs ----
  {
    id: "lg-b6e-oled-55", title: "LG B6E OLED TV (55-inch)", store: "Best Buy",
    category: "TVs", price: 700, was: 1400,
    url: storeUrl("Best Buy", "LG B6E OLED TV 55 inch"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "50% below list price — half price on an OLED.",
    blurb: "Entry OLED with four HDMI 2.1 ports, 120Hz, and pixel-perfect contrast.",
    alsoAt: [
      { store: "Best Buy", price: 1000, note: "65-inch", url: storeUrl("Best Buy", "LG B6E OLED TV 65 inch") },
      { store: "Best Buy", price: 1500, note: "77-inch", url: storeUrl("Best Buy", "LG B6E OLED TV 77 inch") },
    ],
  },
  {
    id: "hisense-canvastv-55", title: "Hisense CanvasTV 55-inch 4K QLED", store: "Amazon",
    category: "TVs", price: 698, was: 1500,
    url: storeUrl("Amazon", "Hisense CanvasTV 55 inch"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "53% below list price.",
    blurb: "A 4K QLED that doubles as wall art — matte anti-glare screen, 144Hz for gaming.",
    alsoAt: [
      { store: "Best Buy", price: 700, note: "55-inch", url: storeUrl("Best Buy", "Hisense CanvasTV 55 inch") },
    ],
  },
  {
    id: "samsung-frame-50", title: "Samsung The Frame 50-inch (2025)", store: "Amazon",
    category: "TVs", price: 648, was: 900,
    url: storeUrl("Amazon", "Samsung The Frame 50 inch 2025"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "28% below list price.",
    blurb: "Last year's Frame — art on a matte screen when off, QLED smarts when on.",
    alsoAt: [
      { store: "Best Buy", price: 700, note: "55-inch", url: storeUrl("Best Buy", "Samsung The Frame 55 inch") },
    ],
  },
  {
    id: "roku-pro-oled-55", title: "Roku Pro Series 4K OLED TV (55-inch)", store: "Amazon",
    category: "TVs", price: 700, was: 1000,
    url: storeUrl("Amazon", "Roku Pro Series OLED TV 55 inch"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "30% below list price.",
    blurb: "One of the cheapest feature-packed 4K OLEDs for movies and games.",
    alsoAt: [
      { store: "Amazon", price: 800, note: "65-inch", url: storeUrl("Amazon", "Roku Pro Series OLED TV 65 inch") },
    ],
  },
  {
    id: "hisense-h5r1-65", title: "Hisense H5R1 65-inch 4K Roku TV", store: "Walmart",
    category: "TVs", price: 228, was: 398,
    url: storeUrl("Walmart", "Hisense H5R1 65 inch 4K Roku TV"), checked: CHECKED, source: SRC_BENZINGA,
    signal: "strong", evidence: "43% below list price — a 65-inch 4K TV for $228.",
    blurb: "A big-screen 4K Roku TV for the price of a small one.",
  },
  // ---- Computers ----
  {
    id: "macbook-air-m5", title: "Apple MacBook Air 13 (M5, 512GB)", store: "Amazon",
    category: "Computers", price: 999, was: 1299,
    url: storeUrl("Amazon", "MacBook Air 13 M5 512GB"), checked: CHECKED, source: SRC_VERGE,
    signal: "routine", evidence: "23% below list price — back to its pre-hike level, which is the deal here.",
    blurb: "Apple's latest Air with the M5 chip and 512GB — back to its pre-price-hike level.",
    alsoAt: [
      { store: "Best Buy", price: 999, note: "512GB", url: storeUrl("Best Buy", "MacBook Air 13 M5 512GB") },
    ],
  },
  {
    id: "macbook-neo", title: "Apple MacBook Neo (256GB)", store: "Amazon",
    category: "Computers", price: 599, was: 699,
    url: storeUrl("Amazon", "MacBook Neo 256GB"), checked: CHECKED, source: SRC_VERGE,
    signal: "routine", evidence: "14% below list price — a small cut on Apple's cheapest laptop.",
    blurb: "Apple's most affordable laptop — same A18 Pro chip as the iPhone 16 Pro.",
    alsoAt: [
      { store: "Best Buy", price: 649, note: "256GB", url: storeUrl("Best Buy", "MacBook Neo 256GB") },
    ],
  },
  {
    id: "acer-swift-air-14", title: "Acer Swift Air 14 laptop", store: "Best Buy",
    category: "Computers", price: 420, was: 700,
    url: storeUrl("Best Buy", "Acer Swift Air 14"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "40% below list price.",
    blurb: "A MacBook Neo rival: Core 5, 8GB RAM, 120Hz display, Thunderbolt 4.",
  },
  {
    id: "hp-omnibook-5", title: "HP OmniBook 5 14-inch OLED touchscreen laptop", store: "Best Buy",
    category: "Computers", price: 450, was: 800,
    url: storeUrl("Best Buy", "HP OmniBook 5 14 inch OLED"), checked: CHECKED, source: SRC_BENZINGA,
    signal: "strong", evidence: "44% below list price — $350 off an OLED laptop.",
    blurb: "OLED touchscreen laptop, $350 off — the cheapest way to a great OLED screen.",
  },
  {
    id: "dell-xps-13", title: "Dell XPS 13 (2026, 8GB / 256GB)", store: "Dell",
    category: "Computers", price: 550, was: 750,
    url: storeUrl("Dell", "XPS 13"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "27% below list price.",
    blurb: "The best XPS 13 in years — thin, light, great screen, fast storage.",
    alsoAt: [
      { store: "Best Buy", price: 749, note: "8GB / 512GB", url: storeUrl("Best Buy", "Dell XPS 13 512GB") },
    ],
  },
  {
    id: "alienware-32-oled", title: "Alienware 32-inch 4K OLED gaming monitor (AW3226Q)", store: "Dell",
    category: "Computers", price: 550, was: 700,
    url: storeUrl("Dell", "Alienware AW3226Q"), checked: CHECKED, source: SRC_VERGE,
    signal: "routine", evidence: "21% below list price — a modest cut on a premium OLED monitor.",
    blurb: "Tandem RGB Stripe OLED, 165Hz, G-Sync — one of the cheapest 4K OLED monitors.",
  },
  {
    id: "alienware-27-oled", title: "Alienware 27-inch QD-OLED monitor (AW2726DM)", store: "Dell",
    category: "Computers", price: 280, was: 350,
    url: storeUrl("Dell", "Alienware AW2726DM"), checked: CHECKED, source: SRC_VERGE,
    signal: "new-low", evidence: "The Verge: selling at its lowest price yet.",
    blurb: "1440p QD-OLED at 240Hz — spectacular contrast on a tight budget.",
    alsoAt: [
      { store: "Best Buy", price: 280, url: storeUrl("Best Buy", "Alienware AW2726DM") },
    ],
  },
];

deals.push(
  // ---- Phones ----
  {
    id: "pixel-11-pro", title: "Google Pixel 11 Pro (256GB)", store: "Amazon",
    category: "Phones", price: 749, was: 1099,
    url: storeUrl("Amazon", "Google Pixel 11 Pro 256GB"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "32% below list price.",
    blurb: "Google's Pro phone — superb build, bigger telephoto, faster wired and Qi2.2 charging.",
    alsoAt: [
      { store: "Google Store", price: 749, note: "256GB", url: storeUrl("Google Store", "Pixel 11 Pro") },
      { store: "Best Buy", price: 749, note: "256GB", url: storeUrl("Best Buy", "Google Pixel 11 Pro") },
    ],
  },
  // ---- Gaming ----
  {
    id: "switch-2-bundle", title: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon",
    category: "Gaming", price: 499, was: 550,
    url: storeUrl("Amazon", "Nintendo Switch 2 Mario Kart World bundle"), checked: CHECKED, source: SRC_VERGE,
    signal: "routine", evidence: "9% below list price — a small cut, but the bundle itself is the deal.",
    blurb: "Switch 2 with Mario Kart World — 7.9-inch screen, magnetic Joy-Con 2, backwards compatible.",
    alsoAt: [
      { store: "Walmart", price: 499, url: storeUrl("Walmart", "Nintendo Switch 2 Mario Kart World bundle") },
      { store: "Best Buy", price: 500, url: storeUrl("Best Buy", "Nintendo Switch 2 Mario Kart World bundle") },
    ],
  },
  {
    id: "dualsense", title: "Sony DualSense wireless controller (PS5)", store: "Amazon",
    category: "Gaming", price: 54, was: 75,
    url: storeUrl("Amazon", "Sony DualSense wireless controller"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "28% below list price.",
    blurb: "Haptic feedback and adaptive triggers — also works with PC and mobile.",
    alsoAt: [
      { store: "Best Buy", price: 55, url: storeUrl("Best Buy", "Sony DualSense controller") },
      { store: "Target", price: 55, url: storeUrl("Target", "Sony DualSense controller") },
    ],
  },
  {
    id: "ghost-of-yotei", title: "Ghost of Yōtei (PS5)", store: "GameStop",
    category: "Gaming", price: 35, was: 70,
    url: storeUrl("GameStop", "Ghost of Yotei PS5"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "50% below list price.",
    blurb: "Sucker Punch's samurai epic — open-world revenge in Edo-period Japan.",
    alsoAt: [
      { store: "Best Buy", price: 35, url: storeUrl("Best Buy", "Ghost of Yotei PS5") },
      { store: "PlayStation Store", price: 35, url: storeUrl("PlayStation Store", "Ghost of Yotei") },
    ],
  },
  {
    id: "donkey-kong-bananza", title: "Donkey Kong Bananza (Switch 2)", store: "Amazon",
    category: "Gaming", price: 50, was: 70,
    url: storeUrl("Amazon", "Donkey Kong Bananza Switch 2"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "29% below list price.",
    blurb: "Smash through 17 destructible levels with Pauline — a Switch 2 must-have.",
    alsoAt: [
      { store: "Best Buy", price: 50, url: storeUrl("Best Buy", "Donkey Kong Bananza") },
      { store: "Target", price: 50, url: storeUrl("Target", "Donkey Kong Bananza") },
    ],
  },
  {
    id: "007-first-light", title: "007 First Light (PS5)", store: "PlayStation Store",
    category: "Gaming", price: 35, was: 70,
    url: storeUrl("PlayStation Store", "007 First Light"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "50% below list price.",
    blurb: "A third-person Bond stealth-action game from the studio behind Hitman.",
  },
  // ---- Smart Home ----
  {
    id: "eufy-omni-c28", title: "Eufy Omni C28 robot vacuum & mop", store: "Amazon",
    category: "Smart Home", price: 380, was: 800,
    url: storeUrl("Amazon", "Eufy Omni C28 robot vacuum"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "53% below list price — $420 off.",
    blurb: "Excellent mopping, self-cleaning dock, roller mop — built for apartments and small spaces.",
    alsoAt: [
      { store: "Eufy", price: 380, note: "with code WS24C28200NEW1", url: null },
    ],
  },
  {
    id: "dreame-x60", title: "Dreame X60 Ultra robot vacuum & mop", store: "Amazon",
    category: "Smart Home", price: 1000, was: 1500,
    url: storeUrl("Amazon", "Dreame X60 Ultra robot vacuum"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "33% below list price.",
    blurb: "35,000Pa suction, dual rollers, climbs thresholds, detaches mop pads on carpet.",
    alsoAt: [
      { store: "Best Buy", price: 1000, url: storeUrl("Best Buy", "Dreame X60 Ultra") },
    ],
  },
  {
    id: "roborock-curv-2", title: "Roborock Qrevo Curv 2 Flow robot vacuum", store: "Amazon",
    category: "Smart Home", price: 550, was: 1000,
    url: storeUrl("Amazon", "Roborock Qrevo Curv 2 Flow"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "45% below list price — flagship specs at a midrange price.",
    blurb: "Roborock's first roller-mop bot — 20,000Pa suction, AI obstacle avoidance, compact design.",
    alsoAt: [
      { store: "Best Buy", price: 600, url: storeUrl("Best Buy", "Roborock Qrevo Curv 2 Flow") },
    ],
  },
  {
    id: "airtag-2", title: "Apple AirTag (2nd generation)", store: "Amazon",
    category: "Smart Home", price: 18, was: 29,
    url: storeUrl("Amazon", "Apple AirTag 2nd generation"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "38% below list price.",
    blurb: "Upgraded ultra-wideband chip, louder speaker, longer Bluetooth range.",
    alsoAt: [
      { store: "Walmart", price: 18, url: storeUrl("Walmart", "Apple AirTag 2nd generation") },
      { store: "Best Buy", price: 18, url: storeUrl("Best Buy", "Apple AirTag 2nd generation") },
    ],
  },
  {
    id: "tapo-plug", title: "TP-Link Tapo Matter smart plug mini", store: "Amazon",
    category: "Smart Home", price: 8, was: 20,
    url: storeUrl("Amazon", "TP-Link Tapo Matter smart plug mini"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "60% below list price — the cheapest smart-home upgrade here.",
    blurb: "Matter-certified Wi-Fi plug — control lamps and appliances from your phone.",
    alsoAt: [
      { store: "Amazon", price: 15, note: "two-pack", url: storeUrl("Amazon", "TP-Link Tapo smart plug 2 pack") },
    ],
  },
  {
    id: "echo-dot-max", title: "Amazon Echo Dot Max", store: "Amazon",
    category: "Smart Home", price: 50, was: 100,
    url: storeUrl("Amazon", "Echo Dot Max"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "50% below list price.",
    blurb: "Flat smart speaker with nearly triple the bass and better conversation detection.",
    alsoAt: [
      { store: "Best Buy", price: 50, url: storeUrl("Best Buy", "Echo Dot Max") },
      { store: "Target", price: 50, url: storeUrl("Target", "Echo Dot Max") },
    ],
  },
  // ---- Wearables ----
  {
    id: "watch-series-12", title: "Apple Watch Series 12 (GPS, 42mm)", store: "Amazon",
    category: "Wearables", price: 299, was: 399,
    url: storeUrl("Amazon", "Apple Watch Series 12 GPS 42mm"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "25% below list price.",
    blurb: "AI-powered Audio Intelligence, heart-rate tracking every 5 seconds, faster charging.",
    alsoAt: [
      { store: "Walmart", price: 299, url: storeUrl("Walmart", "Apple Watch Series 12") },
      { store: "Best Buy", price: 329, note: "GPS, 42mm", url: storeUrl("Best Buy", "Apple Watch Series 12") },
    ],
  },
  {
    id: "watch-se-3", title: "Apple Watch SE 3", store: "Amazon",
    category: "Wearables", price: 179, was: 249,
    url: storeUrl("Amazon", "Apple Watch SE 3"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "28% below list price.",
    blurb: "Always-on display, wrist-temperature sensor, faster chip — the SE grows up.",
    alsoAt: [
      { store: "Walmart", price: 179, url: storeUrl("Walmart", "Apple Watch SE 3") },
      { store: "Best Buy", price: 199, url: storeUrl("Best Buy", "Apple Watch SE 3") },
    ],
  },
  {
    id: "garmin-265s", title: "Garmin Forerunner 265S", store: "Amazon",
    category: "Wearables", price: 300, was: 450,
    url: storeUrl("Amazon", "Garmin Forerunner 265S"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "33% below list price.",
    blurb: "OLED display, a week of battery, dual-frequency GPS — Garmin's midrange runner.",
  },
  {
    id: "oura-ring-5", title: "Oura Ring 5", store: "Walmart",
    category: "Wearables", price: 299, was: 399,
    url: storeUrl("Walmart", "Oura Ring 5"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "25% below list price.",
    blurb: "Thinner health ring with the same battery life — an easy entry to sleep tracking.",
  },
  // ---- Home & Toys ----
  {
    id: "ember-mug-3", title: "Ember Mug 3 (14 oz)", store: "Amazon",
    category: "Home & Toys", price: 95, was: 150,
    url: storeUrl("Amazon", "Ember Mug 3 14 oz"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "37% below list price.",
    blurb: "Keeps coffee at your exact temperature for up to 3 hours — now dishwasher safe.",
  },
  {
    id: "lego-hail-mary", title: "Lego Project Hail Mary set", store: "Amazon",
    category: "Home & Toys", price: 70, was: 100,
    url: storeUrl("Amazon", "Lego Project Hail Mary set"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "30% below list price.",
    blurb: "Build the Hail Mary spacecraft in microscale, with a miniature Rocky figure.",
  },
  {
    id: "catan", title: "Catan (6th Edition) board game", store: "Amazon",
    category: "Home & Toys", price: 25, was: 55,
    url: storeUrl("Amazon", "Catan board game 6th edition"), checked: CHECKED, source: SRC_VERGE,
    signal: "strong", evidence: "55% below list price.",
    blurb: "The classic trading and building board game — up to four players, endless replay.",
  },
  {
    id: "nex-playground", title: "Nex Playground", store: "Amazon",
    category: "Home & Toys", price: 209, was: 299,
    url: storeUrl("Amazon", "Nex Playground"), checked: CHECKED, source: SRC_VERGE,
    signal: "new-low", evidence: "The Verge lists this as the lowest price seen so far in 2026.",
    blurb: "Motion-controlled family games — Fruit Ninja, Whack-a-Mole and more, for ages 5+.",
    alsoAt: [
      { store: "Walmart", price: 209, url: storeUrl("Walmart", "Nex Playground") },
      { store: "Best Buy", price: 209, url: storeUrl("Best Buy", "Nex Playground") },
    ],
  },
  // ---- Tablets ----
  {
    id: "ipad-11", title: "Apple iPad 11th generation (128GB, Wi-Fi)", store: "Amazon",
    category: "Tablets", price: 379, was: 449,
    url: storeUrl("Amazon", "Apple iPad 11th generation 128GB"), checked: CHECKED, source: SRC_VERGE,
    signal: "routine", evidence: "16% below list price — a small cut on the base iPad.",
    blurb: "A16 chip, the only Apple tablet without Apple Intelligence — a straightforward iPad.",
    alsoAt: [
      { store: "Walmart", price: 379, note: "128GB, Wi-Fi", url: storeUrl("Walmart", "Apple iPad 11th generation") },
      { store: "Best Buy", price: 399, note: "128GB, Wi-Fi", url: storeUrl("Best Buy", "Apple iPad 11th generation") },
    ],
  },
  {
    id: "kindle-paperwhite", title: "Amazon Kindle Paperwhite (2024)", store: "Amazon",
    category: "Tablets", price: 130, was: 200,
    url: storeUrl("Amazon", "Kindle Paperwhite 2024"), checked: CHECKED, source: SRC_VERGE,
    signal: "good", evidence: "35% below list price.",
    blurb: "Waterproof, faster page turns, sharper 7-inch screen — the better Kindle value.",
    alsoAt: [
      { store: "Best Buy", price: 130, note: "with ads", url: storeUrl("Best Buy", "Kindle Paperwhite 2024") },
    ],
  },
);

export const CATEGORIES = [...new Set(deals.map((d) => d.category))];
export const STORES = [...new Set(deals.map((d) => d.store))];
export const CHECKED_AT = CHECKED;
