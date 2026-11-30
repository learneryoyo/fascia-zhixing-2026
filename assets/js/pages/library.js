/* pages/library —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage } = __M["page"];
  const { icon } = __M["icons"];
  const { articleRowMarkup } = __M["components/cards"];
  const { sourceMetaMarkup, sourceListMarkup } = __M["components/sources"];
  const { openSideSheet } = __M["components/dialogs"];
  const { attr, esc } = __M["ui"];
  const { articles, cultureTags, regions, sources, ALL_ARTICLE_TYPES, ALL_DIFFICULTIES, articleById, regionById } = __M["data/index"];
  const { postureProfiles } = __M["data/posture"];
  const { bindMyths, mythsMarkup } = __M["components/fascia-myths"];
  const { searchArticles } = __M["services/search"];
  const { askKnowledge, suggestedQuestions } = __M["services/qaService"];

/**
 * Knowledge library.
 *
 * Four tabs — topics, articles, sources, and a scripted Q&A demo. Filters and
 * the search term live in the query string so results are shareable.
 */

const TAB_IDS = ["topics", "myths", "articles", "sources", "ask"];

const state = {
  tab: "topics",
  q: "",
  searchValue: "",
  region: "",
  type: "",
  difficulty: "",
  culture: "",
  asked: "",
  result: null,
  gunView: "back",
  gunZone: "neck-back",
  mythTag: "all",
  mythOpen: "",
};

function readUrl() {
  const params = new URLSearchParams(window.location.search);
  state.q = params.get("q") ?? "";
  state.searchValue = state.q;
  const tab = params.get("tab");
  state.tab = TAB_IDS.includes(tab) ? tab : state.q ? "articles" : "topics";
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

function topicsMarkup() {
  const topics = postureProfiles.map((profile, index) => ({
    index: String(index + 1).padStart(2, "0"),
    title: profile.name,
    description: `${profile.scene}。常见酸痛在${profile.longSide.label}，可先看${profile.shortSide.label}。`,
    href: `explore.html?posture=${profile.id}&mode=chain`,
    articles: profile.exerciseIds.length,
    extra: "进入张力链",
    color: "var(--primary)",
  }));
  topics.push(
    {
      index: "05",
      title: "久坐体态：10 种常见模式与调整",
      description: "从头前伸、圆肩到塌坐、手机颈，按生活场景查看研究数据、调整顺序和就医边界。",
      href: "posture.html",
      articles: 10,
      extra: "进入久坐体态",
      color: "var(--primary)",
    },
    {
      index: "06",
      title: "筋膜是什么，以及哪些说法先别信",
      description: "先读概念，再看筋膜枪红绿灯和常见误区。颜色不是健康评分。",
      href: "library.html?tab=myths",
      articles: 2,
      extra: "打开辟谣",
      color: "var(--warm)",
    },
    {
      index: "07",
      title: "筋膜基础",
      description: "从三套筋膜定义开始，了解组织层次、日常活动和证据判断。",
      href: "article.html?id=art-fascia-three-definitions",
      articles: 4,
      extra: "浏览文章",
      color: "var(--muted)",
    },
    {
      index: "08",
      title: "十二条经线图谱",
      description: "沿着车站认识肌筋膜经线，查看久坐关联、动作建议与出处。",
      href: "lines.html",
      articles: 12,
      extra: "查看经线图谱",
      color: "var(--primary)",
    },
  );

  return `
    <div class="topics-view">
      <div class="topics-intro">
        <div class="demo-notice demo-notice--compact">
          ${icon("Info", 16)}
          <p>原型中的知识与练习均为<strong>演示内容，待专业审核</strong>。不用于诊断，也不承诺疗效。</p>
        </div>
        <p>专题从久坐学生的场景进入。每张卡片说明常见酸痛侧和可以先放松的一侧，再连到三维模型和练习。</p>
      </div>
      <div class="topic-grid">
        ${topics
          .map(
            (topic) => `
          <a class="topic-card" href="${attr(topic.href)}">
            <div class="topic-card__head">
              <span class="topic-card__index">${esc(topic.index)}</span>
              <span class="topic-card__line" style="background:${attr(topic.color)}" aria-hidden="true"></span>
              ${icon("ArrowRight", 17)}
            </div>
            <h2>${esc(topic.title)}</h2>
            <p>${esc(topic.description)}</p>
            <div class="topic-card__foot">
              <span>${esc(topic.extra)}</span>
            </div>
          </a>`,
          )
          .join("")}
      </div>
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

function askMarkup() {
  const result = state.result;

  const answer = !result
    ? `<div class="ask-answer__idle">
         <span class="mono">DEMO QA</span>
         <p>选择一个示例问题，或输入关于筋膜、肩颈、胸背、髋部与练习的问题。</p>
       </div>`
    : !result.matched
      ? `<div class="ask-answer__block">
          <span class="badge badge--warm">演示问答 · 未覆盖</span>
          <h3>暂时没有覆盖「${esc(state.asked)}」</h3>
          <p>${esc(result.message)}</p>
          ${
            result.suggestions.length
              ? `<div class="ask-suggestions">
                  <span>可以试试：</span>
                  ${result.suggestions
                    .map(
                      (entry) =>
                        `<button type="button" class="chip" data-ask="${attr(entry.question)}">${esc(
                          entry.question,
                        )}</button>`,
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>`
      : `<div class="ask-answer__block">
          <div class="ask-answer__head">
            <span class="badge badge--warm">演示问答</span>
            <span class="muted">预置内容 · 待专业审核</span>
          </div>
          <h3>${esc(result.entry.question)}</h3>
          <p>${esc(result.entry.answer)}</p>
          ${
            result.entry.flags
              ? `<div class="ask-flags">${result.entry.flags
                  .map((flag) => `<span>${esc(flag)}</span>`)
                  .join("")}</div>`
              : ""
          }
          <div class="ask-links">
            <h4>关联文章</h4>
            ${result.entry.articleIds
              .map(articleById)
              .filter(Boolean)
              .map(
                (article) =>
                  `<a class="inline-link" href="article.html?id=${attr(article.id)}">${esc(
                    article.title,
                  )}${icon("ArrowRight", 14)}</a>`,
              )
              .join("")}
          </div>
          <details class="ask-sources">
            <summary>查看来源（${result.entry.sourceIds.length} 条书目）</summary>
            ${sourceListMarkup(result.entry.sourceIds)}
          </details>
        </div>`;

  return `
    <div class="ask-layout">
      <div class="ask-intro">
        <span class="eyebrow">ASK / 演示问答</span>
        <h2>问知识</h2>
        <p>
          用有限的预置问答覆盖常见概念问题。没有接入真实 AI，也没有把预置回复包装成通用问答。
          未覆盖的问题会明确说明，并给出可继续阅读的文章。
        </p>
        <div class="ask-examples">
          <span class="ask-examples__label">示例问题</span>
          ${suggestedQuestions
            .map(
              (entry) => `
            <button type="button" class="ask-example" data-ask="${attr(entry.question)}">
              ${esc(entry.question)}${icon("ArrowRight", 14)}
            </button>`,
            )
            .join("")}
        </div>
        <div class="ask-note">
          ${icon("ShieldCheck", 16)}
          <p>回答不用于诊断。涉及新发麻木、无力、胸痛或大小便功能变化时，应优先联系当地医疗服务。</p>
        </div>
      </div>

      <div class="ask-main">
        <form class="ask-form" data-ask-form>
          <label class="field">
            <span class="field__label">输入你的问题</span>
            <div class="search-field">
              ${icon("MessageSquare", 17)}
              <input name="q" value="${attr(state.searchValue)}"
                     placeholder="例如：肩颈紧是不是筋膜粘连？" />
            </div>
          </label>
          <button type="submit" class="btn btn--primary">提问</button>
        </form>
        <div class="ask-answer" aria-live="polite" data-ask-answer>${answer}</div>
      </div>
    </div>`;
}

// ---------- mount ----------

function mount() {
  startPage("library");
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
      topics: topicsMarkup(),
      myths: mythsMarkup(state),
      articles: articlesMarkup(),
      sources: sourcesMarkup(),
      ask: askMarkup(),
    }[state.tab];

    main.innerHTML = `
      <div class="page library-page">
        <div class="container">
          <div class="library-head">
            <div>
              <span class="eyebrow">LIBRARY / 久坐与筋膜</span>
              <h1>筋膜科普</h1>
              <p>从学生体态场景读起，也可以先看筋膜枪哪里不能打。阅读时留意来源状态和“待专业审核”。</p>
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
              { id: "topics", label: "专题" },
              { id: "myths", label: "辟谣" },
              { id: "articles", label: "文章", count: result.items.length },
              { id: "sources", label: "来源", count: sources.length },
              { id: "ask", label: "问知识" },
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
    if (state.tab === "myths") {
      bindMyths(main.querySelector("[data-myths]"), {
        onView: (view) => {
          state.gunView = view;
          const zone = __M["data/posture"].gunZones.find((item) => item.view === view);
          state.gunZone = zone ? zone.id : state.gunZone;
          paint();
        },
        onZone: (id) => {
          const zone = __M["data/posture"].gunZoneById(id);
          if (!zone) return;
          state.gunZone = id;
          state.gunView = zone.view;
          paint();
        },
        onTag: (tag) => {
          state.mythTag = tag;
          paint();
        },
        onToggle: (id) => {
          state.mythOpen = state.mythOpen === id ? "" : id;
          paint();
        },
      });
    }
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

    // 问知识
    const ask = (question) => {
      const trimmed = String(question ?? "").trim();
      state.asked = trimmed;
      state.searchValue = trimmed;
      state.result = askKnowledge(trimmed);
      paint();
      main.querySelector("[data-ask-answer]")?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    };

    main.querySelectorAll("[data-ask]").forEach((button) => {
      button.addEventListener("click", () => ask(button.dataset.ask));
    });

    main.querySelector("[data-ask-form]")?.addEventListener("submit", (event) => {
      event.preventDefault();
      ask(new FormData(event.currentTarget).get("q"));
    });
  }

  paint();
}

mount();

  __M["pages/library"] = {};
})();
