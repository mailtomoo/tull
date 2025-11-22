import { initApiKeyCard } from './scripts/apiKeyCard.js';
import { initBoard } from './scripts/board.js';

document.addEventListener('DOMContentLoaded', () => {
  const boardElement = document.getElementById('board');
  const chatlogEl = document.getElementById('chatlog');
  const movesListEl = document.getElementById('movesList');

  initBoard({ boardElement, chatlogEl, movesListEl });

  initApiKeyCard({
    form: document.getElementById('apiKeyForm'),
    input: document.getElementById('apiKeyInput'),
    clearButton: document.getElementById('clearKey'),
    statusEl: document.getElementById('apiKeyStatus'),
  });
});
