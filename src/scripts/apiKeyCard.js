import { clearApiKey, getStoredApiKey, maskKey, saveApiKey } from './storage.js';

function statusMessage(key) {
  if (!key) {
    return 'Key not saved yet. Paste your Gemini API key to enable moves.';
  }
  return `Key saved • ${maskKey(key)} (stored locally)`;
}

export function initApiKeyCard({ form, input, clearButton, statusEl }) {
  if (!form || !input || !clearButton || !statusEl) return;

  const syncStatus = () => {
    const current = getStoredApiKey();
    statusEl.textContent = statusMessage(current);
    if (current) {
      input.value = '';
      input.placeholder = 'Key stored locally';
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      statusEl.textContent = 'Please enter a valid key before saving.';
      return;
    }
    saveApiKey(value);
    syncStatus();
  });

  clearButton.addEventListener('click', () => {
    clearApiKey();
    syncStatus();
  });

  syncStatus();
}
