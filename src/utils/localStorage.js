/**
 * Thin, safe wrapper around window.localStorage.
 * Centralizing this means every read/write is JSON-safe and
 * won't throw if storage is unavailable (private browsing, etc).
 */

export function getItem(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`[localStorage] Failed to read key "${key}"`, error);
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[localStorage] Failed to write key "${key}"`, error);
    return false;
  }
}

export function removeItem(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.warn(`[localStorage] Failed to remove key "${key}"`, error);
  }
}
