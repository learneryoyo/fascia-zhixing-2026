/* pages/culture-seasons —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { ArchiveNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { seasonTopics, solarTerms } = __M["data/culture"];

/**
 * Four seasons & solar terms page.
 *
 * Solves a real risk: the 24 solar terms are astronomical facts, while season
 * imagery and five-phase pairings are cultural framing. The page keeps them in
 * separate blocks and refuses to print a specific date without an ephemeris.
 */

const SEASON_ACCENT = {
  春: "var(--wx-mu)",
  夏: "var(--wx-huo)",
  长夏: "var(--wx-tu)",
  秋: "var(--wx-jin-ink)",
  冬: "var(--wx-shui)",
};

const SEASON_ICON = {
  春: "Leaf",
  夏: "Sun",
  长夏: "CalendarDays",
  秋: "Leaf",
  冬: "Snowflake",
};

const accentOf = (season) => SEASON_ACCENT[season] || "var(--primary)";

const state = {
  activeId: seasonTopics[0].id,
  activeTermId: solarTerms[0].id,
};

const currentSeason = () =>
  seasonTopics.find((item) => item.id === state.activeId) || seasonTopics[0];
const currentTerm = () =>
  solarTerms.find((item) => item.id === state.activeTermId) || solarTerms[0];

function heroMarkup() {
  return `
    <header class="seasons-hero">
      <p class="eyebrow">四时 / FOUR SEASONS</p>
      <h1>四时有序</h1>
      <p class="seasons-hero__lead">
        二十四节气来自太阳周年运动，是可以核验的天文与历法安排；季节意象与五行配属属于文化框架。
        这一页把两者分开：先看历法说明，再看文化专题，不按固定农历日期判断，也不把节气变成任务。
      </p>
      <div class="seasons-hero__meta">
        ${ReviewBadge("节气专题 · 演示状态")}
        <span>时区 Asia/Shanghai · 未接入权威历表</span>
      </div>
    </header>`;
}

function statusMarkup() {
  return `
    <div class="seasons-status" role="status">
      ${icon("Info", 16)}
      <div>
        <strong>演示状态说明</strong>
        <p>
          本页未接入权威历表，因此不显示任何年度的具体交节日期与时刻。
          页面只展示节气的名称与太阳黄经，这两项属于可核验定义；需要具体日期时，请查阅香港天文台或中国天文年历等权威历表。
          本站不按固定农历日期推断节气。
        </p>
      </div>
    </div>`;
}

function seasonTabsMarkup() {
  return `
    <div class="seasons-tabs" role="tablist" aria-label="选择季节">
      ${seasonTopics
        .map(
          (item) => `
        <button
          type="button"
          role="tab"
          data-season="${attr(item.id)}"
          aria-selected="false"
          tabindex="-1"
          style="--season-accent: ${attr(accentOf(item.season))}"
        >${icon(SEASON_ICON[item.season] || "Leaf", 16)}<span>${esc(item.name)}</span></button>`,
        )
        .join("")}
    </div>`;
}

function seasonDetailMarkup() {
  const season = currentSeason();
  return `
    <div class="seasons-detail__head">
      <h2>${esc(season.name)}</h2>
      <span class="seasons-detail__range">${esc(season.range)}</span>
    </div>
    <p class="seasons-detail__imagery">${esc(season.imagery)}</p>
    <div class="seasons-detail__note">
      <span class="mono">五行配属</span>
      <p>${esc(season.elementNote)}</p>
    </div>
    ${season.paragraphs
      .map((paragraph) => `<p class="seasons-detail__paragraph">${esc(paragraph)}</p>`)
      .join("")}
    <div class="seasons-detail__foot">
      <span>来源：${season.sourceIds.length} 条文化资料</span>
      <a class="inline-link" href="library.html?q=${encodeURIComponent(season.season)}">
        相关文章${icon("ArrowRight", 14)}
      </a>
    </div>`;
}

function termsOfSeasonMarkup() {
  const season = currentSeason();
  const terms = solarTerms.filter((item) => item.season === season.season);

  return `
    <h3>与「${esc(season.season)}」相关的节气</h3>
    <div class="seasons-terms-of__list">
      ${
        terms.length
          ? terms
              .map(
                (item) => `
            <button type="button" class="chip" data-term="${attr(item.id)}">${esc(item.name)}</button>`,
              )
              .join("")
          : `<p class="muted">长夏在节气系统中没有独立对应的节气段，此处不强行分配。</p>`
      }
    </div>`;
}

function termDetailMarkup() {
  const term = currentTerm();
  return `
    <div class="seasons-term-detail__head">
      <h3>${esc(term.name)}</h3>
      <span class="mono">${esc(term.season)} · 太阳黄经 ${term.longitude}°</span>
    </div>
    <p>${esc(term.note)}</p>
    <dl class="seasons-term-detail__meta">
      <div><dt>年份</dt><dd>未指定（未接入历表）</dd></div>
      <div><dt>时区</dt><dd>Asia/Shanghai</dd></div>
      <div><dt>历法来源</dt><dd>香港天文台 · 二十四节气</dd></div>
      <div><dt>验证状态</dt><dd>演示 · 待接入权威历表</dd></div>
    </dl>`;
}

function boundariesMarkup() {
  const items = [
    {
      title: "不覆盖真实天气",
      body: "“立秋”不等于暑热立即结束。是否增加户外活动，应以当地体感温度与空气质量为准。",
    },
    {
      title: "不覆盖作息",
      body: "考试周、夜班与长途出行的作息差异远大于节气差异。活动安排跟随实际时间，不跟随历法。",
    },
    {
      title: "不覆盖身体反馈",
      body: "当天疲劳、疼痛或睡眠不足，比任何季节标签都更值得优先考虑。感到不适时减少或停止是合理选择。",
    },
    {
      title: "不做剂量推断",
      body: "本站不因某个节气给出“应该练多久”的结论，也不把季节配属写成健康建议。",
    },
  ];

  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "03",
        eyebrow: "使用边界",
        title: "不把节气变成任务",
        description: "首页的时令提示可以关闭，也不强制用户按节气完成练习。",
      })}
      <div class="seasons-boundaries">
        ${items
          .map(
            (item) => `
          <div>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.body)}</p>
          </div>`,
          )
          .join("")}
      </div>
      <div class="seasons-next">
        <a class="inline-link" href="culture-wuxing.html">
          五行专题：土的时令配属${icon("ArrowRight", 14)}
        </a>
        <a class="inline-link" href="culture-daoyin.html">
          传统导引：四季都可练习的版本${icon("ArrowRight", 14)}
        </a>
      </div>
    </section>`;
}

function mount() {
  startPage("culture");
  setTitle("四时与节气");

  document.getElementById("main").innerHTML = `
    <div class="page seasons-page">
      <div class="container">
        ${ArchiveNotice({ label: "四时与节气" })}

        ${heroMarkup()}
        ${statusMarkup()}

        <section class="section section--tight">
          ${SectionHeading({
            index: "01",
            eyebrow: "四季浏览",
            title: "季节是文化框架，不是身体结论",
            description:
              "文化季节标签不覆盖用户当地天气、学习作息和个人身体反馈。不因“冬属水”就自动减少所有人的活动，也不因“夏属火”鼓励冒热运动。",
          })}
          <div class="seasons-layout">
            ${seasonTabsMarkup()}
            <article class="seasons-detail" aria-live="polite" data-season-detail></article>
          </div>
          <div class="seasons-terms-of" data-terms-of></div>
        </section>

        <section class="section section--tight">
          ${SectionHeading({
            index: "02",
            eyebrow: "二十四节气",
            title: "时间轴：名称与太阳黄经",
            description:
              "节气由太阳黄经每 15° 划分。黄经是可核验的定义，具体交节时刻需要按年查历表。",
          })}
          <div class="seasons-timeline" role="list">
            ${solarTerms
              .map(
                (item) => `
              <button
                type="button"
                role="listitem"
                data-term="${attr(item.id)}"
                class="seasons-term"
                style="--term-accent: ${attr(accentOf(item.season))}"
              >
                <span class="seasons-term__name">${esc(item.name)}</span>
                <span class="seasons-term__longitude">${item.longitude}°</span>
              </button>`,
              )
              .join("")}
          </div>
          <div class="seasons-term-detail" aria-live="polite" data-term-detail></div>
          <p class="culture-fineprint">
            节气故事、植物意象与古籍内容需要出处；本站不使用“古人云”式假引语，也不为植物意象编造文献页码。
          </p>
        </section>

        ${boundariesMarkup()}
      </div>
    </div>`;

  const seasonDetail = document.querySelector("[data-season-detail]");
  const termsOf = document.querySelector("[data-terms-of]");
  const termDetail = document.querySelector("[data-term-detail]");

  function paintSeasonTabs() {
    document.querySelectorAll("[data-season]").forEach((button) => {
      const isActive = button.dataset.season === state.activeId;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });
  }

  function paintTermButtons() {
    document.querySelectorAll(".seasons-term").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.term === state.activeTermId);
    });
    document.querySelectorAll(".seasons-terms-of__list .chip").forEach((button) => {
      button.classList.toggle("chip--active", button.dataset.term === state.activeTermId);
    });
  }

  function paint() {
    paintSeasonTabs();
    seasonDetail.innerHTML = seasonDetailMarkup();
    termsOf.innerHTML = termsOfSeasonMarkup();
    paintTermButtons();
    termDetail.innerHTML = termDetailMarkup();
  }

  document.querySelector(".seasons-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-season]");
    if (!button) return;
    state.activeId = button.dataset.season;
    paint();
  });

  document.querySelector(".seasons-tabs").addEventListener("keydown", (event) => {
    const button = event.target.closest("[data-season]");
    if (!button) return;
    const list = Array.from(document.querySelectorAll("[data-season]"));
    const index = list.indexOf(button);
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % list.length;
    if (event.key === "ArrowLeft") next = (index - 1 + list.length) % list.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = list.length - 1;
    state.activeId = list[next].dataset.season;
    paint();
    list[next].focus();
  });

  // Both the season-relative chips and the 24-term timeline select a term.
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-term]");
    if (!button) return;
    state.activeTermId = button.dataset.term;
    paintTermButtons();
    termDetail.innerHTML = termDetailMarkup();
  });

  paint();
}

mount();

  __M["pages/culture-seasons"] = {};
})();
