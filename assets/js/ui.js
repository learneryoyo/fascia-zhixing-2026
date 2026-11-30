/* ui —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { icon } = __M["icons"];

/**
 * Shared UI primitives.
 *
 * Every function returns an HTML string so pages can compose markup declaratively
 * and assign it with `innerHTML`. All interpolated text goes through `esc()`.
 */

/** Escape text for safe interpolation into HTML. */
function esc(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escape into an HTML attribute value (same rules, named for intent). */
const attr = esc;

/** Join a class list, dropping falsy entries. */
const cx = (...parts) => parts.filter(Boolean).join(" ");

const Badge = (children, tone = "neutral") =>
  `<span class="badge badge--${esc(tone)}">${children}</span>`;

const ReviewBadge = (label = "演示内容 · 待专业审核") =>
  `<span class="review-badge">${icon("ShieldCheck", 13)}${esc(label)}</span>`;

const SectionHeading = ({ index, eyebrow, title, description, action } = {}) => `
  <div class="section-heading">
    <div class="section-heading__main">
      ${index ? `<span class="section-heading__index">${esc(index)}</span>` : ""}
      ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
      <h2>${esc(title)}</h2>
      ${description ? `<p>${esc(description)}</p>` : ""}
    </div>
    ${action ? `<div class="section-heading__action">${action}</div>` : ""}
  </div>`;

const DemoNotice = ({ compact = false } = {}) => `
  <div class="demo-notice${compact ? " demo-notice--compact" : ""}">
    ${icon("Info", 16)}
    <p>原型中的知识与练习均为<strong>演示内容，待专业审核</strong>。不用于诊断，也不承诺疗效。</p>
  </div>`;

const EmptyState = ({ title, description, action, icon: iconName } = {}) => `
  <div class="empty-state">
    <div class="empty-state__icon" aria-hidden="true">${icon(iconName || "AlertCircle", 22)}</div>
    <h3>${esc(title)}</h3>
    <p>${esc(description)}</p>
    ${action ? `<div class="empty-state__action">${action}</div>` : ""}
  </div>`;

/**
 * Tab strip with roving tabindex and arrow-key navigation.
 * @param {{id:string,label:string,count?:number}[]} tabs
 * @param {string} activeId
 * @param {string} label  accessible name for the tablist
 */
const Tabs = ({ tabs, activeId, label }) => `
  <div class="tabs" role="tablist" aria-label="${attr(label)}">
    ${tabs
      .map(
        (tab) => `
      <button
        type="button"
        role="tab"
        data-tab="${attr(tab.id)}"
        aria-selected="${tab.id === activeId}"
        tabindex="${tab.id === activeId ? 0 : -1}"
        class="tabs__tab${tab.id === activeId ? " is-active" : ""}"
      >${esc(tab.label)}${
        typeof tab.count === "number" ? `<span class="tabs__count">${tab.count}</span>` : ""
      }</button>`,
      )
      .join("")}
  </div>`;

/**
 * Wire arrow-key navigation for a tablist. `onSelect` receives the tab id.
 * @returns {() => void} teardown
 */
function bindTabs(root, tabs, onSelect) {
  if (!root) return () => {};
  const buttons = Array.from(root.querySelectorAll('[role="tab"]'));
  const ids = tabs.map((t) => t.id);

  const onClick = (event) => {
    const button = event.target.closest('[role="tab"]');
    if (!button || !root.contains(button)) return;
    onSelect(button.dataset.tab);
  };

  const onKey = (event) => {
    const button = event.target.closest('[role="tab"]');
    if (!button || !root.contains(button)) return;
    const index = buttons.indexOf(button);
    if (index === -1) return;
    const { key } = event;
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(key)) return;
    event.preventDefault();
    let next = index;
    if (key === "ArrowRight") next = (index + 1) % buttons.length;
    if (key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
    if (key === "Home") next = 0;
    if (key === "End") next = buttons.length - 1;
    onSelect(ids[next]);
    root.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  root.addEventListener("click", onClick);
  root.addEventListener("keydown", onKey);
  return () => {
    root.removeEventListener("click", onClick);
    root.removeEventListener("keydown", onKey);
  };
}

/** @param {{label:string,to?:string}[]} items */
const Breadcrumbs = (items) => `
  <nav class="breadcrumbs" aria-label="面包屑">
    ${items
      .map(
        (item, index) => `
      <span>
        ${index > 0 ? '<span class="breadcrumbs__sep">/</span>' : ""}
        ${
          item.to
            ? `<a href="${attr(item.to)}">${esc(item.label)}</a>`
            : `<span aria-current="page">${esc(item.label)}</span>`
        }
      </span>`,
      )
      .join("")}
  </nav>`;

const InlineLink = (to, children) =>
  `<a class="inline-link" href="${attr(to)}">${children}${icon("ArrowRight", 14)}</a>`;

/**
 * 归档页顶部说明条：这一页已移出主路径，页面内容一字未删。
 * @param {{label:string}} options 本页名称
 */const ArchiveNotice = ({ label } = {}) => `
  <aside class="cx-archive-bar">
    ${Breadcrumbs([
      { label: "东方动养", to: "culture.html" },
      { label: "更多文化背景" },
      { label: label || "本页" },
    ])}
    <p class="cx-archive-bar__note">
      ${icon("BookMarked", 15)}
      <span><strong>更多文化背景</strong> · 这一页与体态主线关系较远，保留为文化背景阅读。<a href="culture.html">返回东方动养</a></span>
    </p>
  </aside>`;

/** 三章之间的互相链接，末尾固定回到入口。 */
const CHAPTER_LINKS = [
  { id: "jingjin", href: "culture-jingjin.html", label: "01 经筋" },
  { id: "maps", href: "culture-maps.html", label: "02 三套地图" },
  { id: "daoyin", href: "culture-daoyin.html", label: "03 导引" },
];

const ChapterNav = ({ current } = {}) => `
  <nav class="cx-chapter-nav" aria-label="章节导航">
    ${CHAPTER_LINKS.map((item) =>
      item.id === current
        ? `<span class="cx-chapter-nav__item is-current" aria-current="page">${item.label}</span>`
        : `<a class="cx-chapter-nav__item" href="${attr(item.href)}">${item.label}</a>`,
    ).join("")}
    <a class="cx-chapter-nav__item cx-chapter-nav__back" href="culture.html">回到东方动养</a>
  </nav>`;

const SourceStatus = (verified = false) => `
  <span class="source-status${verified ? " is-verified" : ""}">
    <span class="source-status__dot" aria-hidden="true"></span>
    ${verified ? "来源已核验" : "来源待核验"}
  </span>`;

const FieldError = (id, children) =>
  children
    ? `<p class="field-error" id="${attr(id)}" role="alert">${icon("AlertCircle", 14)}${esc(children)}</p>`
    : "";

/** Standard page header block. */
const PageHead = ({ eyebrow, title, description, action } = {}) => `
  <div class="page-head">
    <div class="page-head__title">
      ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
      <h1>${esc(title)}</h1>
      ${description ? `<p>${esc(description)}</p>` : ""}
    </div>
    ${action ? `<div>${action}</div>` : ""}
  </div>`;

/** Announce a message to screen readers via the shared live region. */
function announce(message) {
  let region = document.getElementById("a11y-live");
  if (!region) {
    region = document.createElement("div");
    region.id = "a11y-live";
    region.className = "sr-only";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("aria-atomic", "true");
    document.body.appendChild(region);
  }
  region.textContent = "";
  window.setTimeout(() => {
    region.textContent = message;
  }, 60);
}

  __M["ui"] = { esc, attr, cx, Badge, ReviewBadge, SectionHeading, DemoNotice, EmptyState, Tabs, bindTabs, Breadcrumbs, ArchiveNotice, ChapterNav, InlineLink, SourceStatus, FieldError, PageHead, announce };
})();
