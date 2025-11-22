# Gemini Chess UI (static prototype)

A lightweight, modularized chess UI prepared for connecting to Gemini via API. The layout keeps the existing aesthetic while splitting HTML, CSS, and JavaScript into focused files.

## Structure
- `index.html` – markup for the board, chat, and API key banner.
- `src/styles/main.css` – theme, layout, and component styles.
- `src/main.js` – application entry point wiring components together.
- `src/scripts/board.js` – board creation and drag/tap move handling with logging hooks.
- `src/scripts/logging.js` – chat + move history render helpers.
- `src/scripts/apiKeyCard.js` & `src/scripts/storage.js` – local-storage backed API key capture.

Open `index.html` directly in a browser; everything runs client-side.

Direct link for this repo: `file:///workspace/tull/index.html` (copy/paste into your browser's address bar). On another machine, replace the path with your local checkout location.

## How to extend toward Gemini play
- **API key handshake**: the banner already saves the key to `localStorage`. Read it via `getStoredApiKey()` when you instantiate the Gemini client.
- **Difficulty slider**: add a range input (1–10) in the API card to influence your pre-prompt for model strength.
- **Rate limiting + confirmations**: funnel outbound prompts through a queue that tracks token usage/time, and surface a confirmation dialog when approaching the limit.
- **AI chat tone**: include a persona prompt that occasionally sends small-talk/taunt messages (and wire it into `createChatLogger` to display replies).
- **Game logic**: replace the free-form drag-and-drop with a chess engine/FEN validator, and emit SAN/PGN from validated moves so the AI receives legal positions only.

These steps keep the UI intact while preparing a controlled, token-aware Gemini chess opponent.
