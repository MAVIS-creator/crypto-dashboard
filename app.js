// Day 2: show sample coins. Live data comes on Day 3.
const coins = [
  { name: "Bitcoin", symbol: "btc", current_price: 50000, price_change_percentage_24h: 2.5 },
  { name: "Ethereum", symbol: "eth", current_price: 2500, price_change_percentage_24h: -1.2 },
  { name: "Solana", symbol: "sol", current_price: 100, price_change_percentage_24h: 4.1 },
];

const rows = document.querySelector("#rows");
const cards = document.querySelector("#cards");

// Creates an element with classes and text
function make(tag, classes, text = "") {
  const element = document.createElement(tag);
  element.className = classes;
  element.textContent = text;
  return element;
}

for (const coin of coins) {
  const name = `${coin.name} (${coin.symbol.toUpperCase()})`;
  const price = `$${coin.current_price.toLocaleString("en-US")}`;
  const up = coin.price_change_percentage_24h >= 0;
  const change = `${up ? "▲" : "▼"} ${Math.abs(coin.price_change_percentage_24h).toFixed(1)}%`;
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