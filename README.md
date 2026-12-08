# Random Quote Generator with API

A simple page that shows a random quote and its author. Click **New Quote** to get another one.
Final project (API topic) — **Adylov Nurislam, group SCA25A**.

## Features
- Random quote loaded from the API on page load and on every button click
- **Favorites:** save a quote with ♡ Save, see all saved quotes in a list, remove them with × (stored in localStorage, kept after page reload)
- **Copy:** copy the quote and its author to the clipboard with one click
- Loading state and disabled button while the request is running
- Error message if the request fails
- Responsive design (desktop and mobile)

## API
[DummyJSON Quotes](https://dummyjson.com/docs/quotes) — free, no API key.
`GET https://dummyjson.com/quotes/random` → `{ "id": 24, "quote": "...", "author": "..." }`

## Technologies
HTML5, CSS3 (Flexbox, gradients), JavaScript (fetch, async/await, try/catch/finally, localStorage, Clipboard API).

## Structure
```
index.html   markup
style.css    design (colors: #12263F, #1D3A5F, #F4A62A, #EAF1F8; font: Manrope)
script.js    API request and logic
README.md    documentation
```

## Installation and launch
1. Download or clone the repository.
2. Open `index.html` in a browser (or use Live Server in VS Code).
3. Click **New Quote**. An internet connection is required.

## Deployment (GitHub Pages)
Settings → Pages → Branch: main / root → Save.
