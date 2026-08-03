// Petite couche d'abstraction autour de localStorage.
// Sert de "base de données" simulée pour toute l'application (aucun backend).

const PREFIX = 'labsam:';

export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`[storage] Lecture impossible pour "${key}"`, err);
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`[storage] Écriture impossible pour "${key}"`, err);
    return false;
  }
}

export function removeKey(key) {
  window.localStorage.removeItem(PREFIX + key);
}

export function exportAll() {
  const data = {};
  for (let i = 0; i < window.localStorage.length; i++) {
    const fullKey = window.localStorage.key(i);
    if (fullKey && fullKey.startsWith(PREFIX)) {
      const shortKey = fullKey.slice(PREFIX.length);
      try {
        data[shortKey] = JSON.parse(window.localStorage.getItem(fullKey));
      } catch {
        data[shortKey] = window.localStorage.getItem(fullKey);
      }
    }
  }
  return data;
}

export function importAll(data) {
  if (!data || typeof data !== 'object') throw new Error('Fichier de sauvegarde invalide.');
  Object.entries(data).forEach(([key, value]) => {
    writeJSON(key, value);
  });
}

export function ensureSeeded(key, seedFactory) {
  const existing = window.localStorage.getItem(PREFIX + key);
  if (existing === null) {
    writeJSON(key, seedFactory());
    return seedFactory();
  }
  try {
    return JSON.parse(existing);
  } catch {
    const seeded = seedFactory();
    writeJSON(key, seeded);
    return seeded;
  }
}
