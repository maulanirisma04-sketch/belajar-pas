// Helper localStorage dengan penanganan error (mode privat / kuota penuh).
const KEYS = {
  identity: 'belajarpas:identity',
  answers: 'belajarpas:answers',
  current: 'belajarpas:currentResult',
  history: 'belajarpas:history',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function remove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* abaikan */
  }
}

export const getIdentity = () => read(KEYS.identity, null);
export const saveIdentity = (identity) => write(KEYS.identity, identity);

export const getAnswers = () => read(KEYS.answers, {});
export const saveAnswers = (answers) => write(KEYS.answers, answers);
export const clearAnswers = () => remove(KEYS.answers);

export const getCurrentResult = () => read(KEYS.current, null);
export const saveCurrentResult = (result) => write(KEYS.current, result);

export const getHistory = () => read(KEYS.history, []);

export function addHistory(entry) {
  const list = getHistory();
  list.unshift(entry);
  write(KEYS.history, list);
  return list;
}

export function removeHistory(id) {
  const list = getHistory().filter((h) => h.id !== id);
  write(KEYS.history, list);
  return list;
}

export function clearHistory() {
  remove(KEYS.history);
}

export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
