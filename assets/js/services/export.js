/* services/export —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const feelingLabel = {
  better: "\u66F4\u8212\u670D",
  same: "\u5DEE\u4E0D\u591A",
  worse: "\u66F4\u4E0D\u8212\u670D",
  unsure: "\u4E0D\u786E\u5B9A"
};
const statusLabel = {
  completed: "\u5B8C\u6210",
  ended_early: "\u63D0\u524D\u7ED3\u675F",
  skipped: "\u8DF3\u8FC7\u90E8\u5206"
};
const csvCell = (value) => {
  const text = String(value ?? "");
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
};
const recordsToCsv = (records) => {
  const header = [
    "\u8BB0\u5F55ID",
    "\u7EC3\u4E60\u4F1A\u8BDD",
    "\u8BA1\u5212",
    "\u5F00\u59CB\u65F6\u95F4",
    "\u7ED3\u675F\u65F6\u95F4",
    "\u72B6\u6001",
    "\u611F\u53D7",
    "\u5907\u6CE8",
    "\u6D3B\u52A8\u79D2\u6570",
    "\u5B8C\u6210\u6B65\u9AA4",
    "\u603B\u6B65\u9AA4",
    "\u5FAE\u590D\u6D4B\u9879\u76EE",
    "\u7EC3\u524D\u81EA\u8BC4",
    "\u7EC3\u540E\u81EA\u8BC4"
  ];
  const rows = records.map((record) => [
    record.id,
    record.sessionId,
    record.programTitle,
    record.startedAt,
    record.endedAt,
    statusLabel[record.status],
    feelingLabel[record.feeling],
    record.note,
    record.activeSeconds,
    record.completedSteps,
    record.totalSteps,
    record.retest ? record.retest.metricLabel : "",
    record.retest ? record.retest.beforeLabel : "",
    record.retest ? record.retest.afterLabel : ""
  ]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
};
const recordsToJson = (records) => JSON.stringify(
  {
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    source: "\u7B4B\u819C\u77E5\u884C \xB7 \u672C\u5730\u6D3B\u52A8\u8BB0\u5F55",
    note: "\u5BFC\u51FA\u5185\u5BB9\u5305\u542B\u7528\u6237\u81EA\u884C\u586B\u5199\u7684\u611F\u53D7\u4E0E\u5907\u6CE8\uFF0C\u8BF7\u59A5\u5584\u4FDD\u7BA1\u3002",
    version: 1,
    records
  },
  null,
  2
);
const downloadText = (filename, content, mime) => {
  if (typeof document === "undefined") {
    return { ok: false, error: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u4E0B\u8F7D\u3002" };
  }
  try {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
    return { ok: true };
  } catch {
    return { ok: false, error: "\u6D4F\u89C8\u5668\u672A\u80FD\u521B\u5EFA\u4E0B\u8F7D\u6587\u4EF6\uFF0C\u8BF7\u68C0\u67E5\u9690\u79C1\u6216\u4E0B\u8F7D\u6743\u9650\u8BBE\u7F6E\u3002" };
  }
};
const exportStamp = (date = /* @__PURE__ */ new Date()) => `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
const feelingText = feelingLabel;
const statusText = statusLabel;

  __M["services/export"] = { downloadText, exportStamp, feelingText, recordsToCsv, recordsToJson, statusText };
})();
