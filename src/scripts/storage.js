const STORAGE_KEY = 'geminiApiKey';

export function getStoredApiKey() {
  return localStorage.getItem(STORAGE_KEY);
}

export function saveApiKey(value) {
  localStorage.setItem(STORAGE_KEY, value);
}

export function clearApiKey() {
  localStorage.removeItem(STORAGE_KEY);
}

export function maskKey(value) {
  if (!value) return '';
  if (value.length <= 6) return '*'.repeat(value.length);
  return `${value.slice(0, 4)}…${value.slice(-2)}`;
}
