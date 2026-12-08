// Free API for random quotes. Example response: { id: 24, quote: "...", author: "..." }
const API_URL = "https://dummyjson.com/quotes/random";

const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const button = document.getElementById("btn");
const errorEl = document.getElementById("error");
const favBtn = document.getElementById("fav-btn");
const copyBtn = document.getElementById("copy-btn");
const favList = document.getElementById("fav-list");
const favEmpty = document.getElementById("fav-empty");
const favCount = document.getElementById("fav-count");

let current = null;          // current quote: { id, quote, author }
let favorites = loadFavorites();

// ---------- API ----------
async function loadQuote() {
  errorEl.textContent = "";
  quoteTextEl.textContent = "Loading...";
  quoteAuthorEl.textContent = "—";
  setBusy(true);

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Network error: " + res.status);

    const data = await res.json();
    current = { id: data.id, quote: data.quote, author: data.author };

    quoteTextEl.textContent = current.quote;
    quoteAuthorEl.textContent = "— " + current.author;
  } catch (err) {
    current = null;
    errorEl.textContent = "Failed to load the quote.";
    quoteTextEl.textContent = "Error.";
    quoteAuthorEl.textContent = "—";
    console.error(err);
  } finally {
    setBusy(false);
  }
}

function setBusy(busy) {
  button.disabled = busy;
  favBtn.disabled = busy || !current;
  copyBtn.disabled = busy || !current;
  updateFavButton();
}

// ---------- Favorites (localStorage) ----------
function loadFavorites() {
  try { return JSON.parse(localStorage.getItem("favoriteQuotes")) || []; } catch { return []; }
}
function saveFavorites() {
  try { localStorage.setItem("favoriteQuotes", JSON.stringify(favorites)); } catch {}
}
const isFavorite = (q) => q && favorites.some((f) => f.id === q.id);

function toggleFavorite() {
  if (!current) return;
  if (isFavorite(current)) favorites = favorites.filter((f) => f.id !== current.id);
  else favorites.unshift(current);
  saveFavorites();
  renderFavorites();
}

function updateFavButton() {
  const saved = isFavorite(current);
  favBtn.textContent = saved ? "♥ Saved" : "♡ Save";
  favBtn.classList.toggle("saved", saved);
  favBtn.setAttribute("aria-pressed", String(saved));
}

function renderFavorites() {
  favList.innerHTML = "";
  favorites.forEach((f) => {
    const li = document.createElement("li");
    li.className = "fav-item";

    const body = document.createElement("div");
    body.className = "body";
    const q = document.createElement("p");
    q.className = "q";
    q.textContent = "“" + f.quote + "”";
    const a = document.createElement("p");
    a.className = "a";
    a.textContent = "— " + f.author;
    body.append(q, a);

    const rm = document.createElement("button");
    rm.className = "rm";
    rm.type = "button";
    rm.textContent = "×";
    rm.setAttribute("aria-label", "Remove from favorites");
    rm.addEventListener("click", () => {
      favorites = favorites.filter((x) => x.id !== f.id);
      saveFavorites();
      renderFavorites();
    });

    li.append(body, rm);
    favList.appendChild(li);
  });

  favCount.textContent = favorites.length;
  favEmpty.classList.toggle("hidden", favorites.length > 0);
  updateFavButton();
}

// ---------- Copy to clipboard ----------
async function copyQuote() {
  if (!current) return;
  const text = `“${current.quote}” — ${current.author}`;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied ✓";
  } catch {
    copyBtn.textContent = "Can't copy";
  }
  setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
}

// ---------- Events ----------
button.addEventListener("click", loadQuote);
favBtn.addEventListener("click", toggleFavorite);
copyBtn.addEventListener("click", copyQuote);

// Start
renderFavorites();
loadQuote();
