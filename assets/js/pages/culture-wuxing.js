/* pages/culture-wuxing —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, query, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { ArchiveNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { bindWuxingDiagram, wuxingDiagramMarkup } = __M["components/wuxing-diagram"];
  const { relationEdges, wuxingElements } = __M["data/culture"];
  const { articles } = __M["data/articles"];
  const { exercises } = __M["data/exercises"];
  const { claimTypeLabel, sources } = __M["data/sources"];
  const { wuxingPhotoMarkup } = __M["components/culture-media"];

/**
 * Five-phase (五行) topic page.
 *
 * Two diagram modes share one selection:
 *  - relation  — ring layout with 相生 / 相克 edges
 *  - direction — traditional 方位配属 (北 up, 南 down, 西 left, 东 right)
 *
 * The equivalent text list below the figure is not a fallback: it is the
 * canonical content, and the SVG is the illustration of it.
 */

const RELATION_LABEL = { generates: "相生", restrains: "相克" };

const RELATION_INTRO = {
  generates:
    "相生描述的是相邻主题之间的承接关系：木生火、火生土、土生金、金生水、水生木。它是理解变化顺序的框架，不是“补得越多越好”。",
  restrains:
    "相克描述的是间隔主题之间的制约关系：木克土、土克水、水克火、火克金、金克木。制约意味着彼此限制、避免一方过度，不是“坏能量”或损伤警报。",
};

const state = {
  selectedId: "mu",
  relation: "generates",
  mode: "relation",
  organOpen: false,
};

const selected = () => wuxingElements.find((item) => item.id === state.selectedId) || wuxingElements[0];

function stageMarkup() {
  return `
    <section class="wuxing-stage">
      <div class="wuxing-stage__toolbar">
        <div class="wuxing-stage__switch" role="group" aria-label="切换图的形式">
          <button type="button" data-mode="relation">关系视图</button>
          <button type="button" data-mode="direction">方位配属图</button>
        </div>
        <div class="wuxing-stage__relation" role="group" aria-label="切换显示的关系">
          <button type="button" data-relation="generates">看相生</button>
          <button type="button" data-relation="restrains">看相克</button>
        </div>
      </div>
      <div class="wuxing-stage__body">
        <div class="wuxing-stage__figure">
          <div data-diagram></div>
          <p class="wuxing-stage__figure-note" data-figure-note></p>
          <div class="wuxing-stage__image" data-stage-photo></div>
        </div>
        <aside class="wuxing-panel" aria-live="polite" data-panel></aside>
      </div>
    </section>`;
}

function panelMarkup() {
  const element = selected();
  const relatedArticles = articles
    .filter((article) => article.tags.some((tag) => element.relatedTags.includes(tag)))
    .slice(0, 3);
  const relatedExercises = exercises
    .filter((exercise) => exercise.goals.some((goal) => element.relatedTags.includes(goal)))
    .slice(0, 2);

  return `
    <div class="wuxing-panel__head">
      <span class="wuxing-panel__swatch" aria-hidden="true"
            style="background: var(${attr(element.uiAccent)})"></span>
      <div>
        <p class="mono">当前主题</p>
        <h2>
          ${esc(element.name)}
          <span class="wuxing-panel__theme">${esc(element.editorialTheme)}</span>
        </h2>
      </div>
    </div>

    <p class="wuxing-panel__imagery">${esc(element.imagery)}</p>

    <dl class="wuxing-panel__facts">
      <div><dt>传统色类</dt><dd>${esc(element.traditionalColorCategory)}</dd></div>
      <div><dt>传统方位</dt><dd>${esc(element.direction)}</dd></div>
      <div><dt>时令配属</dt><dd>${esc(element.seasonAssociations.join(" / "))}</dd></div>
      <div><dt>编辑策划主题</dt><dd><strong>${esc(element.editorialTheme)}</strong></dd></div>
    </dl>

    <div class="wuxing-panel__block">
      <h3>可以怎么做</h3>
      <ul class="wuxing-panel__examples">
        ${element.dailyExamples.map((example) => `<li>${esc(example)}</li>`).join("")}
      </ul>
    </div>

    <div class="wuxing-panel__block">
      <h3>说明</h3>
      <p class="wuxing-panel__disclaimer">
        “${esc(element.editorialTheme)}”是本产品原创的浏览主题，用于把相关教育内容组织在一起。
        它不是古籍原文、不是五行标准运动处方，也不代表已证实的健康作用。
      </p>
    </div>

    <div class="wuxing-panel__tags">
      ${element.relatedTags
        .map(
          (tag) =>
            `<a class="chip chip--quiet"
                href="library.html?tab=articles&culture=wuxing&q=${encodeURIComponent(tag)}">${esc(tag)}</a>`,
        )
        .join("")}
    </div>

    <div class="wuxing-panel__links">
      ${
        relatedArticles[0]
          ? `<a class="inline-link" href="article.html?id=${attr(relatedArticles[0].id)}">
               阅读：${esc(relatedArticles[0].title)}${icon("ArrowRight", 14)}
             </a>`
          : ""
      }
      ${
        relatedExercises[0]
          ? `<a class="inline-link" href="exercise.html?id=${attr(relatedExercises[0].id)}">
               练习：${esc(relatedExercises[0].title)}${icon("ArrowRight", 14)}
             </a>`
          : ""
      }
    </div>`;
}

function equivalentMarkup() {
  if (state.mode === "relation") {
    const edges = relationEdges.filter((edge) => edge.type === state.relation);
    return `<ol>
      ${edges
        .map((edge) => {
          const from = wuxingElements.find((item) => item.id === edge.from);
          const to = wuxingElements.find((item) => item.id === edge.to);
          return `
            <li>
              <span class="wuxing-equivalent__pair">
                <span style="color: var(${attr(from ? from.uiInk : "--ink")})">${esc(from ? from.name : "")}</span>
                <span class="wuxing-equivalent__arrow" aria-hidden="true">${
                  state.relation === "generates" ? "生" : "克"
                }</span>
                <span style="color: var(${attr(to ? to.uiInk : "--ink")})">${esc(to ? to.name : "")}</span>
              </span>
              <span class="wuxing-equivalent__reading">${esc(edge.reading)}</span>
            </li>`;
        })
        .join("")}
    </ol>`;
  }

  return `<ol>
    ${wuxingElements
      .map(
        (element) => `
      <li>
        <span class="wuxing-equivalent__pair">
          <span style="color: var(${attr(element.uiInk)})">${esc(element.name)}</span>
          <span class="wuxing-equivalent__arrow" aria-hidden="true">·</span>
          <span>${esc(element.direction)}</span>
        </span>
        <span class="wuxing-equivalent__reading">色类 ${esc(element.traditionalColorCategory)}</span>
      </li>`,
      )
      .join("")}
  </ol>`;
}

function organMarkup() {
  return `
    <div class="wuxing-organ">
      <button type="button" class="wuxing-organ__toggle" data-organ-toggle aria-expanded="false">
        <span>${icon("ShieldAlert", 16)}展开传统医学配属说明</span>
        ${icon("ChevronDown", 16)}
      </button>
      <div class="wuxing-organ__body" data-organ-body hidden>
        <div class="wuxing-organ__grid">
          ${wuxingElements
            .map(
              (element) => `
            <div class="wuxing-organ__item">
              <h3>
                <span style="color: var(${attr(element.uiInk)})">${esc(element.name)}</span>
                <span aria-hidden="true">—</span>
                ${esc(element.organPairing.organ)}
              </h3>
              <p>${esc(element.organPairing.note)}</p>
            </div>`,
            )
            .join("")}
        </div>
        <p class="culture-fineprint">
          传统脏腑理论与现代器官结构不是同一套概念，本站不把二者直接等同，也不设置脏腑强弱数值、疗效曲线或五行体质雷达图。
        </p>
      </div>
    </div>`;
}

function preferenceMarkup() {
  return `
    <div class="wuxing-preference">
      ${wuxingElements
        .map(
          (element) => `
        <button
          type="button"
          class="wuxing-preference__item"
          data-preference="${attr(element.id)}"
          aria-pressed="false"
          style="--pref-accent: var(${attr(element.uiAccent)}); --pref-ink: var(${attr(element.uiInk)})"
        >
          <span class="wuxing-preference__theme">${esc(element.editorialTheme)}</span>
          <span class="wuxing-preference__name">${esc(element.name)} · ${esc(element.traditionalColorCategory)}</span>
        </button>`,
        )
        .join("")}
    </div>
    <div class="wuxing-preference__result">
      <div data-preference-result aria-live="polite"></div>
      <div class="wuxing-preference__links">
        <a class="btn btn--primary btn--sm" href="exercises.html?culture=wuxing">
          打开相关练习${icon("ArrowRight", 14)}
        </a>
        <a class="btn btn--secondary btn--sm" href="library.html?tab=articles&culture=wuxing">
          打开相关文章
        </a>
      </div>
    </div>`;
}

function sourcesMarkup() {
  const element = selected();
  const list = sources.filter((source) => element.sourceIds.includes(source.id));

  return `
    <ul class="wuxing-sources">
      ${list
        .map(
          (source) => `
        <li>
          <div class="wuxing-sources__head">
            <strong>${esc(source.title)}</strong>
            <span class="claim-chip__label">${
              source.claimType ? esc(claimTypeLabel[source.claimType]) : "来源"
            }</span>
          </div>
          ${
            source.url
              ? `<a href="${attr(source.url)}" target="_blank" rel="noreferrer">${esc(source.url)}</a>`
              : ""
          }
          <p>${esc(source.note)}</p>
        </li>`,
        )
        .join("")}
    </ul>`;
}

function mount() {
  startPage("culture");
  setTitle("五行知意");

  const preset = query("element");
  if (preset && wuxingElements.some((element) => element.id === preset)) state.selectedId = preset;

  document.getElementById("main").innerHTML = `
    <div class="page wuxing-page">
      <div class="container">
        ${ArchiveNotice({ label: "五行专题" })}

        <header class="wuxing-hero">
          <p class="eyebrow">五行 / FIVE PHASES</p>
          <h1>五行知意</h1>
          <p class="wuxing-hero__lead">
            五行是中国传统思想中认识关系与变化的一种框架。这里用于文化学习与主题浏览——
            五个主题各有传统色类、方位与季节配属，也各有一个本产品原创的编辑策划主题。
          </p>
          <div class="wuxing-hero__meta">
            ${ReviewBadge("文化内容 · 演示")}
            <span>不提供体质测试 · 不判断脏腑强弱 · 不生成健康处方</span>
          </div>
        </header>

        <div class="wuxing-notice" role="note">
          ${icon("Info", 16)}
          <p>
            这个页面里没有任何一项测试会根据你的出生日期、面相、照片或偏好颜色给出结论。
            五行在这里是浏览入口，不是诊断工具。
          </p>
        </div>

        ${stageMarkup()}
        <div class="culture-reading-note">
          <span class="eyebrow">延伸阅读</span>
          <a class="inline-link" href="article.html?id=art-wuxing-reading">读五行：从自然意象到关系框架${icon("ArrowRight", 14)}</a>
          <p>《尚书·洪范》的五行条目、后世配属与当代编辑主题，可以分开来读。</p>
        </div>

        <section class="section section--tight">
          <div data-equivalent-heading></div>
          <div class="wuxing-equivalent" data-equivalent></div>
          <p class="culture-fineprint">
            相克在理论中解释为制约关系，不简单描述为坏事或损伤。本站不把相克画成攻击警报，也不提供“化解”建议。
          </p>
        </section>

        <section class="section section--tight">
          ${SectionHeading({
            index: "02",
            eyebrow: "传统医学配属",
            title: "脏腑配属放在可展开区域",
            description:
              "木—肝、火—心、土—脾、金—肺、水—肾属传统医学理论配属。默认收起，避免被读成个人健康结论。",
          })}
          ${organMarkup()}
        </section>

        <section class="section section--tight">
          ${SectionHeading({
            index: "03",
            eyebrow: "偏好选择",
            title: "你今天想舒展、轻动，还是休息一下？",
            description:
              "这是偏好选择，不是体质测试。练习的选择与剂量仍依据实际目标、适用限制与专业审核，不需要每天集齐五行。",
          })}
          ${preferenceMarkup()}
        </section>

        <section class="section section--tight">
          ${SectionHeading({
            index: "04",
            eyebrow: "来源",
            title: "这一页的传统配属来自哪里",
            description:
              "五色与五方的关联、常见配属与长夏表述分别有对应来源。属理论科普，不是对现代生物医学机制的验证。",
          })}
          <div data-sources></div>
          <div class="wuxing-next">
            <a class="inline-link" href="culture-yinyang.html">继续读：阴阳专题${icon("ArrowUpRight", 14)}</a>
            <a class="inline-link" href="culture-seasons.html">或看四时与节气${icon("ArrowUpRight", 14)}</a>
          </div>
        </section>
      </div>
    </div>`;

  const diagramHost = document.querySelector("[data-diagram]");
  const figureNote = document.querySelector("[data-figure-note]");
  const stagePhoto = document.querySelector("[data-stage-photo]");
  const panel = document.querySelector("[data-panel]");
  const equivalentHost = document.querySelector("[data-equivalent]");
  const equivalentHeading = document.querySelector("[data-equivalent-heading]");
  const sourcesHost = document.querySelector("[data-sources]");
  const organToggle = document.querySelector("[data-organ-toggle]");
  const organBody = document.querySelector("[data-organ-body]");

  function paintStage() {
    const focusedId = diagramHost.contains(document.activeElement)
      ? document.activeElement.closest("[data-wuxing]")?.dataset.wuxing : null;
    diagramHost.innerHTML = wuxingDiagramMarkup({
      mode: state.mode,
      relation: state.relation,
      selectedId: state.selectedId,
      idSuffix: "main",
    });
    if (focusedId) diagramHost.querySelector(`[data-wuxing="${focusedId}"]`)?.focus();
    stagePhoto.innerHTML = wuxingPhotoMarkup(selected(), { sizes: "(max-width: 760px) 88vw, 45vw" });

    figureNote.textContent =
      state.mode === "relation"
        ? "点击任一主题查看解释。关系图不自动播放，也不做追光动画。"
        : "方位按页面上北下南、左西右东排列：水北、火南、木东、金西、土居中。这是方位配属图，与圆环图的空间含义不同。";

    document.querySelectorAll("[data-mode]").forEach((button) => {
      const isActive = button.dataset.mode === state.mode;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    const relationGroup = document.querySelector(".wuxing-stage__relation");
    relationGroup.classList.toggle("is-disabled", state.mode === "direction");
    relationGroup.querySelectorAll("[data-relation]").forEach((button) => {
      const isActive = button.dataset.relation === state.relation;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
      button.disabled = state.mode === "direction";
    });
  }

  function paintPanel() {
    panel.innerHTML = panelMarkup();
    panel.dataset.element = state.selectedId;
  }

  function paintEquivalent() {
    equivalentHeading.innerHTML = SectionHeading({
      index: "01",
      eyebrow: "文字等效内容",
      title: state.mode === "relation" ? `${RELATION_LABEL[state.relation]}的五组关系` : "五个方位配属",
      description:
        state.mode === "relation"
          ? RELATION_INTRO[state.relation]
          : "方位配属是传统空间观念的转述：水北、火南、木东、金西、土居中。它不表示地理方位，也不表示身体部位的强弱。",
    });
    equivalentHost.innerHTML = equivalentMarkup();
  }

  function paintPreferences() {
    document.querySelectorAll("[data-preference]").forEach((button) => {
      const isActive = button.dataset.preference === state.selectedId;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    const element = selected();
    document.querySelector("[data-preference-result]").innerHTML = `
      <p>
        你选择了「<strong>${esc(element.editorialTheme)}</strong>」。以下是与之相关的教育内容，
        不是根据你的五行给出的建议。
      </p>`;
  }

  function paint() {
    paintStage();
    paintPanel();
    paintEquivalent();
    paintPreferences();
    sourcesHost.innerHTML = sourcesMarkup();
  }

  bindWuxingDiagram(diagramHost, (id) => {
    if (state.selectedId === id) return;
    state.selectedId = id;
    paint();
  });

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      paint();
    });
  });

  document.querySelectorAll("[data-relation]").forEach((button) => {
    button.addEventListener("click", () => {
      state.relation = button.dataset.relation;
      paint();
    });
  });

  document.querySelector("[data-preference]").closest(".wuxing-preference").addEventListener("click", (event) => {
    const button = event.target.closest("[data-preference]");
    if (!button) return;
    state.selectedId = button.dataset.preference;
    paint();
  });

  organToggle.addEventListener("click", () => {
    state.organOpen = !state.organOpen;
    organToggle.setAttribute("aria-expanded", String(state.organOpen));
    organBody.hidden = !state.organOpen;
    organToggle.querySelector("svg:last-of-type").classList.toggle("is-open", state.organOpen);
  });

  paint();
}

mount();

  __M["pages/culture-wuxing"] = {};
})();
