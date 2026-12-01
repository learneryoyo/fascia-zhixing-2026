/* pages/library —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { articleRowMarkup } = __M["components/cards"];
  const { sourceMetaMarkup } = __M["components/sources"];
  const { openSideSheet } = __M["components/dialogs"];
  const { attr, esc } = __M["ui"];
  const { articles, cultureTags, regions, sources, ALL_ARTICLE_TYPES, ALL_DIFFICULTIES, regionById } = __M["data/index"];
  const { searchArticles } = __M["services/search"];

/**
 * Knowledge library.
 *
 * Two tabs — articles and sources. Filters and
 * the search term live in the query string so results are shareable.
 */

const TAB_IDS = ["articles", "sources"];

const state = {
  tab: "articles",
  q: "",
  searchValue: "",
  region: "",
  type: "",
  difficulty: "",
  culture: "",
};

function readUrl() {
  const params = new URLSearchParams(window.location.search);
  state.q = params.get("q") ?? "";
  state.searchValue = state.q;
  const tab = params.get("tab");
  state.tab = TAB_IDS.includes(tab) ? tab : "articles";
  state.region = params.get("region") ?? "";
  state.type = params.get("type") ?? "";
  state.difficulty = params.get("difficulty") ?? "";
  state.culture = params.get("culture") ?? "";
}

function writeUrl() {
  const params = new URLSearchParams();
  if (state.tab) params.set("tab", state.tab);
  if (state.q) params.set("q", state.q);
  if (state.region) params.set("region", state.region);
  if (state.type) params.set("type", state.type);
  if (state.difficulty) params.set("difficulty", state.difficulty);
  if (state.culture) params.set("culture", state.culture);
  const qs = params.toString();
  try {
    history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  } catch {
    /* file:// 下浏览器禁止改写地址，忽略即可 */
  }
}

const activeFilters = () =>
  [
    state.region
      ? { key: "region", label: regionById(state.region)?.name ?? state.region }
      : null,
    state.type ? { key: "type", label: state.type } : null,
    state.difficulty ? { key: "difficulty", label: state.difficulty } : null,
    state.culture
      ? {
          key: "culture",
          label: cultureTags.find((tag) => tag.id === `tag-${state.culture}`)?.label ?? state.culture,
        }
      : null,
  ].filter(Boolean);

const filterGroup = (title, options, value) => `
  <fieldset class="filter-group">
    <legend>${esc(title)}</legend>
    <div class="filter-group__options">
      ${options
        .map(
          (option) => `
        <button type="button" class="filter-option${
          value === option.value ? " is-active" : ""
        }" data-filter="${attr(title === "身体部位" ? "region" : title === "内容类型" ? "type" : title === "阅读难度" ? "difficulty" : "culture")}"
          data-filter-value="${attr(option.value)}" aria-pressed="${value === option.value}">
          ${esc(option.label)}${
            value === option.value ? '<span class="filter-option__mark" aria-hidden="true"></span>' : ""
          }
        </button>`,
        )
        .join("")}
    </div>
  </fieldset>`;

function filterPanelMarkup() {
  return `
    <div class="filter-panel">
      ${filterGroup(
        "身体部位",
        [{ value: "", label: "全部部位" }, ...regions.map((r) => ({ value: r.id, label: r.name }))],
        state.region,
      )}
      ${filterGroup(
        "内容类型",
        [{ value: "", label: "全部类型" }, ...ALL_ARTICLE_TYPES.map((t) => ({ value: t, label: t }))],
        state.type,
      )}
      ${filterGroup(
        "阅读难度",
        [{ value: "", label: "全部难度" }, ...ALL_DIFFICULTIES.map((d) => ({ value: d, label: d }))],
        state.difficulty,
      )}
      ${filterGroup(
        "文化标签",
        [
          { value: "", label: "全部标签" },
          ...cultureTags.map((tag) => ({ value: tag.id.replace("tag-", ""), label: tag.label })),
        ],
        state.culture,
      )}
      <button type="button" class="btn btn--secondary btn--block btn--sm" data-clear-filters>
        清除全部条件
      </button>
    </div>`;
}

function articlesMarkup() {
  const result = searchArticles(articles, state.q, {
    regionId: state.region,
    type: state.type,
    difficulty: state.difficulty,
    cultureTag: state.culture,
  });
  const filters = activeFilters();

  return `
    <div class="library-layout">
      <aside class="library-filters" aria-label="文章筛选">
        <div class="library-filters__head">
          <span>${icon("Filter", 15)} 筛选</span>
          ${filters.length ? '<button type="button" class="text-btn" data-clear-filters>清除</button>' : ""}
        </div>
        ${filterPanelMarkup()}
      </aside>

      <section aria-label="文章搜索结果">
        <div class="results-bar">
          <div>
            <span class="results-bar__count">${result.items.length} 篇文章</span>
            ${state.q ? `<span class="results-bar__query">匹配「${esc(state.q)}」</span>` : ""}
          </div>
          <button type="button" class="btn btn--secondary btn--sm filter-open" data-open-drawer>
            ${icon("Filter", 15)} 筛选${filters.length ? ` · ${filters.length}` : ""}
          </button>
        </div>

        ${
          filters.length
            ? `<div class="active-filters" aria-label="已选条件">
                ${filters
                  .map(
                    (filter) => `
                  <button type="button" class="chip chip--active" data-remove-filter="${attr(
                    filter.key,
                  )}">
                    ${esc(filter.label)}${icon("X", 13)}<span class="sr-only">移除筛选</span>
                  </button>`,
                  )
                  .join("")}
                <button type="button" class="chip chip--clear" data-clear-filters>清除全部</button>
              </div>`
            : ""
        }

        ${
          result.items.length
            ? `<div class="article-list">
                ${result.items.map((article) => articleRowMarkup(article, state.q)).join("")}
              </div>`
            : `<div class="empty-state">
                <div class="empty-state__icon" aria-hidden="true">${icon("AlertCircle", 22)}</div>
                <h3>没有找到匹配的文章</h3>
                <p>可以清除部分筛选条件、换一个说法，或浏览全部文章。搜索只覆盖标题、摘要与标签，不会假装理解任意问题。</p>
                <div class="empty-state__action">
                  <button type="button" class="btn btn--primary" data-clear-all>清除搜索与筛选</button>
                </div>
              </div>`
        }
      </section>
    </div>`;
}

function sourcesMarkup() {
  return `
    <div class="sources-view">
      <div class="sources-intro">
        <div>
          <h2>来源与权限</h2>
          <p>
            原型登记书目元数据，但不提供未授权全文或大段摘录。全文阅读、用于检索、允许引用是三种不同权限，未来后台需要分别管理。
          </p>
        </div>
        <div class="permission-grid">
          <div>
            <span class="mono">01</span><h3>检索</h3><p>需明确授权。</p>
            <span class="badge badge--warm">待确认</span>
          </div>
          <div>
            <span class="mono">02</span><h3>用户可见摘录</h3><p>需标注页码与范围。</p>
            <span class="badge badge--warm">待确认</span>
          </div>
          <div>
            <span class="mono">03</span><h3>全文阅读</h3><p>未授权不提供。</p>
            <span class="badge badge--neutral">未启用</span>
          </div>
        </div>
      </div>
      <div class="source-grid">${sources.map(sourceMetaMarkup).join("")}</div>
      <div class="source-note">
        ${icon("ShieldCheck", 16)}
        <p>
          没有原书时不制造页码。研究条目保持“待补充”，不虚构论文、作者、样本量或疗效。
          真实资料导入后，需要逐条核对章节、页码与引用支持程度。
        </p>
      </div>
    </div>`;
}

// ---------- mount ----------

function mount() {
  const legacyTab = new URLSearchParams(window.location?.search || "").get("tab");
  if (["myths", "ask", "topics"].includes(legacyTab)) {
    window.location.replace(`posture.html#${legacyTab === "ask" ? "atlas-ask" : legacyTab === "myths" ? "atlas-check" : "atlas-link"}`);
    return;
  }
  startPage("library");
  setTitle("资料库");
  readUrl();

  const main = document.getElementById("main");

  const paint = () => {
    const result = searchArticles(articles, state.q, {
      regionId: state.region,
      type: state.type,
      difficulty: state.difficulty,
      cultureTag: state.culture,
    });

    const tabBody = {
      articles: articlesMarkup(),
      sources: sourcesMarkup(),
    }[state.tab];

    main.innerHTML = `
      <div class="page library-page">
        <div class="container">
          <div class="library-head">
            <div>
              <span class="eyebrow">LIBRARY / 文章与来源</span>
              <h1>资料库</h1>
              <p>查找文章与来源，阅读时留意适用范围和审核状态。<a href="posture.html">返回体态与筋膜</a></p>
            </div>
            <div class="library-head__meta">
              <span>${icon("BookOpen", 15)}${articles.length} 篇文章</span>
              <span>${icon("Layers", 15)}${sources.length} 条来源</span>
              <span class="review-badge">${icon("ShieldCheck", 13)}演示内容 · 待专业审核</span>
            </div>
          </div>

          <form class="library-search" role="search" data-search-form>
            <label class="search-field">
              ${icon("Search", 18)}
              <input type="search" name="q" value="${attr(state.searchValue)}"
                     placeholder="搜索结构、动作或日常困扰" aria-label="搜索结构、动作或日常困扰" />
              ${
                state.searchValue
                  ? `<button type="button" class="icon-btn" data-clear-search aria-label="清除搜索文字">${icon(
                      "X",
                      16,
                    )}</button>`
                  : ""
              }
            </label>
            <button type="submit" class="btn btn--primary">搜索知识库</button>
          </form>

          <div class="tabs" role="tablist" aria-label="知识库内容">
            ${[
              { id: "articles", label: "文章", count: result.items.length },
              { id: "sources", label: "来源", count: sources.length },
            ]
              .map(
                (tab) => `
              <button type="button" role="tab" data-tab="${attr(tab.id)}"
                      aria-selected="${tab.id === state.tab}"
                      tabindex="${tab.id === state.tab ? 0 : -1}"
                      class="tabs__tab${tab.id === state.tab ? " is-active" : ""}">
                ${esc(tab.label)}${
                  typeof tab.count === "number" ? `<span class="tabs__count">${tab.count}</span>` : ""
                }
              </button>`,
              )
              .join("")}
          </div>

          ${tabBody}
        </div>
      </div>`;

    bind();

  };

  function bind() {
    const goTab = (id) => {
      state.tab = id;
      writeUrl();
      paint();
    };

    main.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => goTab(button.dataset.tab));
    });

    const tablist = main.querySelector(".tabs");
    tablist?.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      const index = TAB_IDS.indexOf(state.tab);
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % TAB_IDS.length;
      if (event.key === "ArrowLeft") next = (index - 1 + TAB_IDS.length) % TAB_IDS.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = TAB_IDS.length - 1;
      event.preventDefault();
      goTab(TAB_IDS[next]);
      main.querySelectorAll("[data-tab]")[next]?.focus();
    });

    // search
    main.querySelector("[data-search-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = new FormData(event.currentTarget).get("q");
      state.q = String(value ?? "").trim();
      state.searchValue = state.q;
      state.tab = "articles";
      writeUrl();
      paint();
    });

    main.querySelector("[data-clear-search]")?.addEventListener("click", () => {
      state.q = "";
      state.searchValue = "";
      writeUrl();
      paint();
    });

    // filters
    main.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.filter;
        const value = button.dataset.filterValue;
        if (key === "region") state.region = value;
        if (key === "type") state.type = value;
        if (key === "difficulty") state.difficulty = value;
        if (key === "culture") state.culture = value;
        state.tab = "articles";
        writeUrl();
        paint();
      });
    });

    const clearFiltersOnly = () => {
      state.region = "";
      state.type = "";
      state.difficulty = "";
      state.culture = "";
      state.tab = "articles";
      writeUrl();
      paint();
    };

    main.querySelectorAll("[data-clear-filters]").forEach((button) => {
      button.addEventListener("click", clearFiltersOnly);
    });

    main.querySelectorAll("[data-remove-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state[button.dataset.removeFilter] = "";
        state.tab = "articles";
        writeUrl();
        paint();
      });
    });

    main.querySelector("[data-clear-all]")?.addEventListener("click", () => {
      state.q = "";
      state.searchValue = "";
      clearFiltersOnly();
    });

    // mobile filter drawer
    main.querySelector("[data-open-drawer]")?.addEventListener("click", () => {
      const sheet = openSideSheet({
        title: "筛选文章",
        description: "条件会实时更新结果，关闭后仍保留。",
        body: filterPanelMarkup(),
        footer: `<div class="side-sheet__actions">
          <button type="button" class="btn btn--secondary" data-sheet-clear>清除条件</button>
          <button type="button" class="btn btn--primary" data-sheet-done>查看 ${
            searchArticles(articles, state.q, {
              regionId: state.region,
              type: state.type,
              difficulty: state.difficulty,
              cultureTag: state.culture,
            }).items.length
          } 篇结果</button>
        </div>`,
      });

      const panel = document.querySelector(".side-sheet");
      panel?.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
          const key = button.dataset.filter;
          state[key] = button.dataset.filterValue;
          sheet.close();
          state.tab = "articles";
          writeUrl();
          paint();
        });
      });
      panel?.querySelector("[data-sheet-clear]")?.addEventListener("click", () => {
        sheet.close();
        clearFiltersOnly();
      });
      panel?.querySelector("[data-sheet-done]")?.addEventListener("click", () => sheet.close());
    });


  }

  paint();
}

mount();

  __M["pages/library"] = {};
})();
