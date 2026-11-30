/* services/search —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const normalizeQuery = (query) => query.toLowerCase().replace(/[，。！？、；：""''（）()[\]{}]/g, " ").trim();
const tokenize = (query) => normalizeQuery(query).split(/\s+/).filter(Boolean);
const matchesTerm = (article, term) => {
  const haystack = [article.title, article.summary, ...article.tags].join(" ").toLowerCase();
  return haystack.includes(term);
};
const searchArticles = (articles, query, filters) => {
  const terms = tokenize(query);
  const hasFilters = Boolean(filters.regionId || filters.type || filters.difficulty || filters.cultureTag);
  const items = articles.filter((article) => {
    if (terms.length > 0 && !terms.every((term) => matchesTerm(article, term))) return false;
    if (filters.regionId && !article.regionIds.includes(filters.regionId)) return false;
    if (filters.type && article.type !== filters.type) return false;
    if (filters.difficulty && article.difficulty !== filters.difficulty) return false;
    if (filters.cultureTag && !(article.cultureTags ?? []).includes(filters.cultureTag)) return false;
    return true;
  });
  return { items, query, hasFilters };
};
const searchExercises = (exercises, filters) => exercises.filter((exercise) => {
  if (filters.regionId && !exercise.regionIds.includes(filters.regionId)) return false;
  if (filters.cultureTag && !(exercise.cultureTags ?? []).includes(filters.cultureTag)) return false;
  if (filters.goal && !exercise.goals.includes(filters.goal)) return false;
  if (filters.equipment && !exercise.equipment.includes(filters.equipment)) return false;
  if (filters.duration) {
    const max = Number(filters.duration);
    if (Number.isFinite(max) && exercise.estimatedDuration > max) return false;
  }
  return true;
});
const highlightParts = (text, query) => {
  const terms = tokenize(query);
  if (terms.length === 0) return [{ text, match: false }];
  const lower = text.toLowerCase();
  const ranges = [];
  terms.forEach((term) => {
    let start = 0;
    while (start < lower.length) {
      const index = lower.indexOf(term, start);
      if (index === -1) break;
      ranges.push([index, index + term.length]);
      start = index + term.length;
    }
  });
  if (ranges.length === 0) return [{ text, match: false }];
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [];
  ranges.forEach((range) => {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([...range]);
  });
  const parts = [];
  let cursor = 0;
  merged.forEach(([start, end]) => {
    if (start > cursor) parts.push({ text: text.slice(cursor, start), match: false });
    parts.push({ text: text.slice(start, end), match: true });
    cursor = end;
  });
  if (cursor < text.length) parts.push({ text: text.slice(cursor), match: false });
  return parts;
};

  __M["services/search"] = { highlightParts, normalizeQuery, searchArticles, searchExercises, tokenize };
})();
