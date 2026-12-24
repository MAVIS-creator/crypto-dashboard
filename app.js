// Day 1: check that we can reach CoinGecko
const URL_COINS = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=5";
const box = document.querySelector("#coins");

async function loadCoins() {
  try {
    const response = await fetch(URL_COINS);
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    const coins = await response.json();
    console.table(coins, ["name", "symbol", "current_price", "price_change_percentage_24h"]);
    box.textContent = `Connected. Loaded ${coins.length} coins.`;
  } catch (error) {
    box.textContent = `Could not load prices: ${error.message}`;
  }
}

loadCoins();
