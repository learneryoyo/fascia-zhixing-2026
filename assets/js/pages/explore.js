/* pages/explore —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage } = __M["page"];
  const { icon } = __M["icons"];
  const { bodyMapMarkup, bindBodyMap, setBodyMapScale } = __M["components/body-map"];
  const { openSideSheet } = __M["components/dialogs"];
  const { attr, esc } = __M["ui"];
  const { regions, structures, structuresByRegion, structureById } = __M["data/index"];
  const { postureById, postureProfiles } = __M["data/posture"];
  const { lines } = __M["data/lines"];
  const { citationListMarkup } = __M["components/sources"];
  const { articleById } = __M["data/articles"];
  const { exerciseById, exerciseDuration } = __M["data/exercises"];
  const { sources } = __M["data/sources"];

/**
 * Body explorer.
 *
 * Three-column layout: structure navigation, the 3D body stage, and a detail
 * panel. Selection lives in the query string (`?region=&structure=&view=`) so
 * any view can be shared or reloaded.
 */

const VIEW_FOR_STRUCTURE = {
  "st-upper-trap": "back",
  "st-levator": "back",
  "st-cervical-fascia": "back",
  "st-pec-major": "front",
  "st-latissimus": "back",
  "st-thoracolumbar-fascia": "back",
  "st-glute-medius": "back",
  "st-iliopsoas": "front",
  "st-hip-joint": "front",
};

const LAYER_LABEL = { muscle: "肌肉", fascia: "筋膜", bone: "骨骼 / 关节" };

const isRegionId = (value) =>
  value === "shoulder-neck" || value === "chest-back" || value === "hip";

const state = {
  regionId: "shoulder-neck",
  structureId: "",
  view: "front",
  tab: "info",
  query: "",
  layer: "all",
  scale: 1,
  postureId: "",
  chainMode: false,
};

function readUrl() {
  const params = new URLSearchParams(window.location.search);
  const region = params.get("region");
  state.regionId = isRegionId(region) ? region : "shoulder-neck";

  const regionStructures = structuresByRegion(state.regionId);
  const requested = params.get("structure");
  state.structureId =
    requested && regionStructures.some((item) => item.id === requested)
      ? requested
      : (regionStructures[0]?.id ?? "");

  const viewParam = params.get("view");
  state.view =
    viewParam === "back" || viewParam === "front"
      ? viewParam
      : (VIEW_FOR_STRUCTURE[state.structureId] ?? "front");

  const posture = postureById(params.get("posture"));
  if (posture) {
    state.postureId = posture.id;
    state.chainMode = params.get("mode") !== "local";
    state.regionId = posture.regionId;
    const regionStructures = structuresByRegion(state.regionId);
    state.structureId = regionStructures.some((item) => item.id === posture.structureId)
      ? posture.structureId
      : (regionStructures[0]?.id ?? "");
    state.view = posture.view || VIEW_FOR_STRUCTURE[state.structureId] || "back";
    state.tab = "chain";
  }
}

function writeUrl() {
  const params = new URLSearchParams();
  params.set("region", state.regionId);
  if (state.structureId) params.set("structure", state.structureId);
  params.set("view", state.view);
  if (state.postureId) {
    params.set("posture", state.postureId);
    params.set("mode", state.chainMode ? "chain" : "local");
  }
  try {
    history.replaceState(null, "", `${window.location.pathname}?${params}`);
  } catch {
    /* file:// 下浏览器禁止改写地址，忽略即可 */
  }
}

// ---------- markup ----------

const miniList = (items) =>
  items.length
    ? `<ul class="mini-list">${items
        .map(
          ({ href, meta, title }) => `
        <li>
          <a href="${attr(href)}">
            <span class="mini-list__meta">${esc(meta)}</span>
            <span class="mini-list__title">${esc(title)}</span>
            ${icon("ChevronRight", 15)}
          </a>
        </li>`,
        )
        .join("")}</ul>`
    : "";

const activePosture = () => postureById(state.postureId);

const chainForMap = () => {
  const posture = activePosture();
  if (!state.chainMode || !posture) return null;
  return {
    active: true,
    shortRegionId: posture.shortSide.regionId,
    longRegionId: posture.longSide.regionId,
  };
};

function postureChipsMarkup() {
  return `
    <div class="posture-picks" data-posture-list>
      ${postureProfiles
        .map(
          (item) => `
        <button type="button" class="chip${item.id === state.postureId ? " chip--active" : ""}" data-posture="${attr(item.id)}" aria-pressed="${item.id === state.postureId}">
          ${esc(item.shortName)}
        </button>`,
        )
        .join("")}
    </div>`;
}

function chainTabMarkup() {
  const posture = activePosture();
  if (!posture) {
    return `
      <div class="explore-panel__section">
        <p>先在左侧选择一个久坐场景。张力链只说明两端可能怎样一起工作，不给体态打分。</p>
        ${postureChipsMarkup()}
      </div>`;
  }
  return `
    <div class="explore-panel__section chain-copy">
      <p>${esc(posture.observation)}</p>
      <p class="muted">候选经线（教学假设）：${posture.lineIds.map((id) => {
        const line = lines.find((item) => item.id === id);
        return line
          ? `<a class="inline-link" href="lines.html?line=${attr(id)}">${esc(line.name)}</a>`
          : `<span>经线资料待补充（${esc(id)}）</span>`;
      }).join("、")}。模型只有肩颈、胸背、髋部三个学习区，不能显示左右高低。</p>
      <div class="chain-pair">
        <div>
          <span class="chain-pair__tag chain-pair__tag--long">常见酸痛侧</span>
          <strong>${esc(posture.longSide.label)}</strong>
          <p>${esc(posture.longSide.note)}</p>
        </div>
        <div>
          <span class="chain-pair__tag chain-pair__tag--short">可先放松侧</span>
          <strong>${esc(posture.shortSide.label)}</strong>
          <p>${esc(posture.shortSide.note)}</p>
        </div>
      </div>
      <h3>建议顺序</h3>
      <ol class="chain-order">${posture.order.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
      <p>${esc(posture.check)}</p>
      <h3>哪些观察会削弱这个假设</h3>
      <p>${esc(posture.falsifier)}</p>
      ${citationListMarkup(posture.citations)}
      <div class="chain-links">
        ${posture.exerciseIds
          .map((id) => {
            const exercise = exerciseById(id);
            return exercise
              ? `<a class="inline-link" href="exercise.html?id=${attr(id)}">${esc(exercise.title)}${icon("ArrowRight", 14)}</a>`
              : "";
          })
          .join("")}
      </div>
    </div>`;
}

function panelMarkup() {
  const region = regions.find((item) => item.id === state.regionId) ?? regions[0];
  const structure = structureById(state.structureId);
  const regionStructures = structuresByRegion(region.id);

  const relatedArticles = (structure?.articleIds ?? region.articleIds)
    .map(articleById)
    .filter(Boolean);
  const relatedExercises = (structure?.exerciseIds ?? region.exerciseIds)
    .map(exerciseById)
    .filter(Boolean);
  const relatedSources = sources.filter((source) => structure?.sourceIds.includes(source.id));

  const title = structure?.name ?? region.name;

  const tabs = [
    { id: "info", label: "认识结构" },
    { id: "chain", label: "张力链" },
    { id: "articles", label: "相关知识", count: relatedArticles.length },
    { id: "exercises", label: "练习", count: relatedExercises.length },
  ];

  const body = {
    info: `
      <div class="explore-panel__section">
        <p>${esc(structure?.summary ?? region.intro ?? region.summary)}</p>
        ${
          structure
            ? `
          <dl class="fact-list">
            <div><dt>主要功能</dt><dd>${esc(structure.function)}</dd></div>
            <div><dt>常见感受</dt><dd>${esc(structure.commonFeel)}</dd></div>
          </dl>
          <div class="explore-panel__subhead">
            <h3>同区域结构</h3><span>${regionStructures.length} 个</span>
          </div>
          <div class="structure-chips">
            ${regionStructures
              .map(
                (item) => `
              <button type="button" class="chip${
                item.id === structure.id ? " chip--active" : ""
              }" data-chip-structure="${attr(item.id)}">${esc(item.name)}</button>`,
              )
              .join("")}
          </div>
          <div class="explore-panel__sources">
            <div class="explore-panel__source-status">
              ${icon("ShieldCheck", 15)}<span>来源待核验 · ${relatedSources.length} 条书目</span>
            </div>
            <p>当前仅登记书目元数据，页码与引用范围待对照原书。三维模型用于结构学习，不用于个体诊断。</p>
          </div>`
            : `<p>${esc(region.summary)}</p>`
        }
      </div>`,
    articles: `
      <div class="explore-panel__section">
        ${
          relatedArticles.length
            ? miniList(
                relatedArticles.map((article) => ({
                  href: `article.html?id=${article.id}`,
                  meta: `${article.type} · 约 ${article.readingMinutes} 分钟`,
                  title: article.title,
                })),
              )
            : `<p class="muted">这个结构暂时没有关联文章。</p>`
        }
      </div>`,
    exercises: `
      <div class="explore-panel__section">
        ${
          relatedExercises.length
            ? miniList(
                relatedExercises.map((exercise) => ({
                  href: `exercise.html?id=${exercise.id}`,
                  meta: `约 ${exerciseDuration(exercise)} 分钟 · ${exercise.equipment.join(" / ")}`,
                  title: exercise.title,
                })),
              )
            : `<p class="muted">这个结构暂时没有关联练习。</p>`
        }
      </div>`,
    chain: chainTabMarkup(),
  };

  return `
    <div class="explore-panel">
      <div class="explore-panel__head">
        <div class="explore-panel__region">
          <span class="explore-panel__swatch" style="background:${attr(region.color)}" aria-hidden="true"></span>
          ${esc(region.name)}
          <span class="explore-panel__layer">${
            structure ? esc(LAYER_LABEL[structure.layer]) : "区域总览"
          }</span>
        </div>
        <h2>${esc(title)}</h2>
        <p class="explore-panel__latin">${esc(structure?.latin ?? "Region overview")}</p>
        <span class="review-badge">${icon("ShieldCheck", 13)}演示内容 · 待审核</span>
      </div>

      <div class="tabs" role="tablist" aria-label="${attr(title)}的信息">
        ${tabs
          .map(
            (tab) => `
          <button type="button" role="tab" data-panel-tab="${attr(tab.id)}"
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

      <div class="explore-panel__body">${body[state.tab] ?? body.info}</div>

      <div class="explore-panel__foot">
        <a class="inline-link" href="library.html?tab=articles&region=${attr(region.id)}">
          在知识库中查看${esc(region.name)}${icon("ArrowRight", 14)}
        </a>
      </div>
    </div>`;
}

function sidebarMarkup() {
  const region = regions.find((item) => item.id === state.regionId) ?? regions[0];
  const regionStructures = structuresByRegion(region.id);
  const term = state.query.trim().toLowerCase();

  const filtered = term
    ? structures.filter(
        (item) =>
          item.name.toLowerCase().includes(term) ||
          item.latin.toLowerCase().includes(term) ||
          item.summary.toLowerCase().includes(term),
      )
    : regionStructures.filter((item) => state.layer === "all" || item.layer === state.layer);

  return `
    <aside class="explore-sidebar" aria-label="结构导航">
      <div class="explore-sidebar__search">
        <label class="search-field">
          ${icon("Search", 16)}
          <input type="search" data-structure-query value="${attr(state.query)}"
                 placeholder="搜索结构名称" aria-label="搜索结构名称" />
        </label>
        ${
          state.query
            ? `<button type="button" class="chip chip--clear" data-clear-query>清除搜索</button>`
            : ""
        }
      </div>

      <div class="explore-sidebar__group">
        <div class="explore-sidebar__heading">
          <span>久坐场景</span><span class="mono">${postureProfiles.length}</span>
        </div>
        ${postureChipsMarkup()}
      </div>

      <div class="explore-sidebar__group">
        <div class="explore-sidebar__heading">
          <span>部位</span><span class="mono">${regions.length}</span>
        </div>
        ${regions
          .map((item) => {
            const active = item.id === state.regionId;
            return `
            <div class="explore-region${active ? " is-active" : ""}">
              <button type="button" class="explore-region__button" data-sidebar-region="${attr(item.id)}"
                      aria-expanded="${active}" aria-pressed="${active}">
                <span class="region-dot" style="background:${attr(item.color)}" aria-hidden="true"></span>
                <span>${esc(item.name)}</span>
                <span class="mono">${item.structureIds.length}</span>
              </button>
              ${
                active && !state.query
                  ? `<div class="explore-region__structures">
                      ${regionStructures
                        .map(
                          (structure) => `
                        <button type="button" class="structure-link${
                          structure.id === state.structureId ? " is-active" : ""
                        }" data-sidebar-structure="${attr(structure.id)}"
                           ${structure.id === state.structureId ? 'aria-current="true"' : ""}>
                          <span>${esc(structure.name)}</span>
                          <span>${esc(LAYER_LABEL[structure.layer].split(" / ")[0])}</span>
                        </button>`,
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      </div>

      ${
        !state.query
          ? `<div class="explore-sidebar__group">
              <div class="explore-sidebar__heading">
                <span>${icon("Layers", 13)} 结构层</span>
              </div>
              <div class="layer-chips">
                ${["all", "muscle", "fascia", "bone"]
                  .map(
                    (item) => `
                  <button type="button" class="chip${
                    state.layer === item ? " chip--active" : ""
                  }" data-layer="${item}" aria-pressed="${state.layer === item}">
                    ${item === "all" ? "全部" : esc(LAYER_LABEL[item])}
                  </button>`,
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }

      <div class="explore-sidebar__group">
        <div class="explore-sidebar__heading">
          <span>${icon("SquareStack", 13)} 搜索结果</span>
          <span class="mono">${filtered.length}</span>
        </div>
        ${
          filtered.length === 0
            ? `<p class="explore-sidebar__empty">没有匹配的结构。可清除搜索或切换部位。</p>`
            : `<div class="search-structure-list">
                ${filtered
                  .map(
                    (item) => `
                  <button type="button" class="structure-link${
                    item.id === state.structureId ? " is-active" : ""
                  }" data-sidebar-structure="${attr(item.id)}">
                    <span>${esc(item.name)}${
                      state.query
                        ? `<span class="structure-link__region">${
                            regions.find((regionItem) => regionItem.id === item.regionId)?.name ?? ""
                          }</span>`
                        : ""
                    }</span>
                    <span>${esc(LAYER_LABEL[item.layer].split(" / ")[0])}</span>
                  </button>`,
                  )
                  .join("")}
              </div>`
        }
      </div>

      <div class="explore-sidebar__note">
        ${icon("ShieldCheck", 15)}
        <p>选择部位可刷新、分享。链接中的 region 与 structure 参数会保留定位。</p>
      </div>
    </aside>`;
}

function chainLegendMarkup() {
  const posture = activePosture();
  if (!state.chainMode || !posture) return "";
  return `
    <div class="chain-legend">
      <span><i class="chain-legend__long"></i>${esc(posture.longSide.label)} · 常见酸痛</span>
      <span><i class="chain-legend__short"></i>${esc(posture.shortSide.label)} · 可先放松</span>
    </div>`;
}

function stageMarkup() {
  const region = regions.find((item) => item.id === state.regionId) ?? regions[0];
  return `
    <section class="explore-stage" aria-label="人体结构示意舞台">
      <div class="explore-stage__bar">
        <div class="explore-stage__title">
          <span class="mono">STAGE / 3D</span>
          <strong>${esc(region.name)}</strong>
        </div>
        <div class="explore-stage__tools">
          <div class="segmented" role="group" aria-label="选择视角">
            <button type="button" data-view="front" class="${
              state.view === "front" ? "is-active" : ""
            }" aria-pressed="${state.view === "front"}">正面</button>
            <button type="button" data-view="back" class="${
              state.view === "back" ? "is-active" : ""
            }" aria-pressed="${state.view === "back"}">背面</button>
          </div>
          <div class="segmented" role="group" aria-label="选择着色方式">
            <button type="button" data-chain-mode="local" class="${
              state.chainMode ? "" : "is-active"
            }" aria-pressed="${!state.chainMode}">局部结构</button>
            <button type="button" data-chain-mode="chain" class="${
              state.chainMode ? "is-active" : ""
            }" aria-pressed="${state.chainMode}" ${state.postureId ? "" : "disabled"}>张力链</button>
          </div>
          <div class="zoom-group" role="group" aria-label="缩放示意">
            <button type="button" class="icon-btn icon-btn--dark" data-zoom="out"
                    aria-label="缩小示意" ${state.scale <= 0.6 ? "disabled" : ""}>
              ${icon("Minus", 16)}
            </button>
            <span class="zoom-value" data-zoom-value>${Math.round(state.scale * 100)}%</span>
            <button type="button" class="icon-btn icon-btn--dark" data-zoom="in"
                    aria-label="放大示意" ${state.scale >= 3 ? "disabled" : ""}>
              ${icon("Plus", 16)}
            </button>
            <button type="button" class="icon-btn icon-btn--dark" data-zoom="reset" aria-label="重置缩放">
              ${icon("RotateCcw", 15)}
            </button>
          </div>
        </div>
      </div>

      <div class="explore-stage__canvas" data-stage-canvas>
        ${bodyMapMarkup({
          selectedRegionId: state.regionId,
          selectedStructureId: state.structureId,
          view: state.view,
          scale: state.scale,
          slot: "explore",
          tensionChain: chainForMap(),
        })}
        ${chainLegendMarkup()}
        <span class="explore-stage__hint">
          左右拖动绕中心轴旋转，上下拖动移动模型，滚轮缩放。Shift 或右键拖动可自由平移。
        </span>
      </div>

      <div class="explore-stage__foot">
        <span>BodyVista 三维肌肉模型 · 区域着色用于学习分组 · 非临床用途</span>
        <span class="mono" data-stage-scale>SCALE ${Math.round(state.scale * 100)}%</span>
      </div>
    </section>`;
}

function mobilePickerMarkup() {
  const regionStructures = structuresByRegion(state.regionId);
  return `
    <div class="container explore-mobile-picker">
      <div class="explore-mobile-picker__regions" role="group" aria-label="选择久坐场景">
        ${postureChipsMarkup()}
      </div>
      <div class="explore-mobile-picker__regions" role="group" aria-label="选择身体区域">
        ${regions
          .map(
            (item) => `
          <button type="button" class="chip${
            item.id === state.regionId ? " chip--active" : ""
          }" data-picker-region="${attr(item.id)}" aria-pressed="${item.id === state.regionId}">
            <span class="region-dot" style="background:${attr(item.color)}" aria-hidden="true"></span>
            ${esc(item.name)}
          </button>`,
          )
          .join("")}
      </div>
      <label class="field">
        <span class="field__label">选择结构</span>
        <select class="select" data-picker-structure>
          ${regionStructures
            .map(
              (item) => `
            <option value="${attr(item.id)}" ${item.id === state.structureId ? "selected" : ""}>
              ${esc(item.name)}
            </option>`,
            )
            .join("")}
        </select>
      </label>
    </div>`;
}

// ---------- mount ----------

function mount() {
  startPage("explore");
  readUrl();

  const main = document.getElementById("main");

  const paint = () => {
    const region = regions.find((item) => item.id === state.regionId) ?? regions[0];
    const regionStructures = structuresByRegion(region.id);
    const term = state.query.trim().toLowerCase();
    const filtered = term
      ? structures.filter(
          (item) =>
            item.name.toLowerCase().includes(term) ||
            item.latin.toLowerCase().includes(term) ||
            item.summary.toLowerCase().includes(term),
        )
      : null;

    // full page render keeps the three columns in sync
    main.innerHTML = `
      <div class="explore-page">
        <div class="container explore-page__head">
          <div>
            <span class="eyebrow">BODY EXPLORER / 立体示意</span>
            <h1>探索身体</h1>
            <p>选择一个久坐场景或身体区域。张力链用两种颜色表示常见酸痛侧和可先放松的一侧，舞台仍是 BodyVista 肌肉模型。</p>
          </div>
          <div class="explore-page__head-note">
            <span class="badge badge--warm">BodyVista · 结构学习</span>
            <span>数据字段已为未来的模型结构 ID 预留映射。</span>
          </div>
        </div>

        ${mobilePickerMarkup()}

        <div class="container explore-layout">
          ${sidebarMarkup()}
          ${stageMarkup()}
          <aside class="explore-aside" aria-label="部位详情">${panelMarkup()}</aside>
        </div>

        <div class="container explore-mobile-detail">
          <details class="explore-mobile-detail__details" open>
            <summary>查看部位详情</summary>
            ${panelMarkup()}
          </details>
        </div>
      </div>`;

    bind();
  };

  function bind() {
    main.querySelectorAll("[data-posture]").forEach((button) => {
      button.addEventListener("click", () => {
        const posture = postureById(button.dataset.posture);
        if (!posture) return;
        state.postureId = posture.id;
        state.chainMode = true;
        state.regionId = posture.regionId;
        state.structureId = posture.structureId;
        state.view = posture.view || VIEW_FOR_STRUCTURE[posture.structureId] || "back";
        state.tab = "chain";
        state.scale = 1;
        writeUrl();
        paint();
      });
    });

    main.querySelectorAll("[data-chain-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        if (!state.postureId) return;
        state.chainMode = button.dataset.chainMode === "chain";
        if (state.chainMode) state.tab = "chain";
        writeUrl();
        paint();
      });
    });

    // region selection
    main.querySelectorAll("[data-sidebar-region], [data-picker-region]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.sidebarRegion || button.dataset.pickerRegion;
        state.regionId = id;
        const next = regions.find((item) => item.id === id);
        state.structureId = next?.structureIds[0] ?? "";
        state.view = VIEW_FOR_STRUCTURE[state.structureId] ?? "front";
        state.postureId = "";
        state.chainMode = false;
        if (state.tab === "chain") state.tab = "info";
        state.scale = 1;
        writeUrl();
        paint();
      });
    });

    // structure selection
    main.querySelectorAll("[data-sidebar-structure], [data-chip-structure]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.sidebarStructure || button.dataset.chipStructure;
        const target = structureById(id);
        if (!target) return;
        state.structureId = id;
        state.regionId = target.regionId;
        state.view = VIEW_FOR_STRUCTURE[id] ?? state.view;
        writeUrl();
        paint();
      });
    });

    // layer chips
    main.querySelectorAll("[data-layer]").forEach((button) => {
      button.addEventListener("click", () => {
        state.layer = button.dataset.layer;
        paint();
      });
    });

    // structure search
    const searchInput = main.querySelector("[data-structure-query]");
    searchInput?.addEventListener("input", () => {
      state.query = searchInput.value;
      // keep focus while re-rendering the list only
      const listHost = main.querySelector(".explore-sidebar");
      const scrollTop = listHost?.scrollTop ?? 0;
      paint();
      const next = main.querySelector("[data-structure-query]");
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });
    main.querySelector("[data-clear-query]")?.addEventListener("click", () => {
      state.query = "";
      paint();
      main.querySelector("[data-structure-query]")?.focus();
    });

    // view toggle
    main.querySelectorAll("[data-view]").forEach((button) => {
      button.addEventListener("click", () => {
        state.view = button.dataset.view;
        writeUrl();
        paint();
      });
    });

    // zoom
    main.querySelectorAll("[data-zoom]").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.zoom;
        const scale = state.scale * (mode === 'in' ? 1.2 : 1 / 1.2);
        setBodyMapScale(main.querySelector('[data-stage-canvas]'), scale, mode === 'reset');
      });
    });

    // panel tabs
    const tablist = main.querySelector(".explore-panel .tabs");
    tablist?.querySelectorAll("[data-panel-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.tab = button.dataset.panelTab;
        paint();
      });
    });
    tablist?.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      const tabs = ["info", "chain", "articles", "exercises"];
      const index = tabs.indexOf(state.tab);
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      event.preventDefault();
      state.tab = tabs[next];
      paint();
      main.querySelectorAll("[data-panel-tab]")[next]?.focus();
    });

    // body map
    const canvas = main.querySelector("[data-stage-canvas]");
    bindBodyMap(canvas, {
      onScaleChange: (scale) => {
        state.scale = scale;
        main.querySelector('[data-zoom-value]').textContent = `${Math.round(scale * 100)}%`;
        main.querySelector('[data-stage-scale]').textContent = `SCALE ${Math.round(scale * 100)}%`;
        main.querySelector('[data-zoom="in"]').disabled = scale >= 3;
        main.querySelector('[data-zoom="out"]').disabled = scale <= .6;
      },
      onSelectRegion: (id) => {
        state.regionId = id;
        const next = regions.find((item) => item.id === id);
        state.structureId = next?.structureIds[0] ?? "";
        state.view = VIEW_FOR_STRUCTURE[state.structureId] ?? "front";
        state.postureId = "";
        state.chainMode = false;
        if (state.tab === "chain") state.tab = "info";
        writeUrl();
        paint();
      },
      onSelectStructure: (id) => {
        const target = structureById(id);
        if (!target) return;
        state.structureId = id;
        state.view = VIEW_FOR_STRUCTURE[id] ?? state.view;
        writeUrl();
        paint();
      },
    });
  }

  paint();
  document.title = "身体探索 · 筋膜知行";
}

mount();

  __M["pages/explore"] = {};
})();
