/* pages/exercises —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage } = __M["page"];
  const { icon } = __M["icons"];
  const { exerciseCardMarkup } = __M["components/cards"];
  const { openSideSheet } = __M["components/dialogs"];
  const { attr, esc } = __M["ui"];
  const { ALL_EQUIPMENT, ALL_GOALS, cultureTags, regions, exercises } = __M["data/index"];
  const { searchExercises } = __M["services/search"];
  const { bookmarkService } = __M["services/storage"];

/**
 * Exercise catalogue.
 *
 * Filterable grid of exercises. Filters live in the query string; the same
 * panel renders inline on desktop and inside a side sheet on mobile.
 */

const DURATION_OPTIONS = [
  { value: "", label: "全部时长" },
  { value: "5", label: "5 分钟以内" },
  { value: "10", label: "10 分钟以内" },
  { value: "15", label: "15 分钟以内" },
];

const FILTER_KEYS = ["region", "goal", "duration", "equipment", "culture"];

const state = {
  region: "",
  goal: "",
  duration: "",
  equipment: "",
  culture: "",
};

function readUrl() {
  const params = new URLSearchParams(window.location.search);
  state.region = params.get("region") ?? "";
  state.goal = params.get("goal") ?? "";
  state.duration = params.get("duration") ?? "";
  state.equipment = params.get("equipment") ?? "";
  state.culture = params.get("culture") ?? "";
}

function writeUrl() {
  const params = new URLSearchParams();
  FILTER_KEYS.forEach((key) => {
    if (state[key]) params.set(key, state[key]);
  });
  const qs = params.toString();
  try {
    history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  } catch {
    /* file:// 下浏览器禁止改写地址，忽略即可 */
  }
}

const activeCount = () => FILTER_KEYS.filter((key) => state[key]).length;

const filterGroup = (title, key, options) => `
  <fieldset class="filter-group">
    <legend>${esc(title)}</legend>
    <div class="filter-group__options">
      ${options
        .map(
          (option) => `
        <button type="button" class="filter-option${
          state[key] === option.value ? " is-active" : ""
        }" data-filter="${attr(key)}" data-filter-value="${attr(option.value)}"
          aria-pressed="${state[key] === option.value}">
          ${esc(option.label)}${
            state[key] === option.value
              ? '<span class="filter-option__mark" aria-hidden="true"></span>'
              : ""
          }
        </button>`,
        )
        .join("")}
    </div>
  </fieldset>`;

function filterPanelMarkup() {
  return `
    <div class="filter-panel">
      ${filterGroup("身体部位", "region", [
        { value: "", label: "全部部位" },
        ...regions.map((r) => ({ value: r.id, label: r.name })),
      ])}
      ${filterGroup("练习目标", "goal", [
        { value: "", label: "全部目标" },
        ...ALL_GOALS.map((g) => ({ value: g, label: g })),
      ])}
      ${filterGroup("可用时长", "duration", DURATION_OPTIONS)}
      ${filterGroup("文化标签", "culture", [
        { value: "", label: "全部标签" },
        ...cultureTags.map((tag) => ({ value: tag.id.replace("tag-", ""), label: tag.label })),
      ])}
      ${filterGroup("器材", "equipment", [
        { value: "", label: "全部器材" },
        ...ALL_EQUIPMENT.map((e) => ({ value: e, label: e })),
      ])}
      <button type="button" class="btn btn--secondary btn--block btn--sm" data-clear-all>
        ${icon("RotateCcw", 14)}重置筛选
      </button>
    </div>`;
}

const results = () =>
  searchExercises(exercises, {
    regionId: state.region,
    goal: state.goal,
    duration: state.duration,
    equipment: state.equipment,
    cultureTag: state.culture,
  });

function chipsMarkup() {
  const chips = [
    state.region
      ? { key: "region", label: regions.find((r) => r.id === state.region)?.name ?? state.region }
      : null,
    state.goal ? { key: "goal", label: state.goal } : null,
    state.duration
      ? {
          key: "duration",
          label: DURATION_OPTIONS.find((item) => item.value === state.duration)?.label ?? state.duration,
        }
      : null,
    state.equipment ? { key: "equipment", label: state.equipment } : null,
  ].filter(Boolean);

  if (!chips.length) return "";

  return `
    <div class="active-filters">
      ${chips
        .map(
          (chip) => `
        <button type="button" class="chip chip--active" data-remove-filter="${attr(chip.key)}">
          ${esc(chip.label)}${icon("X", 13)}
        </button>`,
        )
        .join("")}
      <button type="button" class="chip chip--clear" data-clear-all>清除全部</button>
    </div>`;
}

// ---------- mount ----------

function mount() {
  startPage("exercises");
  readUrl();

  const main = document.getElementById("main");

  const paint = () => {
    const items = results();
    const count = activeCount();

    main.innerHTML = `
      <div class="page exercises-page">
        <div class="container">
          <div class="page-head">
            <div class="page-head__title">
              <span class="eyebrow">PRACTICE / 找到适合今天的练习</span>
              <h1>找到适合今天的练习</h1>
              <p>
                先看部位、目标、时长与器材，再决定是否开始。卡片分别标注 AI 姿势参考或步骤示意，点开后阅读完整动作说明。
              </p>
            </div>
            <span class="review-badge">${icon("ShieldCheck", 13)}演示内容 · 待专业审核</span>
          </div>

          <div class="exercise-toolbar">
            <div class="exercise-toolbar__summary">
              <span class="exercise-toolbar__count">${items.length} 个练习</span>
              <span class="muted">${count > 0 ? `已应用 ${count} 个条件` : "全部演示练习"}</span>
            </div>
            <button type="button" class="btn btn--secondary btn--sm filter-open" data-open-drawer>
              ${icon("SlidersHorizontal", 15)} 筛选${count > 0 ? ` · ${count}` : ""}
            </button>
          </div>

          <div class="exercises-layout">
            <aside class="library-filters exercises-filters" aria-label="练习筛选">
              <div class="library-filters__head">
                <span>${icon("Filter", 15)} 筛选练习</span>
                ${count > 0 ? '<button type="button" class="text-btn" data-clear-all>清除</button>' : ""}
              </div>
              ${filterPanelMarkup()}
            </aside>

            <section aria-label="练习结果">
              ${chipsMarkup()}

              ${
                items.length
                  ? `<div class="exercise-grid">
                      ${items
                        .map((exercise) =>
                          exerciseCardMarkup(exercise, bookmarkService.hasExercise(exercise.id)),
                        )
                        .join("")}
                    </div>`
                  : `<div class="empty-state">
                      <div class="empty-state__icon" aria-hidden="true">${icon("AlertCircle", 22)}</div>
                      <h3>没有匹配的练习</h3>
                      <p>可以放宽时长或器材条件，或清除全部筛选查看所有演示练习。</p>
                      <div class="empty-state__action">
                        <button type="button" class="btn btn--primary" data-clear-all>清除全部条件</button>
                      </div>
                    </div>`
              }

              <div class="exercise-footnote">
                <div class="demo-notice demo-notice--compact">
                  ${icon("Info", 16)}
                  <p>原型中的知识与练习均为<strong>演示内容，待专业审核</strong>。不用于诊断，也不承诺疗效。</p>
                </div>
                <p class="muted">示例标题仅用于演示主题，不表达已验证疗效。所有动作与剂量待专业审核。</p>
              </div>
            </section>
          </div>
        </div>
      </div>`;

    bind();
  };

  function bind() {
    const clearAll = () => {
      FILTER_KEYS.forEach((key) => {
        state[key] = "";
      });
      writeUrl();
      paint();
    };

    main.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state[button.dataset.filter] = button.dataset.filterValue;
        writeUrl();
        paint();
      });
    });

    main.querySelectorAll("[data-remove-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state[button.dataset.removeFilter] = "";
        writeUrl();
        paint();
      });
    });

    main.querySelectorAll("[data-clear-all]").forEach((button) => {
      button.addEventListener("click", clearAll);
    });

    // bookmark
    main.querySelectorAll("[data-bookmark]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        const id = button.dataset.bookmark;
        const active = bookmarkService.toggleExercise(id);
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
        const title = exercises.find((item) => item.id === id)?.title ?? "";
        button.setAttribute("aria-label", `${active ? "取消收藏" : "收藏"}${title}`);
      });
    });

    // mobile drawer
    main.querySelector("[data-open-drawer]")?.addEventListener("click", () => {
      const sheet = openSideSheet({
        title: "筛选练习",
        description: "条件会实时更新结果，关闭后仍保留。",
        body: filterPanelMarkup(),
        footer: `<div class="side-sheet__actions">
          <button type="button" class="btn btn--secondary" data-sheet-reset>重置</button>
          <button type="button" class="btn btn--primary" data-sheet-done>查看 ${results().length} 个练习</button>
        </div>`,
      });

      const panel = document.querySelector(".side-sheet");
      panel?.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
          state[button.dataset.filter] = button.dataset.filterValue;
          writeUrl();
          sheet.close();
          paint();
        });
      });
      panel?.querySelector("[data-sheet-reset]")?.addEventListener("click", () => {
        sheet.close();
        clearAll();
      });
      panel?.querySelector("[data-sheet-done]")?.addEventListener("click", () => sheet.close());
    });
  }

  paint();
}

mount();

  __M["pages/exercises"] = {};
})();
