/* services/storage —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const STORAGE_VERSION = 1;
const STORAGE_PREFIX = "faszhi:v1:";
const KEYS = {
  reminder: `${STORAGE_PREFIX}reminder`,
  bookmarks: `${STORAGE_PREFIX}bookmarks`,
  plan: `${STORAGE_PREFIX}plan`,
  records: `${STORAGE_PREFIX}records`,
  preferences: `${STORAGE_PREFIX}preferences`,
  pendingExercise: `${STORAGE_PREFIX}pending-exercise`,
  viewedPostures: `${STORAGE_PREFIX}viewed-postures`
};
const memory = /* @__PURE__ */ new Map();
const memoryStorage = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, value) => void memory.set(key, value),
  removeItem: (key) => void memory.delete(key)
};
const getStorage = () => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const probe = `${STORAGE_PREFIX}probe`;
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      return window.localStorage;
    }
  } catch {
    return memoryStorage;
  }
  return memoryStorage;
};
const listeners = /* @__PURE__ */ new Set();
let snapshotCache = {};
const emit = () => {
  snapshotCache = {};
  listeners.forEach((listener) => listener());
};
const subscribeStorage = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
function readEnvelope(key, fallback, validate) {
  const storage = getStorage();
  let raw = null;
  try {
    raw = storage.getItem(key);
  } catch {
    return fallback;
  }
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || parsed.version !== STORAGE_VERSION) {
      return fallback;
    }
    if (!validate(parsed.data)) {
      return fallback;
    }
    return parsed.data;
  } catch {
    return fallback;
  }
}
function writeEnvelope(key, data) {
  try {
    getStorage().setItem(key, JSON.stringify({ version: STORAGE_VERSION, data }));
  } catch {
  }
  emit();
}
function clearKey(key) {
  try {
    getStorage().removeItem(key);
  } catch {
  }
  emit();
}
const isStringArray = (value) => Array.isArray(value) && value.every((item) => typeof item === "string");
const isBookmarkState = (value) => {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return isStringArray(v.articleIds) && isStringArray(v.exerciseIds);
};
const isPlanState = (value) => {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return typeof v.programId === "string" && (v.source === "onboarding" || v.source === "manual") && typeof v.createdAt === "string";
};
const isPreferences = (value) => {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return isStringArray(v.regionIds) && isStringArray(v.goals) && typeof v.minutes === "number" && typeof v.programId === "string";
};
const isFeeling = (value) => value === "better" || value === "same" || value === "worse" || value === "unsure";
const isStatus = (value) => value === "completed" || value === "ended_early" || value === "skipped";
const isRetest = (value) => {
  if (value == null) return true;
  if (!value || typeof value !== "object") return false;
  return typeof value.metricId === "string" && typeof value.metricLabel === "string" && typeof value.before === "string" && typeof value.after === "string" && typeof value.beforeLabel === "string" && typeof value.afterLabel === "string";
};
const isRecord = (value) => {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return typeof v.id === "string" && typeof v.sessionId === "string" && typeof v.programId === "string" && typeof v.startedAt === "string" && typeof v.endedAt === "string" && isStatus(v.status) && isFeeling(v.feeling) && typeof v.activeSeconds === "number" && isRetest(v.retest);
};
const isRecordList = (value) => Array.isArray(value) && value.every(isRecord);
const reminderSettings = {
  get() { return readEnvelope(KEYS.reminder, { enabled: false, interval: 45, nextAt: null }, v =>
    v && typeof v.enabled === "boolean" && [30,45,60].includes(v.interval) &&
    (v.enabled ? Number.isFinite(v.nextAt) && v.nextAt > 0 : v.nextAt === null)); },
  save(value) { writeEnvelope(KEYS.reminder, { enabled: value.enabled, interval: value.interval, nextAt: value.enabled ? value.nextAt : null }); }
};
const EMPTY_BOOKMARKS = { articleIds: [], exerciseIds: [] };
const bookmarkService = {
  get() {
    if ("bookmarks" in snapshotCache) return snapshotCache.bookmarks;
    const value = readEnvelope(KEYS.bookmarks, EMPTY_BOOKMARKS, isBookmarkState);
    snapshotCache.bookmarks = value;
    return value;
  },
  hasArticle(id) {
    return this.get().articleIds.includes(id);
  },
  hasExercise(id) {
    return this.get().exerciseIds.includes(id);
  },
  toggleArticle(id) {
    const current = this.get();
    const articleIds = current.articleIds.includes(id) ? current.articleIds.filter((item) => item !== id) : [...current.articleIds, id];
    writeEnvelope(KEYS.bookmarks, { ...current, articleIds });
    return articleIds.includes(id);
  },
  toggleExercise(id) {
    const current = this.get();
    const exerciseIds = current.exerciseIds.includes(id) ? current.exerciseIds.filter((item) => item !== id) : [...current.exerciseIds, id];
    writeEnvelope(KEYS.bookmarks, { ...current, exerciseIds });
    return exerciseIds.includes(id);
  }
};
const planService = {
  get() {
    if ("plan" in snapshotCache) return snapshotCache.plan;
    const value = readEnvelope(KEYS.plan, null, (v) => v === null || isPlanState(v));
    snapshotCache.plan = value;
    return value;
  },
  save(programId, source, preferences) {
    const plan = {
      programId,
      source,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      preferences
    };
    writeEnvelope(KEYS.plan, plan);
    if (preferences) writeEnvelope(KEYS.preferences, preferences);
    return plan;
  },
  updateProgram(programId) {
    const current = this.get();
    if (!current) return;
    writeEnvelope(KEYS.plan, { ...current, programId, source: "manual" });
  },
  remove() {
    clearKey(KEYS.plan);
  }
};
const preferencesService = {
  get() {
    if ("preferences" in snapshotCache) return snapshotCache.preferences;
    const value = readEnvelope(KEYS.preferences, null, (v) => v === null || isPreferences(v));
    snapshotCache.preferences = value;
    return value;
  },
  save(preferences) {
    writeEnvelope(KEYS.preferences, preferences);
  },
  clear() {
    clearKey(KEYS.preferences);
  }
};
const recordService = {
  getAll() {
    if ("records" in snapshotCache) return snapshotCache.records;
    const records = readEnvelope(KEYS.records, [], isRecordList).slice().sort(
      (a, b) => b.endedAt.localeCompare(a.endedAt)
    );
    snapshotCache.records = records;
    return records;
  },
  add(record) {
    const records = this.getAll();
    if (records.some((item) => item.id === record.id || item.sessionId === record.sessionId)) {
      return { added: false, reason: "duplicate" };
    }
    writeEnvelope(KEYS.records, [record, ...records]);
    return { added: true };
  },
  remove(id) {
    writeEnvelope(
      KEYS.records,
      this.getAll().filter((record) => record.id !== id)
    );
  },
  clearAll() {
    clearKey(KEYS.records);
  },
  hasSession(sessionId) {
    return this.getAll().some((record) => record.sessionId === sessionId);
  }
};
const viewedService = {
  get() {
    if ("viewedPostures" in snapshotCache) return snapshotCache.viewedPostures;
    const value = readEnvelope(KEYS.viewedPostures, [], isStringArray);
    snapshotCache.viewedPostures = value;
    return value;
  },
  has(id) {
    return this.get().includes(id);
  },
  mark(id) {
    if (typeof id !== "string" || !id) return false;
    const current = this.get();
    if (current.includes(id)) return false;
    writeEnvelope(KEYS.viewedPostures, [...current, id]);
    return true;
  },
  count() {
    return this.get().length;
  }
};
const pendingExerciseService = {
  get() {
    const value = getStorage().getItem(KEYS.pendingExercise);
    return value && value.length < 120 ? value : null;
  },
  set(exerciseId) {
    try {
      getStorage().setItem(KEYS.pendingExercise, exerciseId);
    } catch {
    }
  },
  clear() {
    try {
      getStorage().removeItem(KEYS.pendingExercise);
    } catch {
    }
  }
};
const clearAllUserData = () => {
  Object.values(KEYS).forEach((key) => {
    try {
      getStorage().removeItem(key);
    } catch {
    }
  });
  emit();
};
const storageRecoveryHint = () => "\u672C\u5730\u6570\u636E\u5E26\u7248\u672C\u53F7\uFF1B\u5982\u679C\u67D0\u6761\u8BB0\u5F55\u635F\u574F\uFF0C\u7CFB\u7EDF\u4F1A\u8DF3\u8FC7\u5B83\u5E76\u4FDD\u7559\u5176\u4ED6\u53EF\u7528\u6570\u636E\u3002";
const __testing = { readEnvelope, memoryStorage };

  __M["services/storage"] = { KEYS, STORAGE_PREFIX, STORAGE_VERSION, reminderSettings, __testing, bookmarkService, clearAllUserData, getStorage, pendingExerciseService, planService, preferencesService, recordService, storageRecoveryHint, subscribeStorage, viewedService };
})();
