/* page —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { mountShell } = __M["shell"];

/**
 * Page bootstrap and small shared helpers.
 *
 * Stylesheets are linked from each HTML file (no injection) so the first paint
 * is styled. This module only wires the shell and provides utilities.
 */

/**
 * Standard page start: mount the shell around `#main`.
 * @param {string} active  nav id for the header/tabbar
 */
function startPage(active) {
  mountShell(active);
  document.documentElement.classList.add("js-ready");
}

/** Set the document title. */
function setTitle(text) {
  document.title = text ? `${text} · 筋膜知行` : "筋膜知行 · 身体知识与东方动养";
}

/** Query-string param with a default. */
function query(name, fallback = null) {
  const value = new URLSearchParams(window.location.search).get(name);
  return value === null ? fallback : value;
}

/** Read a comma-separated list param, e.g. `?goal=活动度,放松`. */
function queryList(name) {
  const value = query(name);
  return value ? value.split(",").filter(Boolean) : [];
}

/** Debounce a function by `wait` ms. */
function debounce(fn, wait = 160) {
  let timer;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

/** Replace an element's children with markup. */
function render(target, markup) {
  if (target) target.innerHTML = markup;
  return target;
}

/** Toggle a target element's `hidden` attribute. */
function show(target, visible) {
  if (target) target.hidden = !visible;
}

/**
 * Roving tabindex for a `role="tablist"` strip.
 * @param {HTMLElement} root
 * @param {string[]} ids
 * @param {(id:string)=>void} onSelect
 */
function bindTablist(root, ids, onSelect) {
  if (!root) return;
  const buttons = () => Array.from(root.querySelectorAll('[role="tab"]'));

  root.addEventListener("click", (event) => {
    const button = event.target.closest('[role="tab"]');
    if (!button) return;
    onSelect(button.dataset.tab);
  });

  root.addEventListener("keydown", (event) => {
    const button = event.target.closest('[role="tab"]');
    if (!button) return;
    const list = buttons();
    const index = list.indexOf(button);
    if (index === -1) return;
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % list.length;
    if (event.key === "ArrowLeft") next = (index - 1 + list.length) % list.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = list.length - 1;
    onSelect(ids[next]);
    list[next]?.focus();
  });
}

  __M["page"] = { startPage, setTitle, query, queryList, debounce, render, show, bindTablist };
})();
