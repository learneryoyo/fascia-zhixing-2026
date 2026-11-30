/* shell —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { icon } = __M["icons"];
  const { attr } = __M["ui"];

/**
 * Site shell: header, desktop nav, search panel, footer, mobile tab bar.
 *
 * Replaces the React `Layout` route element. Each page calls `mountShell()`
 * with its own active-nav id, so navigation state lives in the URL rather than
 * in a shared component tree.
 */

const desktopNav = [
  { id: "posture", href: "posture.html", label: "久坐体态" },
  { id: "explore", href: "explore.html", label: "身体探索" },
  { id: "library", href: "library.html", label: "筋膜科普" },
  { id: "culture", href: "culture.html", label: "东方动养" },
  { id: "exercises", href: "exercises.html", label: "练习中心" },
  { id: "plan", href: "plan.html", label: "我的计划" },
];

const mobileNav = [
  { id: "home", href: "index.html", label: "首页", icon: "Home" },
  { id: "posture", href: "posture.html", label: "体态", icon: "List" },
  { id: "explore", href: "explore.html", label: "身体", icon: "Compass" },
  { id: "library", href: "library.html", label: "科普", icon: "BookOpen" },
  { id: "exercises", href: "exercises.html", label: "练习", icon: "Dumbbell" },
  { id: "plan", href: "plan.html", label: "我的", icon: "UserRound" },
];

const HINTS = ["头前伸", "圆肩", "筋膜枪", "久坐"];

/** Relative prefix so pages inside subfolders can reuse this module. */
const root = () => {
  const base = document.documentElement.dataset.base || "";
  return base;
};

function headerMarkup(active) {
  return `
    <a class="skip-link" href="#main">跳到主要内容</a>
    <header class="site-header">
      <div class="site-header__inner">
        <a href="${root()}index.html" class="brand" aria-label="筋膜知行首页">
          <span class="brand__mark" aria-hidden="true">
            <span></span><span></span><span></span>
          </span>
          <span class="brand__text">筋膜知行</span>
        </a>

        <nav class="desktop-nav" aria-label="主导航">
          ${desktopNav
            .map(
              (item) => `
            <a
              class="desktop-nav__link${item.id === active ? " is-active" : ""}"
              href="${root()}${item.href}"
              ${item.id === active ? 'aria-current="page"' : ""}
            >${item.label}</a>`,
            )
            .join("")}
        </nav>

        <div class="site-header__actions">
          <button
            type="button"
            class="header-search"
            data-search-toggle
            aria-expanded="false"
            aria-haspopup="dialog"
          >
            ${icon("Search", 17)}
            <span>搜索</span>
          </button>
          <a href="${root()}posture.html" class="btn btn--primary btn--sm header-cta">
            体态复测
            ${icon("ArrowRight", 15)}
          </a>
        </div>
      </div>
    </header>`;
}

function footerMarkup() {
  return `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <span class="brand__text">
            筋膜知行
            <small>身体知识与东方动养 · 演示原型</small>
          </span>
          <p>
            通过人体结构、筋膜知识与传统导引，了解身体，找到适合日常的活动方式。
            文化表达与结构知识并列呈现，每个说法都留下来源与适用范围。
          </p>
          <p class="muted">
            本网站为演示原型，不提供诊断或治疗建议。健康内容统一标注“演示内容，待专业审核”。
          </p>
        </div>
        <div class="site-footer__links">
          <div>
            <h3>了解</h3>
            <a href="${root()}about.html">关于产品</a>
            <a href="${root()}about.html#method">内容方法</a>
            <a href="${root()}about.html#sources">资料来源</a>
          </div>
          <div>
            <h3>使用</h3>
            <a href="${root()}posture.html">久坐体态</a>
            <a href="${root()}explore.html">身体探索</a>
            <a href="${root()}library.html">筋膜科普</a>
            <a href="${root()}exercises.html">练习中心</a>
          </div>
          <div>
            <h3>东方动养</h3>
            <a href="${root()}culture-jingjin.html">经筋</a>
            <a href="${root()}culture-maps.html">三套地图</a>
            <a href="${root()}culture-daoyin.html">传统导引</a>
            <a href="${root()}culture.html#more-culture">更多文化背景</a>
          </div>
        </div>
      </div>
      <div class="site-footer__bottom">
        <span>© 2026 筋膜知行 · 原型版本 0.2</span>
        <a class="site-footer__photo-credit" href="${root()}image-credits.html">自然摄影来自 Unsplash · 图片署名</a>
        <span>内容待专业审核 · 不构成医疗建议 · 文化内容不用于诊断</span>
      </div>
    </footer>`;
}

function tabbarMarkup(active) {
  return `
    <nav class="mobile-tabbar" aria-label="移动端导航">
      ${mobileNav
        .map(
          (item) => `
        <a
          class="mobile-tabbar__link${item.id === active ? " is-active" : ""}"
          href="${root()}${item.href}"
          ${item.id === active ? 'aria-current="page"' : ""}
        >
          ${icon(item.icon, 20)}
          <span>${item.label}</span>
        </a>`,
        )
        .join("")}
    </nav>`;
}

function searchPanelMarkup() {
  return `
    <div class="search-panel" role="dialog" aria-label="搜索知识库" hidden>
      <form class="search-panel__form" data-search-form>
        ${icon("Search", 18)}
        <input
          type="search"
          name="q"
          placeholder="搜索结构、动作或日常困扰"
          aria-label="搜索知识库"
          autocomplete="off"
        />
        <button type="submit" class="btn btn--primary btn--sm">搜索</button>
        <button type="button" class="icon-btn" data-search-close aria-label="关闭搜索">
          ${icon("X", 18)}
        </button>
      </form>
      <div class="search-panel__hints">
        <span>试试：</span>
        ${HINTS.map(
          (term) => `
          <button type="button" class="chip chip--quiet" data-search-hint="${attr(term)}">${term}</button>`,
        ).join("")}
      </div>
    </div>`;
}

/**
 * Render the shell around existing `#main` content.
 *
 * The page provides `<main id="main">…</main>`; this function inserts the header
 * before it and the footer/tabbar after it, then wires up the search panel.
 *
 * @param {string} active  active nav id: home | explore | library | culture | exercises | plan
 */
function mountShell(active = "home") {
  const main = document.getElementById("main");
  if (!main) throw new Error('mountShell: missing <main id="main">');

  // header goes inside the shell wrapper, before main
  const shell = document.createElement("div");
  shell.className = "app-shell";
  main.parentNode.insertBefore(shell, main);
  shell.appendChild(main);

  main.insertAdjacentHTML("beforebegin", headerMarkup(active));
  main.insertAdjacentHTML("afterend", footerMarkup() + tabbarMarkup(active));

  // search panel lives inside the header so it can anchor to it
  const header = shell.querySelector(".site-header");
  header.insertAdjacentHTML("beforeend", searchPanelMarkup());
  wireSearch(header);
}

function wireSearch(header) {
  const toggle = header.querySelector("[data-search-toggle]");
  const panel = header.querySelector(".search-panel");
  const input = panel.querySelector("input");
  const form = panel.querySelector("[data-search-form]");
  if (!toggle || !panel) return;

  const open = () => {
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    input.focus();
    input.select();
  };

  const close = (restoreFocus = true) => {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    if (panel.hidden) open();
    else close();
  });

  panel.querySelector("[data-search-close]")?.addEventListener("click", () => close());

  const go = (term) => {
    const q = String(term || "").trim();
    window.location.href = `${root()}library.html?tab=articles${q ? `&q=${encodeURIComponent(q)}` : ""}`;
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    go(input.value);
  });

  panel.querySelectorAll("[data-search-hint]").forEach((button) => {
    button.addEventListener("click", () => go(button.dataset.searchHint));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || panel.hidden) return;
    event.preventDefault();
    close();
  });

  // focus trap: keep Tab inside the dialog while it is open
  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = panel.querySelectorAll(
      'button, input, a[href], [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // click outside closes
  document.addEventListener("click", (event) => {
    if (panel.hidden) return;
    if (header.contains(event.target)) return;
    close(false);
  });
}

/** Read a query-string parameter from the current URL. */
function param(name) {
  return new URLSearchParams(window.location.search).get(name);
}

  __M["shell"] = { desktopNav, mobileNav, mountShell, param };
})();
