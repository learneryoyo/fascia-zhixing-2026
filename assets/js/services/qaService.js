/* services/qaService —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { qaEntries } = __M["data/qa"];

const normalize = (value) => value.toLowerCase().replace(/[？?！!，,。.、；;：:"'“”‘’（）()\s]/g, "");
const scoreEntry = (entry, question) => {
  const normalized = normalize(question);
  if (!normalized) return 0;
  let score = 0;
  if (normalize(entry.question).includes(normalized) || normalized.includes(normalize(entry.question))) {
    score += 6;
  }
  entry.aliases.forEach((alias) => {
    const normalizedAlias = normalize(alias);
    if (normalizedAlias && normalized.includes(normalizedAlias)) {
      score += normalizedAlias.length >= 2 ? 3 : 1;
    }
  });
  if (normalized.length >= 2) {
    const chars = new Set(normalized.split(""));
    const titleChars = normalize(entry.question).split("");
    const overlap = titleChars.filter((char) => chars.has(char)).length;
    if (overlap >= Math.min(3, titleChars.length)) score += 1;
  }
  return score;
};
const askKnowledge = (question) => {
  const trimmed = question.trim();
  if (!trimmed) {
    return {
      matched: false,
      entry: null,
      confidence: 0,
      suggestions: qaEntries.slice(0, 3),
      message: "\u8BF7\u8F93\u5165\u4E00\u4E2A\u95EE\u9898\uFF0C\u6216\u9009\u62E9\u4E0A\u65B9\u793A\u4F8B\u95EE\u9898\u3002"
    };
  }
  const ranked = qaEntries.map((entry) => ({ entry, score: scoreEntry(entry, trimmed) })).sort((a, b) => b.score - a.score);
  const top = ranked[0];
  if (!top || top.score < 3) {
    return {
      matched: false,
      entry: null,
      confidence: top?.score ?? 0,
      suggestions: ranked.slice(0, 3).map((item) => item.entry),
      message: "\u8FD9\u4E2A\u6F14\u793A\u95EE\u7B54\u6682\u65F6\u6CA1\u6709\u8986\u76D6\u4F60\u7684\u95EE\u9898\u3002\u5F53\u524D\u7248\u672C\u53EA\u652F\u6301\u6709\u9650\u7684\u9884\u7F6E\u95EE\u7B54\u4E0E\u672C\u5730\u68C0\u7D22\uFF0C\u4E0D\u4F1A\u5047\u88C5\u56DE\u7B54\u6240\u6709\u95EE\u9898\u3002\u4F60\u53EF\u4EE5\u6362\u4E2A\u8BF4\u6CD5\uFF0C\u6216\u5148\u6D4F\u89C8\u76F8\u5173\u77E5\u8BC6\u6587\u7AE0\u3002"
    };
  }
  return {
    matched: true,
    entry: top.entry,
    confidence: top.score,
    suggestions: ranked.slice(1, 4).filter((item) => item.score >= 3).map((item) => item.entry),
    message: "\u6F14\u793A\u95EE\u7B54\uFF1A\u4EE5\u4E0B\u56DE\u7B54\u57FA\u4E8E\u9884\u7F6E\u5185\u5BB9\uFF0C\u6765\u6E90\u4E0E\u8868\u8FF0\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002"
  };
};
const suggestedQuestions = qaEntries.slice(0, 4);

  __M["services/qaService"] = { askKnowledge, suggestedQuestions };
})();
