/* services/date —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const pad = (value) => String(value).padStart(2, "0");
const toDateKey = (value) => {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};
const formatDate = (value) => {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "\u65E5\u671F\u672A\u77E5";
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short"
  }).format(date);
};
const formatDateTime = (value) => {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "\u65F6\u95F4\u672A\u77E5";
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
};
const formatClock = (value) => {
  const date = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit" }).format(date);
};
const addDays = (date, amount) => {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
};
const weekdayLabel = (date) => new Intl.DateTimeFormat("zh-CN", { weekday: "short" }).format(date);
const relativeDayLabel = (date) => {
  const today = toDateKey(/* @__PURE__ */ new Date());
  const key = toDateKey(date);
  if (key === today) return "\u4ECA\u5929";
  const tomorrow = toDateKey(addDays(/* @__PURE__ */ new Date(), 1));
  if (key === tomorrow) return "\u660E\u5929";
  return weekdayLabel(date);
};

  __M["services/date"] = { addDays, formatClock, formatDate, formatDateTime, relativeDayLabel, toDateKey, weekdayLabel };
})();
