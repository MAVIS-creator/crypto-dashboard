// Day 3: live prices from CoinGecko
const rows = document.querySelector("#rows");
const cards = document.querySelector("#cards");

// Creates an element with classes and text
function make(tag, classes, text = "") {
  const element = document.createElement(tag);
  element.className = classes;
  element.textContent = text;
  return element;
}

function render(coins, currency) {
  rows.replaceChildren();
  cards.replaceChildren();

  const money = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: currency.toUpperCase(),
    currencyDisplay: "narrowSymbol",
    maximumSignificantDigits: 8,
  });

  for (const coin of coins) {
    const name = `${coin.name} (${coin.symbol.toUpperCase()})`;
    const price = money.format(coin.current_price ?? 0);
    const percent = coin.price_change_percentage_24h ?? 0;
    const up = percent >= 0;
    const change = `${up ? "▲" : "▼"} ${Math.abs(percent).toFixed(1)}%`;
    const colour = up ? "text-emerald-400" : "text-red-400";

    const row = make("tr", "border-t border-slate-800");
    row.append(
      make("td", "py-3", name),
      make("td", "text-right", price),
      make("td", `text-right ${colour}`, change)
    );
    rows.append(row);

    const card = make("div", "rounded-lg bg-slate-900 p-4");
    card.append(
      make("p", "font-semibold", name),
      make("p", "text-2xl", price),
      make("p", colour, change)
    );
    cards.append(card);
  }
}

const currencySelect = document.querySelector("#currency");
const statusText = document.querySelector("#status");

async function loadCoins() {
  const currency = currencySelect.value;
  const params = new URLSearchParams({ vs_currency: currency, per_page: 20 });
  // config.js holds your key. Without it, we use keyless access.
  if (typeof API_KEY !== "undefined") params.set("x_cg_demo_api_key", API_KEY);

  try {
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?${params}`);
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    const coins = await response.json();
    if (currency !== currencySelect.value) return; // user switched meanwhile
    render(coins, currency);
    statusText.textContent = `Updated ${new Date().toLocaleTimeString()}`;
  } catch (error) {
    statusText.textContent = `Could not update prices: ${error.message}`;
  }
}

currencySelect.addEventListener("change", () => {
  rows.replaceChildren();
  cards.replaceChildren();
  statusText.textContent = "Loading prices...";
  loadCoins();
});

// Refresh every 60 seconds, but not while the tab is hidden
setInterval(() => {
  if (!document.hidden) loadCoins();
}, 60000);

loadCoins();